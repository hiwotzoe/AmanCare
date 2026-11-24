import { GoogleGenerativeAI } from '@google/generative-ai';
import { SupportedLanguage } from '../telegram/types';
import { getSystemPrompt } from './prompts';
import { checkMessageSafety } from './safety';

// Singleton client instance
let cachedGenAI: GoogleGenerativeAI | null = null;

function getGenAI(apiKey: string): GoogleGenerativeAI {
  if (!cachedGenAI) {
    cachedGenAI = new GoogleGenerativeAI(apiKey);
  }
  return cachedGenAI;
}

// In-memory response cache for repeated questions (Instant 5ms replies)
interface CachedResponse {
  answer: string;
  timestamp: number;
}
const responseCache = new Map<string, CachedResponse>();
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

// High-speed low-latency models in priority order
const FAST_MODELS = [
  'gemini-3.5-flash-lite', // Primary: fastest & reliable
  'gemini-3.1-flash-lite', // Fallback 1
  'gemini-3.8-flash',      // Fallback 2
];

/**
 * Clean markdown symbols for safe Telegram HTML display
 */
function formatForTelegram(text: string): string {
  let formatted = text.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>');
  formatted = formatted.replace(/(?<!\*)\*(?!\*)(.*?)(?<!\*)\*(?!\*)/g, '<i>$1</i>');
  formatted = formatted.replace(/(?<!_)_(?!_)(.*?)(?<!_)_(?!_)/g, '<i>$1</i>');
  return formatted.trim();
}

/**
 * Generate a reproductive health response with ultra-low latency
 */
export async function generateHealthResponse(
  userQuestion: string,
  language: SupportedLanguage = 'en'
): Promise<string> {
  // 1. Run safety triage check first (<1ms)
  const safety = checkMessageSafety(userQuestion, language);
  if (safety.isCrisis && safety.crisisMessage) {
    return safety.crisisMessage;
  }

  // 2. Check quick memory cache (<1ms)
  const cacheKey = `${language}:${userQuestion.trim().toLowerCase()}`;
  const cached = responseCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.answer;
  }

  // 3. Verify API key
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    return `⚠️ <b>Gemini API Key Required</b>\n\nPlease add your key to <code>.env.local</code> as <code>GEMINI_API_KEY=...</code>.`;
  }

  const genAI = getGenAI(apiKey);
  const systemInstruction = getSystemPrompt(language);

  // 4. Try fast models with instant fallback
  for (const modelName of FAST_MODELS) {
    try {
      const model = genAI.getGenerativeModel({
        model: modelName,
        systemInstruction,
      });

      const result = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: userQuestion }] }],
        generationConfig: {
          maxOutputTokens: 320, // Faster generation, tailored for mobile reading
          temperature: 0.3,     // Fast, consistent, non-hallucinating
        },
      });

      const rawAnswer = result.response.text();
      const formattedAnswer = formatForTelegram(rawAnswer);

      // Save to fast cache
      responseCache.set(cacheKey, {
        answer: formattedAnswer,
        timestamp: Date.now(),
      });

      return formattedAnswer;
    } catch (modelErr: any) {
      console.warn(`Speed fallback: ${modelName} failed (${modelErr?.message || modelErr}), trying next candidate...`);
      // Continue to next model in FAST_MODELS array
    }
  }

  return `⚠️ <b>Could not generate response at this time.</b>\n\n<i>Please try again in a moment or consult our Health Topics from the menu.</i>`;
}
