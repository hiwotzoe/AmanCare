import { SendMessageOptions, InlineKeyboardMarkup } from './types';

const TELEGRAM_API_BASE = 'https://api.telegram.org';

function getBotToken(): string {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    throw new Error('TELEGRAM_BOT_TOKEN is not configured in environment variables.');
  }
  return token;
}

/**
 * Send a text message to a Telegram chat
 */
export async function sendMessage(options: SendMessageOptions): Promise<any> {
  const token = getBotToken();
  const url = `${TELEGRAM_API_BASE}/bot${token}/sendMessage`;

  const payload: Record<string, any> = {
    chat_id: options.chat_id,
    text: options.text,
    parse_mode: options.parse_mode || 'HTML',
    disable_web_page_preview: options.disable_web_page_preview ?? true,
  };

  if (options.reply_markup) {
    payload.reply_markup = options.reply_markup;
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await response.json();
  if (!data.ok) {
    console.error('Telegram sendMessage error:', data.description);
  }
  return data;
}

/**
 * Send a chat action, e.g. "typing" while Gemini generates a response
 */
export async function sendChatAction(chatId: number | string, action: 'typing' = 'typing'): Promise<void> {
  try {
    const token = getBotToken();
    const url = `${TELEGRAM_API_BASE}/bot${token}/sendChatAction`;
    await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, action }),
    });
  } catch (err) {
    console.error('Error sending chat action:', err);
  }
}

/**
 * Acknowledge a button tap (callback query) so Telegram stops the loading animation
 */
export async function answerCallbackQuery(callbackQueryId: string, text?: string, showAlert = false): Promise<any> {
  const token = getBotToken();
  const url = `${TELEGRAM_API_BASE}/bot${token}/answerCallbackQuery`;

  const payload: Record<string, any> = {
    callback_query_id: callbackQueryId,
    show_alert: showAlert,
  };
  if (text) payload.text = text;

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return response.json();
}

/**
 * Edit an existing message (useful for updating inline menus without cluttering the chat)
 */
export async function editMessageText(
  chatId: number | string,
  messageId: number,
  text: string,
  replyMarkup?: InlineKeyboardMarkup,
  parseMode: 'HTML' | 'Markdown' = 'HTML'
): Promise<any> {
  const token = getBotToken();
  const url = `${TELEGRAM_API_BASE}/bot${token}/editMessageText`;

  const payload: Record<string, any> = {
    chat_id: chatId,
    message_id: messageId,
    text,
    parse_mode: parseMode,
    disable_web_page_preview: true,
  };
  if (replyMarkup) {
    payload.reply_markup = replyMarkup;
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return response.json();
}

/**
 * Configure the Telegram webhook
 */
export async function setTelegramWebhook(url: string, secretToken?: string): Promise<any> {
  const token = getBotToken();
  const endpoint = `${TELEGRAM_API_BASE}/bot${token}/setWebhook`;
  
  const payload: Record<string, any> = {
    url,
    allowed_updates: ['message', 'callback_query'],
  };
  if (secretToken) {
    payload.secret_token = secretToken;
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return response.json();
}

/**
 * Inspect the current webhook status
 */
export async function getWebhookInfo(): Promise<any> {
  const token = getBotToken();
  const url = `${TELEGRAM_API_BASE}/bot${token}/getWebhookInfo`;
  const response = await fetch(url);
  return response.json();
}

/**
 * Delete current webhook (used when switching to long-polling)
 */
export async function deleteWebhook(): Promise<any> {
  const token = getBotToken();
  const url = `${TELEGRAM_API_BASE}/bot${token}/deleteWebhook`;
  const response = await fetch(url);
  return response.json();
}
