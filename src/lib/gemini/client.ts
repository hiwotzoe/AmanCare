import { GoogleGenerativeAI } from '@google/generative-ai';
import { SupportedLanguage } from '../telegram/types';
import { getSystemPrompt } from './prompts';
import { checkMessageSafety } from './safety';

/**
 * Clean markdown symbols for safe Telegram HTML display
 */
function formatForTelegram(text: string): string {
  // Convert markdown bold **text** to <b>text</b>
  let formatted = text.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>');
  // Convert markdown italic *text* or _text_ to <i>text</i>
  formatted = formatted.replace(/(?<!\*)\*(?!\*)(.*?)(?<!\*)\*(?!\*)/g, '<i>$1</i>');
  formatted = formatted.replace(/(?<!_)_(?!_)(.*?)(?<!_)_(?!_)/g, '<i>$1</i>');
  return formatted;
}

/**
 * Generate a reproductive health response using Google Gemini
 */
export async function generateHealthResponse(
  userQuestion: string,
  language: SupportedLanguage = 'en'
): Promise<string> {
  // 1. Run safety triage check first
  const safety = checkMessageSafety(userQuestion, language);
  if (safety.isCrisis && safety.crisisMessage) {
    return safety.crisisMessage;
  }

  // 2. Verify API key
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    return `⚠️ <b>Gemini API Key Required</b>\n\nThe AI Assistant needs a Google Gemini API Key to answer live medical questions.\n\nPlease add your key to <code>.env.local</code> as <code>GEMINI_API_KEY=...</code>.\n\n<i>In the meantime, you can explore the Health Topics or submit an Anonymous Question from the main menu!</i>`;
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: 'gemini-3.8-flash',
      systemInstruction: getSystemPrompt(language),
    });

    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: userQuestion }] }],
      generationConfig: {
        maxOutputTokens: 800,
        temperature: 0.4, // lower temperature for factual, consistent health answers
      },
    });

    const responseText = result.response.text();
    return formatForTelegram(responseText);
  } catch (err: any) {
    console.error('Gemini generation error:', err);
    return `⚠️ <b>Could not generate response at this time.</b>\n\n<i>${err.message || 'Please try again in a few moments.'}</i>`;
  }
}
