export type SupportedLanguage = 'en' | 'am' | 'om' | 'ti' | 'so' | 'sid';

export type UserInteractiveState = 
  | 'idle'
  | 'awaiting_ai_question'        // Flow 1: Submit an Anonymous Question (AI immediate answer)
  | 'awaiting_counselor_question' // Flow 2: Consult a Healthcare Professional (Counselor queue + AMAN-XXXX code)
  | 'awaiting_ai_chat'           // Alias for AI chat
  | 'awaiting_anon_question'     // Alias for counselor question
  | 'awaiting_counselor_request';

export interface TelegramUser {
  id: number;
  is_bot: boolean;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
}

export interface TelegramChat {
  id: number;
  type: 'private' | 'group' | 'supergroup' | 'channel';
  first_name?: string;
  username?: string;
}

export interface TelegramMessage {
  message_id: number;
  from?: TelegramUser;
  chat: TelegramChat;
  date: number;
  text?: string;
}

export interface TelegramCallbackQuery {
  id: string;
  from: TelegramUser;
  message?: TelegramMessage;
  data?: string;
}

export interface TelegramUpdate {
  update_id: number;
  message?: TelegramMessage;
  callback_query?: TelegramCallbackQuery;
}

export interface InlineKeyboardButton {
  text: string;
  callback_data?: string;
  url?: string;
}

export interface InlineKeyboardMarkup {
  inline_keyboard: InlineKeyboardButton[][];
}

export interface SendMessageOptions {
  chat_id: number | string;
  text: string;
  parse_mode?: 'HTML' | 'Markdown' | 'MarkdownV2';
  reply_markup?: InlineKeyboardMarkup;
  disable_web_page_preview?: boolean;
}
