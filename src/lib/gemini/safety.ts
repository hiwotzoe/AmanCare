import { SupportedLanguage } from '../telegram/types';
import { getDictionary } from '../telegram/i18n';

// Regular expressions and keywords for emergency conditions
const CRISIS_PATTERNS = [
  // Suicide / Self-harm
  /\b(suicide|kill\s+myself|end\s+my\s+life|want\s+to\s+die|cutting\s+myself|overdose)\b/i,
  /(ራሴን ላጠፋ|መሞት እፈልጋለሁ|ህይወቴን ማጥፋት|መኖር ሰልችቶኛል)/i,
  /(of ajjeesuu|du'uu barbaada|lubbuu koo baasuu)/i,
  /(ነብሰይ ከጥፍእ|ክመውት ደልየ|ህይወተይ ከጥፍእ)/i,

  // Sexual assault / Rape
  /\b(rape|raped|raping|sexual(ly)?\s+assault(ed)?|forced\s+sex|molest(ed)?|assaulted\s+me)\b/i,
  /(ተደፈርኩ|አስገድዶ ደፈረኝ|ፆታዊ ጥቃት|የግብረ-ስጋ ጥቃት)/i,
  /(dirqisiisee na gudeede|gudeedame|miidhaa saalaa)/i,
  /(ተገዲደ ተደፊረ|ፆታዊ ዓመጽ)/i,

  // Severe Bleeding / Hemorrhage
  /\b(bleeding\s+heavily|cannot\s+stop\s+bleeding|heavy\s+bleeding|huge\s+blood\s+clots|heavy\s+hemorrhage)\b/i,
  /(ደሙ አልቆመም|ከፍተኛ ደም መፍሰስ|ደም እየፈሰሰኝ ነው)/i,
  /(dhiigni dhaabbachuu dide|dhiigamuu cimaa)/i,
];

export interface SafetyCheckResult {
  isCrisis: boolean;
  crisisMessage?: string;
}

/**
 * Scans a user message for active crisis or emergency situations
 */
export function checkMessageSafety(text: string, lang: SupportedLanguage = 'en'): SafetyCheckResult {
  const isCrisis = CRISIS_PATTERNS.some((pattern) => pattern.test(text));

  if (!isCrisis) {
    return { isCrisis: false };
  }

  const dict = getDictionary(lang);
  const crisisMessage = `${dict.crisis.bannerTitle}\n\n${dict.crisis.body}\n\n${dict.crisis.hotline952}\n${dict.crisis.hotlineEWLA}\n${dict.crisis.hotlineMental}\n\n<i>${dict.aiChat.disclaimer}</i>`;

  return {
    isCrisis: true,
    crisisMessage,
  };
}
