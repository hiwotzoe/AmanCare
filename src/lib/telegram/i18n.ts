import { SupportedLanguage } from './types';

export interface LanguagePack {
  languageName: string;
  flag: string;
  welcome: string;
  selectLanguagePrompt: string;
  languageSetConfirmation: string;
  mainMenuTitle: string;
  privacyNotice: string;
  buttons: {
    askAi: string;
    askAnon: string;
    healthTopics: string;
    counselorSupport: string;
    changeLanguage: string;
    hotlines: string;
    backToMenu: string;
  };
  anonAiQuestion: {
    prompt: string;
    disclaimer: string;
  };
  counselorQuestion: {
    prompt: string;
    receivedSuccess: string;
    refCodeNotice: string;
  };
  aiChat: {
    startPrompt: string;
    thinkingMessage: string;
    disclaimer: string;
  };
  anonQuestion: {
    prompt: string;
    receivedSuccess: string;
    refCodeNotice: string;
  };
  counselor: {
    prompt: string;
    scheduledNotice: string;
  };
  topics: {
    title: string;
    selectPrompt: string;
    list: {
      id: string;
      title: string;
      description: string;
    }[];
  };
  crisis: {
    bannerTitle: string;
    body: string;
    hotline952: string;
    hotlineEWLA: string;
    hotlineMental: string;
  };
}

