// Self-contained test script for Aman Care logic & multilingual validation
console.log('🧪 Running Aman Care Core Verification...\n');

// 1. Validate crisis patterns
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

function checkCrisis(text) {
  return CRISIS_PATTERNS.some((p) => p.test(text));
}

// 2. Validate reference code generator
function generateReferenceCode() {
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let code = 'AMAN-';
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

// Test cases
console.log('1. Checking Anonymous Reference Code Generator:');
const refCode = generateReferenceCode();
console.log(`   Sample Code: ${refCode}`);
if (!refCode.startsWith('AMAN-') || refCode.length !== 9) {
  throw new Error('Reference code format incorrect!');
}
console.log('   ✅ Valid 9-character code format.\n');

console.log('2. Checking Crisis & Emergency Safety Filter:');
const normalQuestion = 'What are the normal symptoms during the luteal phase?';
const normalCheck = checkCrisis(normalQuestion);
console.log(`   Question: "${normalQuestion}" -> Crisis: ${normalCheck}`);
if (normalCheck !== false) throw new Error('False positive crisis detection!');

const assaultEn = 'I was sexually assaulted last night and need help';
const assaultCheck = checkCrisis(assaultEn);
console.log(`   Assault (EN): "${assaultEn}" -> Crisis: ${assaultCheck}`);
if (assaultCheck !== true) throw new Error('Failed to detect assault in English!');

const assaultAm = 'ትናንት ማታ ፆታዊ ጥቃት ደረሰብኝ';
const assaultAmCheck = checkCrisis(assaultAm);
console.log(`   Assault (AM): "${assaultAm}" -> Crisis: ${assaultAmCheck}`);
if (assaultAmCheck !== true) throw new Error('Failed to detect assault in Amharic!');

const crisisOm = 'Lubbuu koo baasuu barbaada';
const crisisOmCheck = checkCrisis(crisisOm);
console.log(`   Crisis (OM): "${crisisOm}" -> Crisis: ${crisisOmCheck}`);
if (crisisOmCheck !== true) throw new Error('Failed to detect crisis in Afaan Oromo!');

console.log('   ✅ All crisis patterns correctly classified.\n');

console.log('3. Supported Languages in Telegram Menu:');
const langs = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'am', name: 'አማርኛ', flag: '🇪🇹' },
  { code: 'om', name: 'Afaan Oromoo', flag: '🌳' },
  { code: 'ti', name: 'ትግርኛ', flag: '🇪🇷' },
  { code: 'so', name: 'Soomaali', flag: '🇸🇴' },
  { code: 'sid', name: 'Sidaamu Afoo', flag: '🌾' },
];
langs.forEach((l) => console.log(`   ${l.flag} [${l.code}] ${l.name}`));

console.log('\n🎉 ALL BOT LOGIC VERIFICATIONS PASSED SUCCESSFULLY!\n');
