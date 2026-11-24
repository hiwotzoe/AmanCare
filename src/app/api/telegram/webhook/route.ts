import { NextRequest, NextResponse } from 'next/server';
import { TelegramUpdate, SupportedLanguage } from '@/lib/telegram/types';
import {
  sendMessage,
  sendChatAction,
  answerCallbackQuery,
  editMessageText,
} from '@/lib/telegram/client';
import { getDictionary } from '@/lib/telegram/i18n';
import {
  getLanguageKeyboard,
  getMainMenuKeyboard,
  getTopicsKeyboard,
  getTopicDetailKeyboard,
  getHotlinesKeyboard,
  getFlowPromptKeyboard,
  getAfterAiAnswerKeyboard,
} from '@/lib/telegram/keyboards';
import {
  getUserSession,
  setUserLanguage,
  setUserState,
  saveAnonymousQuestion,
} from '@/lib/storage/userStore';
import { generateHealthResponse } from '@/lib/gemini/client';

export const runtime = 'nodejs';

/**
 * Handle incoming POST webhook from Telegram
 */
export async function POST(req: NextRequest) {
  try {
    // 1. Verify secret token if configured
    const secretHeader = req.headers.get('x-telegram-bot-api-secret-token');
    const configuredSecret = process.env.TELEGRAM_WEBHOOK_SECRET;
    if (configuredSecret && secretHeader && secretHeader !== configuredSecret) {
      console.warn('Unauthorized webhook request received');
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const update: TelegramUpdate = await req.json();

    // 2. Handle Button Clicks (Callback Queries)
    if (update.callback_query) {
      await handleCallbackQuery(update.callback_query);
      return NextResponse.json({ ok: true });
    }

    // 3. Handle Text Messages
    if (update.message && update.message.text) {
      await handleTextMessage(update.message);
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error('Webhook processing error:', err);
    // Always return 200 to Telegram so it doesn't storm with retries on syntax errors
    return NextResponse.json({ ok: true });
  }
}

/**
 * Process callback queries from inline buttons
 */
async function handleCallbackQuery(cb: NonNullable<TelegramUpdate['callback_query']>) {
  const chatId = cb.message?.chat.id;
  const messageId = cb.message?.message_id;
  const data = cb.data || '';

  if (!chatId) return;

  await answerCallbackQuery(cb.id);

  const session = await getUserSession(chatId);
  const lang = session.language;
  const dict = getDictionary(lang);

  // A. Language selection
  if (data.startsWith('lang_')) {
    const selectedLang = data.replace('lang_', '') as SupportedLanguage;
    await setUserLanguage(chatId, selectedLang);
    await setUserState(chatId, 'idle');

    const newDict = getDictionary(selectedLang);
    const confirmationText = `${newDict.languageSetConfirmation}\n\n${newDict.mainMenuTitle}\n\n${newDict.privacyNotice}`;

    if (messageId) {
      await editMessageText(
        chatId,
        messageId,
        confirmationText,
        getMainMenuKeyboard(selectedLang)
      );
    } else {
      await sendMessage({
        chat_id: chatId,
        text: confirmationText,
        reply_markup: getMainMenuKeyboard(selectedLang),
      });
    }
    return;
  }

  // B. Main menu navigation
  if (data === 'menu_back') {
    await setUserState(chatId, 'idle');
    const menuText = `${dict.mainMenuTitle}\n\n${dict.privacyNotice}`;
    if (messageId) {
      await editMessageText(chatId, messageId, menuText, getMainMenuKeyboard(lang));
    } else {
      await sendMessage({
        chat_id: chatId,
        text: menuText,
        reply_markup: getMainMenuKeyboard(lang),
      });
    }
    return;
  }

  if (data === 'menu_lang') {
    const text = `🌐 <b>Select Language / ቋንቋ ይምረጡ / Afaan Filadhaa</b>\n\n${dict.selectLanguagePrompt}`;
    if (messageId) {
      await editMessageText(chatId, messageId, text, getLanguageKeyboard());
    } else {
      await sendMessage({
        chat_id: chatId,
        text,
        reply_markup: getLanguageKeyboard(),
      });
    }
    return;
  }

  // FLOW 1: Submit an Anonymous Question (AI-Powered Immediate Response)
  if (data === 'menu_anon_ai' || data === 'menu_ai') {
    await setUserState(chatId, 'awaiting_ai_question');
    const promptText = dict.anonAiQuestion.prompt;
    if (messageId) {
      await editMessageText(chatId, messageId, promptText, getFlowPromptKeyboard(lang));
    } else {
      await sendMessage({
        chat_id: chatId,
        text: promptText,
        reply_markup: getFlowPromptKeyboard(lang),
      });
    }
    return;
  }

  // FLOW 2: Consult a Healthcare Professional (Human Counselor Queue + AMAN-XXXX Reference Code)
  if (data === 'menu_counselor' || data === 'menu_anon') {
    await setUserState(chatId, 'awaiting_counselor_question');
    const promptText = dict.counselorQuestion.prompt;
    if (messageId) {
      await editMessageText(chatId, messageId, promptText, getFlowPromptKeyboard(lang));
    } else {
      await sendMessage({
        chat_id: chatId,
        text: promptText,
        reply_markup: getFlowPromptKeyboard(lang),
      });
    }
    return;
  }

  if (data === 'menu_topics') {
    await setUserState(chatId, 'idle');
    const text = `${dict.topics.title}\n\n${dict.topics.selectPrompt}`;
    if (messageId) {
      await editMessageText(chatId, messageId, text, getTopicsKeyboard(lang));
    } else {
      await sendMessage({
        chat_id: chatId,
        text,
        reply_markup: getTopicsKeyboard(lang),
      });
    }
    return;
  }

  if (data === 'menu_hotlines') {
    const text = `${dict.crisis.bannerTitle}\n\n${dict.crisis.body}\n\n${dict.crisis.hotline952}\n${dict.crisis.hotlineEWLA}\n${dict.crisis.hotlineMental}`;
    if (messageId) {
      await editMessageText(chatId, messageId, text, getHotlinesKeyboard(lang));
    } else {
      await sendMessage({
        chat_id: chatId,
        text,
        reply_markup: getHotlinesKeyboard(lang),
      });
    }
    return;
  }

  // C. Topic detail view
  if (data.startsWith('topic_')) {
    const topicId = data.replace('topic_', '');
    const topic = dict.topics.list.find((t) => t.id === topicId);
    if (topic) {
      const topicText = `${topic.title}\n\n${topic.description}\n\n💡 <i>You can ask our AI assistant more specific questions about this topic anytime!</i>`;
      if (messageId) {
        await editMessageText(chatId, messageId, topicText, getTopicDetailKeyboard(lang));
      } else {
        await sendMessage({
          chat_id: chatId,
          text: topicText,
          reply_markup: getTopicDetailKeyboard(lang),
        });
      }
    }
    return;
  }
}

/**
 * Process text messages sent by the student
 */
async function handleTextMessage(msg: NonNullable<TelegramUpdate['message']>) {
  const chatId = msg.chat.id;
  const rawText = msg.text?.trim() || '';
  const session = await getUserSession(chatId);
  const lang = session.language;
  const dict = getDictionary(lang);

  // A. Commands
  if (rawText.startsWith('/start')) {
    await setUserState(chatId, 'idle');
    const welcomeText = `${dict.welcome}\n\n${dict.selectLanguagePrompt}`;
    await sendMessage({
      chat_id: chatId,
      text: welcomeText,
      reply_markup: getLanguageKeyboard(),
    });
    return;
  }

  if (rawText.startsWith('/about') || rawText.startsWith('/help')) {
    await setUserState(chatId, 'idle');
    const aboutText = `🌸 <b>About Aman Care (አማን ኬር)</b>\n\nA confidential, judgment-free reproductive health assistant and counseling platform designed for secondary and university students in Ethiopia.\n\n${dict.privacyNotice}\n\n${dict.mainMenuTitle}`;
    await sendMessage({
      chat_id: chatId,
      text: aboutText,
      reply_markup: getMainMenuKeyboard(lang),
    });
    return;
  }

  if (rawText.startsWith('/menu')) {
    await setUserState(chatId, 'idle');
    await sendMessage({
      chat_id: chatId,
      text: `${dict.mainMenuTitle}\n\n${dict.privacyNotice}`,
      reply_markup: getMainMenuKeyboard(lang),
    });
    return;
  }

  if (rawText.startsWith('/language')) {
    await sendMessage({
      chat_id: chatId,
      text: `🌐 <b>Select Language</b>\n\n${dict.selectLanguagePrompt}`,
      reply_markup: getLanguageKeyboard(),
    });
    return;
  }

  if (rawText.startsWith('/topics')) {
    await sendMessage({
      chat_id: chatId,
      text: `${dict.topics.title}\n\n${dict.topics.selectPrompt}`,
      reply_markup: getTopicsKeyboard(lang),
    });
    return;
  }

  if (rawText.startsWith('/hotlines') || rawText.startsWith('/crisis')) {
    const text = `${dict.crisis.bannerTitle}\n\n${dict.crisis.body}\n\n${dict.crisis.hotline952}\n${dict.crisis.hotlineEWLA}\n${dict.crisis.hotlineMental}`;
    await sendMessage({
      chat_id: chatId,
      text,
      reply_markup: getHotlinesKeyboard(lang),
    });
    return;
  }

  // B. State-based Handling

  // FLOW 1: Submit an Anonymous Question (AI Immediate Personalized Response)
  // - AI processes and answers immediately in user's selected language
  // - Personalized, helpful, understandable
  // - Safety disclaimers included
  // - Guides to seek healthcare assistance if emergency or serious symptoms
  // - NO reference code generated
  // - NO mention of human counselor review
  // - NO "Question Submitted Anonymously!" confirmation message
  if (session.state === 'awaiting_ai_question') {
    sendChatAction(chatId, 'typing').catch(() => {});
    await setUserState(chatId, 'idle');

    const aiAnswer = await generateHealthResponse(rawText, lang);

    await sendMessage({
      chat_id: chatId,
      text: `${aiAnswer}\n\n${dict.anonAiQuestion.disclaimer}`,
      reply_markup: getAfterAiAnswerKeyboard(lang),
    });
    return;
  }

  // FLOW 2: Consult a Healthcare Professional (Human Counselor Review)
  // - Retains existing behavior
  // - Generates unique reference code (AMAN-XXXX)
  // - Displays "Question Submitted Anonymously!" confirmation
  // - Tells user to save reference code to check answer
  // - Retains privacy message
  // - Forwards question for counselor review
  if (session.state === 'awaiting_counselor_question' || session.state === 'awaiting_anon_question') {
    const refCode = await saveAnonymousQuestion(rawText, lang);
    await setUserState(chatId, 'idle');

    const confirmation = `${dict.counselorQuestion.receivedSuccess}\n\n${dict.counselorQuestion.refCodeNotice}\n<code>${refCode}</code>\n\n<i>${dict.privacyNotice}</i>`;
    await sendMessage({
      chat_id: chatId,
      text: confirmation,
      reply_markup: getMainMenuKeyboard(lang),
    });
    return;
  }

  // Legacy Counselor Request state (if applicable)
  if (session.state === 'awaiting_counselor_request') {
    await setUserState(chatId, 'idle');
    await sendMessage({
      chat_id: chatId,
      text: `${dict.counselor.scheduledNotice}\n\n<i>${dict.privacyNotice}</i>`,
      reply_markup: getMainMenuKeyboard(lang),
    });
    return;
  }

  // Default: If user is idle and sends a health question directly in chat
  sendChatAction(chatId, 'typing').catch(() => {});

  const aiAnswer = await generateHealthResponse(rawText, lang);

  await sendMessage({
    chat_id: chatId,
    text: `${aiAnswer}\n\n${dict.anonAiQuestion.disclaimer}`,
    reply_markup: getAfterAiAnswerKeyboard(lang),
  });
}