export const DICTIONARIES: Record<SupportedLanguage, LanguagePack> = {
  en: {
    languageName: 'English',
    flag: '🇬🇧',
    welcome: '🌸 <b>Welcome to Aman Care!</b>\n\nA safe, confidential, and judgment-free reproductive health assistant and counseling platform for students in Ethiopia.',
    selectLanguagePrompt: 'Please choose your preferred language to get started:',
    languageSetConfirmation: '✅ Language set to <b>English</b>.',
    mainMenuTitle: '🌿 <b>Aman Care Main Menu</b>\n\nHow can we support you today? Everything you do here is private and confidential.',
    privacyNotice: '🔒 <i>Privacy First: We do not save your real name, phone number, or Telegram profile in our medical records.</i>',
    buttons: {
      askAi: '💬 Ask Health Question Anonymously',
      askAnon: '🤫 Submit an Anonymous Question',
      healthTopics: '📚 Health Topics',
      counselorSupport: '🩺 Consult a Healthcare Professional',
      changeLanguage: '🌐 Change Language',
      hotlines: '🚨 Emergency Hotlines',
      backToMenu: '🔙 Main Menu',
    },
    anonAiQuestion: {
      prompt: '<b>Ask Your Health Question Anonymously</b>\n\nYou can ask any health-related question without sharing your identity. Aman Care will provide helpful health information and guidance.\n\n<i>Please type your question below:</i>',
      disclaimer: '⚠️ <i>Aman Care AI provides educational guidance only. It does not replace professional medical diagnosis or prescription.</i>',
    },
    counselorQuestion: {
      prompt: '<b>Submit an Anonymous Question</b>\n\nA qualified human counselor will review your question. You do not need to share your identity.\n\n<i>Please type your question below:</i>',
      receivedSuccess: '✅ <b>Question Submitted Anonymously!</b>',
      refCodeNotice: 'Save this reference code to check your answer:',
    },
    aiChat: {
      startPrompt: '<b>Ask Your Health Question Anonymously</b>\n\nYou can ask any health-related question without sharing your identity. Aman Care will provide helpful health information and guidance.\n\n<i>Please type your question below:</i>',
      thinkingMessage: '💭 Aman Care AI is preparing a safe response...',
      disclaimer: '⚠️ <i>Aman Care AI provides educational guidance only. It does not provide medical diagnoses or prescriptions.</i>',
    },
    anonQuestion: {
      prompt: '<b>Submit an Anonymous Question</b>\n\nA qualified human counselor will review your question. You do not need to share your identity.\n\n<i>Please type your question below:</i>',
      receivedSuccess: '✅ <b>Question Submitted Anonymously!</b>',
      refCodeNotice: 'Save this reference code to check your answer:',
    },
    counselor: {
      prompt: '<b>Submit an Anonymous Question</b>\n\nA qualified human counselor will review your question. You do not need to share your identity.\n\n<i>Please type your question below:</i>',
      scheduledNotice: '✅ <b>Counselor Request Received</b>\n\nA counselor will review your request. Your privacy is strictly preserved.',
    },
    topics: {
      title: '📚 <b>Health & Wellbeing Library</b>',
      selectPrompt: 'Select a topic below to read verified, youth-friendly health guidance:',
      list: [
        {
          id: 'menstrual',
          title: '🩸 Menstrual Health',
          description: 'Understanding your cycle, tracking periods, managing cramps, and hygiene myths vs. facts.',
        },
        {
          id: 'puberty',
          title: '🌱 Puberty & Body Changes',
          description: 'Physical and hormonal changes during adolescence, body confidence, and self-care.',
        },
        {
          id: 'contraception',
          title: '🛡️ Contraception & Family Planning',
          description: 'Methods of contraception, preventing unwanted pregnancy, STIs, and emergency contraception.',
        },
        {
          id: 'relationships',
          title: '🤝 Consent & Healthy Relationships',
          description: 'Recognizing mutual consent, healthy boundaries, respect, and communication.',
        },
        {
          id: 'gbv',
          title: '🛑 Violence & Harassment Protection',
          description: 'Recognizing abuse, rights under Ethiopian law, safe exit steps, and legal/health support.',
        },
        {
          id: 'mental',
          title: '🧠 Mental & Emotional Wellbeing',
          description: 'Managing student stress, exam anxiety, depression, and building self-esteem.',
        },
        {
          id: 'myths',
          title: '🔍 Myths vs. Facts',
          description: 'Debunking common social taboos and misconceptions about reproductive health in Ethiopia.',
        },
      ],
    },
    crisis: {
      bannerTitle: '🚨 <b>Emergency Support & Free Hotlines</b>',
      body: 'If you or someone you know is in immediate danger, facing severe bleeding, or experiencing sexual assault, please reach out to these free national services:',
      hotline952: '📞 National Youth & Health Hotline: <b>952 / 7711</b>',
      hotlineEWLA: '⚖️ Ethiopian Women Lawyers Assoc. (GBV Support): <b>9511</b>',
      hotlineMental: '🧠 Mental Health & Suicide Prevention: <b>8335</b>',
    },
  },

  am: {
    languageName: 'አማርኛ',
    flag: '🇪🇹',
    welcome: '🌸 <b>እንኳን ወደ አማን ኬር (Aman Care) በደህና መጡ!</b>\n\nለኢትዮጵያ ሁለተኛ ደረጃና ዩኒቨርሲቲ ተማሪዎች የተዘጋጀ አስተማማኝ፣ ሚስጥራዊ እና ከፍርድ ነፃ የስነ-ተዋልዶ ጤና እና የማማከር መድረክ።',
    selectLanguagePrompt: 'ለመጀመር እባክዎ የሚፈልጉትን ቋንቋ ይምረጡ፡',
    languageSetConfirmation: '✅ ቋንቋዎ ወደ <b>አማርኛ</b> ተቀይሯል።',
    mainMenuTitle: '🌿 <b>የአማን ኬር ዋና ሜኑ</b>\n\nዛሬ በምን ልንረዳዎ እንችላለን? እዚህ የሚያደርጉት ነገር ሁሉ 100% በሚስጥር የተጠበቀ ነው።',
    privacyNotice: '🔒 <i>ሚስጥራዊነት፡ ስምዎን፣ ስልክ ቁጥርዎን ወይም የቴሌግራም መረጃዎን በጤና መዛግብት ውስጥ በፍጹም አናስቀምጥም።</i>',
    buttons: {
      askAi: '💬 ስም-አልባ የጤና ጥያቄ ይጠይቁ',
      askAnon: '🤫 ስም-አልባ ጥያቄ ያቅርቡ',
      healthTopics: '📚 የጤና ርዕሶች',
      counselorSupport: '🩺 የጤና ባለሙያ አማካሪን ያማክሩ',
      changeLanguage: '🌐 ቋንቋ ይቀይሩ',
      hotlines: '🚨 የአደጋ ጊዜ ስልኮች',
      backToMenu: '🔙 ዋና ሜኑ',
    },
    anonAiQuestion: {
      prompt: '<b>የጤና ጥያቄዎን ስም-አልባ ሆነው ይጠይቁ</b>\n\nማንነትዎን ሳይገልጹ ማንኛውንም ከጤና ጋር የተያያዘ ጥያቄ መጠየቅ ይችላሉ። አማን ኬር ጠቃሚ የጤና መረጃ እና መመሪያ ይሰጥዎታል።\n\n<i>እባክዎ ጥያቄዎን ከታች ይጻፉ፡</i>',
      disclaimer: '⚠️ <i>አማን ኬር AI ትምህርታዊ መረጃ ብቻ ይሰጣል። የህክምና ምርመራ ወይም መድኃኒት ማዘዣ አይተካም።</i>',
    },
    counselorQuestion: {
      prompt: '<b>ስም-አልባ ጥያቄ ያቅርቡ</b>\n\nብቃት ያለው አማካሪ ጥያቄዎን አይቶ ምላሽ ይሰጥዎታል። ማንነትዎን መግለጽ አያስፈልግዎትም።\n\n<i>እባክዎ ጥያቄዎን ከታች ይጻፉ፡</i>',
      receivedSuccess: '✅ <b>ጥያቄዎ በሚስጥር ደርሶናል!</b>',
      refCodeNotice: 'ምላሽዎን ለመከታተል ይህንን ኮድ ያስቀምጡ፡',
    },
    aiChat: {
      startPrompt: '<b>የጤና ጥያቄዎን ስም-አልባ ሆነው ይጠይቁ</b>\n\nማንነትዎን ሳይገልጹ ማንኛውንም ከጤና ጋር የተያያዘ ጥያቄ መጠየቅ ይችላሉ። አማን ኬር ጠቃሚ የጤና መረጃ እና መመሪያ ይሰጥዎታል።\n\n<i>እባክዎ ጥያቄዎን ከታች ይጻፉ፡</i>',
      thinkingMessage: '💭 አማን ኬር AI ምላሽ በማዘጋጀት ላይ ነው...',
      disclaimer: '⚠️ <i>አማን ኬር AI ትምህርታዊ መረጃ ብቻ ይሰጣል። የህክምና ምርመራ ወይም መድኃኒት ማዘዣ አይተካም።</i>',
    },
    anonQuestion: {
      prompt: '<b>ስም-አልባ ጥያቄ ያቅርቡ</b>\n\nብቃት ያለው አማካሪ ጥያቄዎን አይቶ ምላሽ ይሰጥዎታል። ማንነትዎን መግለጽ አያስፈልግዎትም።\n\n<i>እባክዎ ጥያቄዎን ከታች ይጻፉ፡</i>',
      receivedSuccess: '✅ <b>ጥያቄዎ በሚስጥር ደርሶናል!</b>',
      refCodeNotice: 'ምላሽዎን ለመከታተል ይህንን ኮድ ያስቀምጡ፡',
    },
    counselor: {
      prompt: '<b>ስም-አልባ ጥያቄ ያቅርቡ</b>\n\nብቃት ያለው አማካሪ ጥያቄዎን አይቶ ምላሽ ይሰጥዎታል። ማንነትዎን መግለጽ አያስፈልግዎትም።\n\n<i>እባክዎ ጥያቄዎን ከታች ይጻፉ፡</i>',
      scheduledNotice: '✅ <b>የአማካሪ ጥያቄዎ ደርሷል</b>\n\nአማካሪዎ በቅርቡ ያነጋግርዎታል። ሚስጥርዎ የተጠበቀ ነው።',
    },
    topics: {
      title: '📚 <b>የስነ-ተዋልዶ ጤና እና ደህንነት መረጃዎች</b>',
      selectPrompt: 'የተረጋገጡ የጤና መረጃዎችን ለማንበብ ከታች ካሉት ርዕሶች ይምረጡ፡',
      list: [
        {
          id: 'menstrual',
          title: '🩸 የወር አበባ ጤና',
          description: 'የወር አበባ ዑደትን መረዳት፣ ህመምን ማስታገስ፣ የግል ንፅህና እና የተሳሳቱ አመለካከቶች።',
        },
        {
          id: 'puberty',
          title: '🌱 የጉርምስናና የአካል ለውጦች',
          description: 'በጉርምስና ወቅት የሚከሰቱ አካላዊና ሆርሞናዊ ለውጦች፣ በራስ መተማመን እና ራስን መንከባከብ።',
        },
        {
          id: 'contraception',
          title: '🛡️ የእርግዝና መከላከያ ዘዴዎች',
          description: 'ያልተፈለገ እርግዝናንና የአባላዘር በሽታዎችን መከላከል፣ የአደጋ ጊዜ መከላከያ ክኒኖች።',
        },
        {
          id: 'relationships',
          title: '🤝 የፍቅር ግንኙነትና የጋራ ስምምነት',
          description: 'ጤናማ ግንኙነት፣ የግል ወሰኖችን ማክበር፣ መከባበርና ግልጽ ውይይት።',
        },
        {
          id: 'gbv',
          title: '🛑 ከጥቃትና ትንኮሳ መጠበቅ',
          description: 'ፆታዊ ትንኮሳን መረዳት፣ በኢትዮጵያ ሕግ ጥበቃ ማግኘት፣ ራስን መጠበቅና ነፃ የእርዳታ መስመሮች።',
        },
        {
          id: 'mental',
          title: '🧠 የአእምሮና የስሜት ጤና',
          description: 'የተማሪነት ውጥረትን መቆጣጠር፣ የፈተና ጭንቀት፣ ድብርት እና ማሸነፊያ መንገዶች።',
        },
        {
          id: 'myths',
          title: '🔍 እውነታ እና የተሳሳቱ አመለካከቶች',
          description: 'በህብረተሰቡ ውስጥ ስለ ስነ-ተዋልዶ ጤና የሚወሩ የተሳሳቱ እምነቶች ሳይንሳዊ እውነታዎች።',
        },
      ],
    },
    crisis: {
      bannerTitle: '🚨 <b>የአደጋ ጊዜ ነፃ የስልክ መስመሮች</b>',
      body: 'እርስዎ ወይም የሚያውቁት ሰው አፋጣኝ አደጋ ውስጥ ከሆኑ ወይም ፆታዊ ጥቃት ከደረሰባቸው እባክዎ እነዚህን ነፃ ቁጥሮች ይደውሉ፡',
      hotline952: '📞 የብሔራዊ ጤና እና የወጣቶች የስልክ መስመር፡ <b>952 / 7711</b>',
      hotlineEWLA: '⚖️ የኢትዮጵያ ሴት የህግ ባለሙያዎች ማህበር (የጥቃት ድጋፍ)፡ <b>9511</b>',
      hotlineMental: '🧠 የአእምሮ ጤና እና የጭንቀት ማስታገሻ መስመር፡ <b>8335</b>',
    },
  },

  om: {
    languageName: 'Afaan Oromoo',
    flag: '🌳',
    welcome: '🌸 <b>Baga nagaan gara Aman Care dhuftan!</b>\n\nBarattoota Itoophiyaaf waltajjii fayyaa wal-hormaataa fi gorsa icciitii ta\'ee fi sodaa malee itti fayyadaman.',
    selectLanguagePrompt: 'Jalqabuuf maaloo afaan filadhaa:',
    languageSetConfirmation: '✅ Afaan keessan gara <b>Afaan Oromootti</b> jijjiirameera.',
    mainMenuTitle: '🌿 <b>Baafata Aman Care</b>\n\nHar\'a maaliin isin gargaaruu dandeenya? Wanti asitti raawwatan hunduu icciitiin kan eegamedha.',
    privacyNotice: '🔒 <i>Icciitii: Maqaa keessan, lakkoofsa bilbilaa yookiin odeeffannoo Telegram hin galmeessinu.</i>',
    buttons: {
      askAi: '💬 Gaaffii Fayyaa Icciitiin Gaafadhaa',
      askAnon: '🤫 Gaaffii Icciitii Dhiyeessaa',
      healthTopics: '📚 Mata Dureewwan Fayyaa',
      counselorSupport: '🩺 Ogeessa Fayyaa Mari\'adhaa',
      changeLanguage: '🌐 Afaan Jijjiiraa',
      hotlines: '🚨 Sarara Balaa Qaqqabiinsaa',
      backToMenu: '🔙 Gara Baafataatti',
    },
    anonAiQuestion: {
      prompt: '<b>Gaaffii Fayyaa Keessan Icciitiin Gaafadhaa</b>\n\nEenyummaa keessan beeksisuu malee gaaffii fayyaa kamiyyuu gaafachuu dandeessu. Aman Care odeeffannoo fi qajeelfama fayyaa isiniif kenna.\n\n<i>Maaloo gaaffii keessan barreessaa:</i>',
      disclaimer: '⚠️ <i>Aman Care AI odeeffannoo barnootaaf qofa kenna. Qorannoo yaalaa ykn ajaja qorichaa bakka hin bu\'u.</i>',
    },
    counselorQuestion: {
      prompt: '<b>Gaaffii Icciitiin Dhiyeessaa</b>\n\nOgeessi gorsaa gaaffii keessan ilaalee deebii kenna. Eenyummaa keessan beeksisuun hin barbaachisu.\n\n<i>Maaloo gaaffii keessan barreessaa:</i>',
      receivedSuccess: '✅ <b>Gaaffiin keessan icciitiin nu gaheera!</b>',
      refCodeNotice: 'Deebii keessan hordofuuf koodii kana olkaa\'adha:',
    },
    aiChat: {
      startPrompt: '<b>Gaaffii Fayyaa Keessan Icciitiin Gaafadhaa</b>\n\nEenyummaa keessan beeksisuu malee gaaffii fayyaa kamiyyuu gaafachuu dandeessu. Aman Care odeeffannoo fi qajeelfama fayyaa isiniif kenna.\n\n<i>Maaloo gaaffii keessan barreessaa:</i>',
      thinkingMessage: '💭 Aman Care AI deebii qopheessaa jira...',
      disclaimer: '⚠️ <i>Aman Care AI odeeffannoo barnootaaf qofa kenna. Qorannoo yaalaa ykn ajaja qorichaa bakka hin bu\'u.</i>',
    },
    anonQuestion: {
      prompt: '<b>Gaaffii Icciitiin Dhiyeessaa</b>\n\nOgeessi gorsaa gaaffii keessan ilaalee deebii kenna. Eenyummaa keessan beeksisuun hin barbaachisu.\n\n<i>Maaloo gaaffii keessan barreessaa:</i>',
      receivedSuccess: '✅ <b>Gaaffiin keessan icciitiin nu gaheera!</b>',
      refCodeNotice: 'Deebii keessan hordofuuf koodii kana olkaa\'adha:',
    },
    counselor: {
      prompt: '<b>Gaaffii Icciitiin Dhiyeessaa</b>\n\nOgeessi gorsaa gaaffii keessan ilaalee deebii kenna. Eenyummaa keessan beeksisuun hin barbaachisu.\n\n<i>Maaloo gaaffii keessan barreessaa:</i>',
      scheduledNotice: '✅ <b>Gaaffiin gorsaa keessan dhiyaateera</b>\n\nOgeessi yeroo dhiyootti isin qunnama. Icciitiin keessan eegamaadha.',
    },
    topics: {
      title: '📚 <b>Barnoota Fayyaa Wal-hormaataa</b>',
      selectPrompt: 'Odeeffannoo mirkanaa\'e dubbisuuf mata duree filadhaa:',
      list: [
        {
          id: 'menstrual',
          title: '🩸 Fayyaa Laguu (Marsaa)',
          description: 'Marsaa laguu hubachuu, dhukkubbii hir\'isuu, fi qulqullina eeggachuu.',
        },
        {
          id: 'puberty',
          title: '🌱 Jijjiirama Qaamaa fi Ga\'eessummaa',
          description: 'Jijjiiramoota umrii dargaggummaa, of-eeggannoo fi ofitti amanamummaa.',
        },
        {
          id: 'contraception',
          title: '🛡️ Maloota Ittisa Ulfaa',
          description: 'Ulfa hin barbaachisne ittisuu, dhibee daddarboo fi ittisa hatattamaa.',
        },
        {
          id: 'relationships',
          title: '🤝 Waliigaltee fi Hariiroo Fayyaalessa',
          description: 'Wal-kabajuu, daangaa namootaa eeguu, fi marii bilisaa.',
        },
        {
          id: 'gbv',
          title: '🛑 Miidhaa fi Ceephoo Irraa Of Eeguu',
          description: 'Mirga seera Itoophiyaa, miidhaa jalaa ba\'uu, fi deeggarsa argachuu.',
        },
        {
          id: 'mental',
          title: '🧠 Fayyaa Sammuu fi Dhiphina Hir\'isuu',
          description: 'Dhiphina qormaataa fi barumsaa to\'achuu fi abdii qabaachuu.',
        },
        {
          id: 'myths',
          title: '🔍 Dhugaa fi Yaada Dogoggoraa',
          description: 'Ilaalcha dogoggoraa hawaasa keessaa saayinsiin qulqulleessuu.',
        },
      ],
    },
    crisis: {
      bannerTitle: '🚨 <b>Sarara Bilbilaa Balaa Tolaa</b>',
      body: 'Yoo balaan cimaan isin mudate ykn miidhaan saalaa qaqqabe, bilbila tolaa kana fayyadamaa:',
      hotline952: '📞 Sarara Fayyaa Biyyooleessaa: <b>952 / 7711</b>',
      hotlineEWLA: '⚖️ Waldaa Dubartoota Ogeessota Seeraa (EWLA): <b>9511</b>',
      hotlineMental: '🧠 Deeggarsa Fayyaa Sammuu: <b>8335</b>',
    },
  },

  ti: {
    languageName: 'ትግርኛ',
    flag: '🇪🇷',
    welcome: '🌸 <b>እንቋዕ ናብ ኣማን ኬር (Aman Care) ብደሓን መጻእኩም!</b>\n\nንተምሃሮ ኢትዮጵያ ዝተዳለወ ውሑስ፣ ምስጢራውን ካብ ፍርዲ ናጻ ዝኾነ ናይ ስነ-ተዋልዶ ጥዕናን ምኽርን መድረኽ።',
    selectLanguagePrompt: 'ንምጅማር በጃኹም ዝደለይዎ ቋንቋ ይምረጹ፡',
    languageSetConfirmation: '✅ ቋንቋኹም ናብ <b>ትግርኛ</b> ተቐዪሩ ኣሎ።',
    mainMenuTitle: '🌿 <b>ናይ ኣማን ኬር ዋና ሜኑ</b>\n\nሎሚ ብምንታይ ክንሕግዘኩም ንኽእል? ኣብዚ ዝግበር ኩሉ 100% ብምስጢር ዝተሓለወ እዩ።',
    privacyNotice: '🔒 <i>ምስጢራዊነት፡ ስምኩም፣ ቁጽሪ ተሌፎንኩም ወይ ናይ ቴሌግራም ሓበሬታኹም ኣብ ጥዕና መዛግብቲ ኣይነቐምጥን ኢና።</i>',
    buttons: {
      askAi: '💬 ብዘይስም ናይ ጥዕና ሕቶ ሕተቱ',
      askAnon: '🤫 ብዘይስም ሕቶ ኣቕርቡ',
      healthTopics: '📚 ናይ ጥዕና ኣርእስታት',
      counselorSupport: '🩺 ናይ ጥዕና በዓል ሞያ ኣማኽሩ',
      changeLanguage: '🌐 ቋንቋ ምቕያር',
      hotlines: '🚨 ናይ ህጹጽ ሓደጋ መስመራት',
      backToMenu: '🔙 ዋና ሜኑ',
    },
    anonAiQuestion: {
      prompt: '<b>ናይ ጥዕና ሕቶኹም ብዘይስም ሕተቱ</b>\n\nመንነትኩም ከይገለጽኩም ዝኾነ ናይ ጥዕና ሕቶ ክትሓቱ ትኽእሉ ኢኹም። ኣማን ኬር ጠቓሚ ናይ ጥዕና ሓበሬታን መምርሕን ክህበኩም እዩ።\n\n<i>በጃኹም ሕቶኹም ኣብ ታሕቲ ጸሓፉ፡</i>',
      disclaimer: '⚠️ <i>ኣማን ኬር AI ትምህርታዊ ሓበሬታ ጥራይ ይህብ። ናይ ሓኪም መርመራ ወይ መድሃኒት ኣይትክእን እዩ።</i>',
    },
    counselorQuestion: {
      prompt: '<b>ብዘይስም ሕቶ ምቕራብ</b>\n\nብቑዕ ኣማኻሪ ንሕቶኹም ርእዩ መልሲ ክህበኩም እዩ። መንነትኩም ክትገልጹ ኣየድልየኩምን እዩ።\n\n<i>በጃኹም ሕቶኹም ኣብ ታሕቲ ጸሓፉ፡</i>',
      receivedSuccess: '✅ <b>ሕቶኹም ብምስጢር በጺሑና ኣሎ!</b>',
      refCodeNotice: 'መልስኹም ንምክትታል ነዚ ኮድ ዓቅብዎ፡',
    },
    aiChat: {
      startPrompt: '<b>ናይ ጥዕና ሕቶኹም ብዘይስም ሕተቱ</b>\n\nመንነትኩም ከይገለጽኩም ዝኾነ ናይ ጥዕና ሕቶ ክትሓቱ ትኽእሉ ኢኹም። ኣማን ኬር ጠቓሚ ናይ ጥዕና ሓበሬታን መምርሕን ክህበኩም እዩ።\n\n<i>በጃኹም ሕቶኹም ኣብ ታሕቲ ጸሓፉ፡</i>',
      thinkingMessage: '💭 ኣማን ኬር AI ምላሽ የዳልው ኣሎ...',
      disclaimer: '⚠️ <i>ኣማን ኬር AI ትምህርታዊ ሓበሬታ ጥራይ ይህብ። ናይ ሓኪም መርመራ ወይ መድሃኒት ኣይትክእን እዩ።</i>',
    },
    anonQuestion: {
      prompt: '<b>ብዘይስም ሕቶ ምቕራብ</b>\n\nብቑዕ ኣማኻሪ ንሕቶኹም ርእዩ መልሲ ክህበኩም እዩ። መንነትኩም ክትገልጹ ኣየድልየኩምን እዩ።\n\n<i>በጃኹም ሕቶኹም ኣብ ታሕቲ ጸሓፉ፡</i>',
      receivedSuccess: '✅ <b>ሕቶኹም ብምስጢር በጺሑና ኣሎ!</b>',
      refCodeNotice: 'መልስኹም ንምክትታል ነዚ ኮድ ዓቅብዎ፡',
    },
    counselor: {
      prompt: '<b>ብዘይስም ሕቶ ምቕራብ</b>\n\nብቑዕ ኣማኻሪ ንሕቶኹም ርእዩ መልሲ ክህበኩም እዩ። መንነትኩም ክትገልጹ ኣየድልየኩምን እዩ።\n\n<i>በጃኹም ሕቶኹም ኣብ ታሕቲ ጸሓፉ፡</i>',
      scheduledNotice: '✅ <b>ሕቶኹም በጺሑና ኣሎ</b>\n\nኣማኻሪ ብቐረባ ግዜ ክረኽበኩም እዩ። ምስጢርኩም ሕሉው እዩ።',
    },
    topics: {
      title: '📚 <b>ናይ ስነ-ተዋልዶ ጥዕና ኣርእስታት</b>',
      selectPrompt: 'ዝተረጋገጸ ሓበሬታ ንምንባብ ካብዞም ዝስዕቡ ይምረጹ፡',
      list: [
        {
          id: 'menstrual',
          title: '🩸 ጥዕና ጽግያት (ወርሓዊ ጽግያት)',
          description: 'ዑደት ጽግያት ምርዳእ፣ ቃንዛ ምቅላል፣ ጽሬት ምክትታልን ግጉይ ኣመለኻኽታታትን።',
        },
        {
          id: 'puberty',
          title: '🌱 ጉርዝውናን ኣካላዊ ለውጥታትን',
          description: 'ኣብ እዋን ጉርዝውና ዝመጹ ኣካላዊ ለውጥታት፣ ርእሰ-ምትእምማን ምዕባይን ሓልዮትን።',
        },
        {
          id: 'contraception',
          title: '🛡️ ሜላታት ምቁጽጻር ወሊድ',
          description: 'ዘይድለ ጥንሲ ምክልኻል፣ ሕማማት መተሓላለፊ ርክብን ህጹጽ መከላኸልን።',
        },
        {
          id: 'relationships',
          title: '🤝 ጥዑይ ርክብን ሓባራዊ ስምምዕን',
          description: 'ምክብባር፣ ናይ ገዛእ ርእሲ ደረት ምሕላውን ግሉጽ ዝርርብን።',
        },
        {
          id: 'gbv',
          title: '🛑 ካብ ዓመጽን ትንኮሳን ምሕላው',
          description: 'ፆታዊ ትንኮሳ ምፍላጥ፣ ብሕጊ ኢትዮጵያ ዝወሃብ ድሕነትን ናጻ ናይ ሓገዝ መስመራትን።',
        },
        {
          id: 'mental',
          title: '🧠 ኣእምሮኣውን ስምዒታውን ጥዕና',
          description: 'ጭንቀት ትምህርቲ ምቁጽጻር፣ ፍርሂ ፈተናን ተስፋ ምሓዝን።',
        },
        {
          id: 'myths',
          title: '🔍 ሓቅን ግጉይ ኣመለኻኽታታትን',
          description: 'ኣብ ሕብረተሰብ ብዛዕባ ስነ-ተዋልዶ ጥዕና ዝወርዩ ግጉያት እምነታት ሳይንሳዊ መብርሂ።',
        },
      ],
    },
    crisis: {
      bannerTitle: '🚨 <b>ናይ ህጹጽ ሓደጋ ናጻ መስመራት</b>',
      body: 'ህጹጽ ሓደጋ እንተጋጢምኩም ወይ ፆታዊ ጥቃት እንተበጺሑኩም በዞም ነጻ ቁጽርታት ደውሉ፡',
      hotline952: '📞 ናይ ሃገር ጥዕናን መንእሰያትን መስመር፡ <b>952 / 7711</b>',
      hotlineEWLA: '⚖️ ማሕበር ደቀንስትዮ ሰብ ሞያ ሕጊ (EWLA)፡ <b>9511</b>',
      hotlineMental: '🧠 ናይ ኣእምሮ ጥዕና ሓገዝ፡ <b>8335</b>',
    },
  },

  so: {
    languageName: 'Soomaali',
    flag: '🇸🇴',
    welcome: '🌸 <b>Ku soo dhawoow Aman Care!</b>\n\nMadal ammaan ah, sir ah, oo aan lagu xukumin oo loogu talagalay caafimaadka taranka iyo la-talinta ardayda Itoobiya.',
    selectLanguagePrompt: 'Fadlan dooro luqadda aad doorbidayso:',
    languageSetConfirmation: '✅ Luqadda waxaa loo beddelay <b>Soomaali</b>.',
    mainMenuTitle: '🌿 <b>Menu-ga Aman Care</b>\n\nSideen kuugu caawin karnaa maanta? Wax kasta oo aad halkan ku sameyso waa kuwo sir ah oo la ilaaliyo.',
    privacyNotice: '🔒 <i>Ilaalinta Sirta: Magacaaga, taleefankaaga, ama xogtaada Telegram kuma kaydinno diiwaanka caafimaadka.</i>',
    buttons: {
      askAi: '💬 Weydii Su\'aal Caafimaad Si Qarsoodi ah',
      askAnon: '🤫 Gudbi Su\'aal Qarsoodi ah',
      healthTopics: '📚 Mawduucyada Caafimaadka',
      counselorSupport: '🩺 La Tasho Xirfadle Caafimaad',
      changeLanguage: '🌐 Beddel Luqadda',
      hotlines: '🚨 Khadadka Degdegga ah',
      backToMenu: '🔙 Menu-ga Guud',
    },
    anonAiQuestion: {
      prompt: '<b>Weydii Su\'aashaada Caafimaadka Si Qarsoodi ah</b>\n\nWaxaad weydiin kartaa su\'aal kasta oo la xiriirta caafimaadka adigoon sheegin aqoonsigaaga. Aman Care waxay ku siin doontaa macluumaad caafimaad iyo hagitaan.\n\n<i>Fadlan qor su\'aashaada hoos:</i>',
      disclaimer: '⚠️ <i>Aman Care AI waxay bixisaa macluumaad waxbarasho oo keliya. Ma bedesho baaritaanka dhakhtarka ama daawo qorista.</i>',
    },
    counselorQuestion: {
      prompt: '<b>Gudbi Su\'aal Qarsoodi ah</b>\n\nLa-taliye aqoon u leh ayaa dib u eegi doona su\'aashaada. Uma baahnid inaad sheegto aqoonsigaaga.\n\n<i>Fadlan qor su\'aashaada hoos:</i>',
      receivedSuccess: '✅ <b>Su\'aashaadii si qarsoodi ah ayaa loo helay!</b>',
      refCodeNotice: 'Kaydi lambarkan si aad ula socoto jawaabtaada:',
    },
    aiChat: {
      startPrompt: '<b>Weydii Su\'aashaada Caafimaadka Si Qarsoodi ah</b>\n\nWaxaad weydiin kartaa su\'aal kasta oo la xiriirta caafimaadka adigoon sheegin aqoonsigaaga. Aman Care waxay ku siin doontaa macluumaad caafimaad iyo hagitaan.\n\n<i>Fadlan qor su\'aashaada hoos:</i>',
      thinkingMessage: '💭 Aman Care AI ayaa diyaarinaya jawaabtaada...',
      disclaimer: '⚠️ <i>Aman Care AI waxay bixisaa macluumaad waxbarasho oo keliya. Ma bedesho baaritaanka dhakhtarka ama daawo qorista.</i>',
    },
    anonQuestion: {
      prompt: '<b>Gudbi Su\'aal Qarsoodi ah</b>\n\nLa-taliye aqoon u leh ayaa dib u eegi doona su\'aashaada. Uma baahnid inaad sheegto aqoonsigaaga.\n\n<i>Fadlan qor su\'aashaada hoos:</i>',
      receivedSuccess: '✅ <b>Su\'aashaadii si qarsoodi ah ayaa loo helay!</b>',
      refCodeNotice: 'Kaydi lambarkan si aad ula socoto jawaabtaada:',
    },
    counselor: {
      prompt: '<b>Gudbi Su\'aal Qarsoodi ah</b>\n\nLa-taliye aqoon u leh ayaa dib u eegi doona su\'aashaada. Uma baahnid inaad sheegto aqoonsigaaga.\n\n<i>Fadlan qor su\'aashaada hoos:</i>',
      scheduledNotice: '✅ <b>Codsigaagii waa la helay</b>\n\nLa-taliyuhu wuxuu kula soo xiriiri doonaa dhowaan.',
    },
    topics: {
      title: '📚 <b>Mawduucyada Caafimaadka Taranka</b>',
      selectPrompt: 'Dooro mawduuc si aad u akhriso macluumaad sax ah:',
      list: [
        {
          id: 'menstrual',
          title: '🩸 Caafimaadka Caadada',
          description: 'Fahamka wareegga caadada, xanuunka caadada, iyo nadaafadda saxda ah.',
        },
        {
          id: 'puberty',
          title: '🌱 Qaan-gaarnimada iyo Isbeddellada Jirka',
          description: 'Isbeddelka jirka xilliga dhalinyaranimada iyo isku kalsoonida.',
        },
        {
          id: 'contraception',
          title: '🛡️ Ka Hortagga Uurka Aan La Qorsheyn',
          description: 'Hababka ka hortagga uurka iyo cudurrada galmada lagu kala qaado.',
        },
        {
          id: 'relationships',
          title: '🤝 Xiriir Caafimaad Qaba iyo Is-ogolaansho',
          description: 'Ixtiraamka labada dhinac, xuduudaha shakhsiga ah, iyo wada-hadalka wanaagsan.',
        },
        {
          id: 'gbv',
          title: '🛑 Ka Hortagga Xadgudubka iyo Dhibaatada',
          description: 'Fahamka xuquuqdaada, sida looga baxo xaaladaha halista ah, iyo helitaanka gargaar.',
        },
        {
          id: 'mental',
          title: '🧠 Caafimaadka Maskaxda iyo Welwelka',
          description: 'Maareynta walwalka waxbarashada, cadaadiska imtixaanka, iyo dhisidda niyadda.',
        },
        {
          id: 'myths',
          title: '🔍 Xaqiiqda iyo Fikradaha Qaldan',
          description: 'Fikradaha qaldan ee bulshada dhexdeeda laga aaminsan yahay caafimaadka taranka.',
        },
      ],
    },
    crisis: {
      bannerTitle: '🚨 <b>Khadadka Degdegga ah ee Bilaashka ah</b>',
      body: 'Haddii aad ku jirto xaalad halis ah ama laguu geystay tacaddi, fadlan wac khadadkan bilaashka ah:',
      hotline952: '📞 Khadka Caafimaadka iyo Dhalinyarada: <b>952 / 7711</b>',
      hotlineEWLA: '⚖️ Ururka Qareennada Haweenka Itoobiya (EWLA): <b>9511</b>',
      hotlineMental: '🧠 Taageerada Caafimaadka Maskaxda: <b>8335</b>',
    },
  },

  sid: {
    languageName: 'Sidaamu Afoo',
    flag: '🌾',
    welcome: '🌸 <b>Aman Care daafantininke baga danchuun dagginoonni!</b>\n\nItoophiyu roreessaancho roroggeessira dancha, maaxantinonna fayyimmate ronso baxxino gorsa afi\'noonni darga.',
    selectLanguagePrompt: 'Hanafeemmo gede afoo doorshe assi\'ra:',
    languageSetConfirmation: '✅ Afuu doorshi <b>Sidaamu Afoo</b> ikkino.',
    mainMenuTitle: '🌿 <b>Aman Care Handuuro</b>\n\nTecho mayiin kaa\'lino? Kuni baalu maaxantinotenni agarantinote.',
    privacyNotice: '🔒 <i>Maaxantino: Su\'ma\'ne, silke\'ne woy Telegram xawaa\'la fayyimmate borro giddonni di-worsheemmo.</i>',
    buttons: {
      askAi: '💬 Fayyimmate Xa\'mo Maaxantinotenni Xa\'mi\'ra',
      askAnon: '🤫 Maaxantino Xa\'mo Borreessa',
      healthTopics: '📚 Fayyimmate Rooso',
      counselorSupport: '🩺 Fayyimmate Ogeessa Kaa\'lo Xa\'mi\'ra',
      changeLanguage: '🌐 Afoo Soorri',
      hotlines: '🚨 Qorophote Silke',
      backToMenu: '🔙 Handuuraho Qolli',
    },
    anonAiQuestion: {
      prompt: '<b>Fayyimmate Xa\'mo\'ne Maaxantinotenni Xa\'mi\'ra</b>\n\nAyimmanke afa hoogge fayyimmate daafira mayi xa\'mono xa\'ma dandiinanni. Aman Care dancha fayyimmate rosonna qoropho aanno\'ne.\n\n<i>Xa\'mo\'ne worronni borreessine:</i>',
      disclaimer: '⚠️ <i>Aman Care AI rosu hedo calla aanno. Xaggete xuriisisaano woy xagga borreessa di-ikkino.</i>',
    },
    counselorQuestion: {
      prompt: '<b>Maaxantino Xa\'mo Borreessa</b>\n\nAyimmanke afa hoogge xa\'mo worranni, ogemmo noosi gorsaancho dawaro aanno\'ne.\n\n<i>Xa\'mo\'ne borreessine:</i>',
      receivedSuccess: '✅ <b>Xa\'mo\'ne maaxantinotenni iillitino!</b>',
      refCodeNotice: 'Dawaro afi\'rate kuneeti koodi qolli amada:',
    },
    aiChat: {
      startPrompt: '<b>Fayyimmate Xa\'mo\'ne Maaxantinotenni Xa\'mi\'ra</b>\n\nAyimmanke afa hoogge fayyimmate daafira mayi xa\'mono xa\'ma dandiinanni. Aman Care dancha fayyimmate rosonna qoropho aanno\'ne.\n\n<i>Xa\'mo\'ne worronni borreessine:</i>',
      thinkingMessage: '💭 Aman Care AI dawaro qixxeessanni no...',
      disclaimer: '⚠️ <i>Aman Care AI rosu hedo calla aanno. Xaggete xuriisisaano woy xagga borreessa di-ikkino.</i>',
    },
    anonQuestion: {
      prompt: '<b>Maaxantino Xa\'mo Borreessa</b>\n\nAyimmanke afa hoogge xa\'mo worranni, ogemmo noosi gorsaancho dawaro aanno\'ne.\n\n<i>Xa\'mo\'ne borreessine:</i>',
      receivedSuccess: '✅ <b>Xa\'mo\'ne maaxantinotenni iillitino!</b>',
      refCodeNotice: 'Dawaro afi\'rate kuneeti koodi qolli amada:',
    },
    counselor: {
      prompt: '<b>Maaxantino Xa\'mo Borreessa</b>\n\nAyimmanke afa hoogge xa\'mo worranni, ogemmo noosi gorsaancho dawaro aanno\'ne.\n\n<i>Xa\'mo\'ne borreessine:</i>',
      scheduledNotice: '✅ <b>Xa\'mo\'ne iillitino</b>\n\nGorsaancho shiima yanna giddonni xaadi\'ranno\'ne.',
    },
    topics: {
      title: '📚 <b>Fayyimmate Rosi Kifilluwa</b>',
      selectPrompt: 'Woyyino roso nabbawate handuuro doodhe:',
      list: [
        {
          id: 'menstrual',
          title: '🩸 Aganu Daa\'ma (Laguu)',
          description: 'Aganu daa\'ma huwata, xissiishe xeertisa, fiitte agadhanna hige rosama.',
        },
        {
          id: 'puberty',
          title: '🌱 Veddakkoninna Bisukki Soorro',
          description: 'Veddekko yannara bisu giddonni ikkannoha, umokki ammananna fiitte.',
        },
        {
          id: 'contraception',
          title: '🛡️ Qara Hoogaani Buqqe Gede Kaa\'lo',
          description: 'Hasaamboonnikki buqqe qoropha, buqqe roso amadisiisaano.',
        },
        {
          id: 'relationships',
          title: '🤝 Baxillu Halchonna Sumuu Yaammo',
          description: 'Mito mito ayirrisa, uminke daa\'ma agadhanna qarra fula.',
        },
        {
          id: 'gbv',
          title: '🛑 Qarraani Gaabbote Gede Agadhano',
          description: 'Itoophiyu higge ayiddino kaa\'lo, qorophotenna danchu garinni fula.',
        },
        {
          id: 'mental',
          title: '🧠 Surrenna Wodaninke Fayyimma',
          description: 'Rosi dhiphisiishanna qorophote xissiishe xeertisa.',
        },
        {
          id: 'myths',
          title: '🔍 Halaalena Hundi Heeshsho',
          description: 'Mannoote giddo fayyimmate daafira karsantino garre halaale kulla.',
        },
      ],
    },
    crisis: {
      bannerTitle: '🚨 <b>Qorophote Silki Miteentenni</b>',
      body: 'Gudisino qarrinna buqqe xissiishe iillituro kuneeti kaffalo dino silke bilbille:',
      hotline952: '📞 Gashshootu Fayyimmatenna Wedellaho Silke: <b>952 / 7711</b>',
      hotlineEWLA: '⚖️ Itoophiyu Meento Higgete Rossinoonni Ogeeyye (EWLA): <b>9511</b>',
      hotlineMental: '🧠 Surre Fayyimmate Kaa\'lo: <b>8335</b>',
    },
  },
};

export function getDictionary(lang: SupportedLanguage = 'en'): LanguagePack {
  return DICTIONARIES[lang] || DICTIONARIES.en;
}
