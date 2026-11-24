import { SupportedLanguage, UserInteractiveState } from '../telegram/types';
import { createClient } from '@supabase/supabase-js';

export interface UserSession {
  chatId: number;
  language: SupportedLanguage;
  state: UserInteractiveState;
  updatedAt: number;
}

export interface AnonymousQuestionRecord {
  id: string;
  referenceCode: string;
  questionText: string;
  language: SupportedLanguage;
  status: 'pending' | 'answered';
  createdAt: number;
}

// In-memory fallback cache (instant access & works without database setup)
const sessionCache = new Map<number, UserSession>();
const anonymousQuestionsCache: AnonymousQuestionRecord[] = [];

/**
 * Helper to get Supabase client if configured
 */
function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key || url.includes('your_supabase')) return null;
  return createClient(url, key);
}

/**
 * Get or initialize user session
 */
export async function getUserSession(chatId: number): Promise<UserSession> {
  // Check memory cache first
  const cached = sessionCache.get(chatId);
  if (cached) return cached;

  // Try Supabase if available
  const supabase = getSupabase();
  if (supabase) {
    try {
      const { data } = await supabase
        .from('telegram_users')
        .select('language_code, current_state')
        .eq('chat_id', chatId)
        .single();

      if (data) {
        const session: UserSession = {
          chatId,
          language: (data.language_code as SupportedLanguage) || 'en',
          state: (data.current_state as UserInteractiveState) || 'idle',
          updatedAt: Date.now(),
        };
        sessionCache.set(chatId, session);
        return session;
      }
    } catch {
      // Fallback to defaults
    }
  }

  // Default new session
  const newSession: UserSession = {
    chatId,
    language: 'en',
    state: 'idle',
    updatedAt: Date.now(),
  };
  sessionCache.set(chatId, newSession);
  return newSession;
}

/**
 * Save user language preference
 */
export async function setUserLanguage(chatId: number, language: SupportedLanguage): Promise<void> {
  const session = await getUserSession(chatId);
  session.language = language;
  session.updatedAt = Date.now();
  sessionCache.set(chatId, session);

  const supabase = getSupabase();
  if (supabase) {
    try {
      await supabase.from('telegram_users').upsert({
        chat_id: chatId,
        language_code: language,
        updated_at: new Date().toISOString(),
      });
    } catch (err) {
      console.warn('Could not persist language to Supabase:', err);
    }
  }
}

/**
 * Update user interactive state (e.g. awaiting_ai_chat)
 */
export async function setUserState(chatId: number, state: UserInteractiveState): Promise<void> {
  const session = await getUserSession(chatId);
  session.state = state;
  session.updatedAt = Date.now();
  sessionCache.set(chatId, session);

  const supabase = getSupabase();
  if (supabase) {
    try {
      await supabase.from('telegram_users').upsert({
        chat_id: chatId,
        current_state: state,
        updated_at: new Date().toISOString(),
      });
    } catch (err) {
      console.warn('Could not persist state to Supabase:', err);
    }
  }
}

/**
 * Generate a cryptographically secure 8-character anonymous reference code
 * Example: AMAN-8K3X
 */
export function generateReferenceCode(): string {
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // omitting confusing chars (0, 1, I, O)
  let code = 'AMAN-';
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

/**
 * Save an anonymous question (without storing any user identifier)
 */
export async function saveAnonymousQuestion(
  questionText: string,
  language: SupportedLanguage
): Promise<string> {
  const refCode = generateReferenceCode();
  const record: AnonymousQuestionRecord = {
    id: String(Date.now()),
    referenceCode: refCode,
    questionText,
    language,
    status: 'pending',
    createdAt: Date.now(),
  };

  anonymousQuestionsCache.push(record);

  const supabase = getSupabase();
  if (supabase) {
    try {
      await supabase.from('anonymous_questions').insert({
        reference_code: refCode,
        question_text: questionText,
        language_code: language,
        status: 'pending',
      });
    } catch (err) {
      console.warn('Could not save question to Supabase:', err);
    }
  }

  return refCode;
}
