import { InlineKeyboardMarkup, SupportedLanguage } from './types';
import { getDictionary } from './i18n';

/**
 * Inline keyboard displaying all 6 supported languages
 */
export function getLanguageKeyboard(): InlineKeyboardMarkup {
  return {
    inline_keyboard: [
      [
        { text: '🇬🇧 English', callback_data: 'lang_en' },
        { text: '🇪🇹 አማርኛ', callback_data: 'lang_am' },
      ],
      [
        { text: '🌳 Afaan Oromoo', callback_data: 'lang_om' },
        { text: '🇪🇷 ትግርኛ', callback_data: 'lang_ti' },
      ],
      [
        { text: '🇸🇴 Soomaali', callback_data: 'lang_so' },
        { text: '🌾 Sidaamu Afoo', callback_data: 'lang_sid' },
      ],
    ],
  };
}

/**
 * Main interactive menu with two clearly separated options:
 * 1. Submit an Anonymous Question (AI Instant Response)
 * 2. Consult a Healthcare Professional (Human Counselor Queue + Code)
 */
export function getMainMenuKeyboard(lang: SupportedLanguage = 'en'): InlineKeyboardMarkup {
  const dict = getDictionary(lang);
  return {
    inline_keyboard: [
      [
        { text: dict.buttons.askAnon, callback_data: 'menu_anon_ai' },
      ],
      [
        { text: dict.buttons.counselorSupport, callback_data: 'menu_counselor' },
      ],
      [
        { text: dict.buttons.healthTopics, callback_data: 'menu_topics' },
        { text: dict.buttons.hotlines, callback_data: 'menu_hotlines' },
      ],
      [
        { text: dict.buttons.changeLanguage, callback_data: 'menu_lang' },
      ],
    ],
  };
}

/**
 * Keyboard displayed when waiting for user to type their question
 */
export function getFlowPromptKeyboard(lang: SupportedLanguage = 'en'): InlineKeyboardMarkup {
  const dict = getDictionary(lang);
  return {
    inline_keyboard: [
      [
        { text: '🌐 ' + dict.buttons.changeLanguage, callback_data: 'menu_lang' },
        { text: dict.buttons.backToMenu, callback_data: 'menu_back' },
      ],
    ],
  };
}

/**
 * Follow-up keyboard after AI answers an anonymous question
 */
export function getAfterAiAnswerKeyboard(lang: SupportedLanguage = 'en'): InlineKeyboardMarkup {
  const dict = getDictionary(lang);
  return {
    inline_keyboard: [
      [
        { text: '💬 ' + dict.buttons.askAnon, callback_data: 'menu_anon_ai' },
      ],
      [
        { text: dict.buttons.counselorSupport, callback_data: 'menu_counselor' },
      ],
      [
        { text: dict.buttons.backToMenu, callback_data: 'menu_back' },
      ],
    ],
  };
}

/**
 * Health topics selection keyboard
 */
export function getTopicsKeyboard(lang: SupportedLanguage = 'en'): InlineKeyboardMarkup {
  const dict = getDictionary(lang);
  const rows = dict.topics.list.map((topic) => [
    { text: topic.title, callback_data: `topic_${topic.id}` },
  ]);

  rows.push([{ text: dict.buttons.backToMenu, callback_data: 'menu_back' }]);

  return {
    inline_keyboard: rows,
  };
}

/**
 * Single topic back keyboard
 */
export function getTopicDetailKeyboard(lang: SupportedLanguage = 'en'): InlineKeyboardMarkup {
  const dict = getDictionary(lang);
  return {
    inline_keyboard: [
      [
        { text: '📚 ' + dict.buttons.healthTopics, callback_data: 'menu_topics' },
        { text: dict.buttons.askAnon, callback_data: 'menu_anon_ai' },
      ],
      [
        { text: dict.buttons.backToMenu, callback_data: 'menu_back' },
      ],
    ],
  };
}

/**
 * Back to Main Menu button
 */
export function getBackToMenuKeyboard(lang: SupportedLanguage = 'en'): InlineKeyboardMarkup {
  const dict = getDictionary(lang);
  return {
    inline_keyboard: [
      [{ text: dict.buttons.backToMenu, callback_data: 'menu_back' }],
    ],
  };
}

/**
 * Hotlines emergency keyboard
 */
export function getHotlinesKeyboard(lang: SupportedLanguage = 'en'): InlineKeyboardMarkup {
  const dict = getDictionary(lang);
  return {
    inline_keyboard: [
      [
        { text: '📞 Call 952 (National)', url: 'tel:952' },
        { text: '⚖️ Call 9511 (EWLA)', url: 'tel:9511' },
      ],
      [
        { text: '🧠 Call 8335 (Mental Health)', url: 'tel:8335' },
      ],
      [
        { text: dict.buttons.backToMenu, callback_data: 'menu_back' },
      ],
    ],
  };
}
