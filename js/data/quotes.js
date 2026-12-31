/*
 * quotes.js — verses of the Quran and hadiths shown at the end of each stop.
 *
 * IMPORTANT: do not edit the Arabic text by hand. It was copied by a script from
 * digital editions (Quran: "simple" text of the quran-api project; hadiths:
 * hadith-api project). The English is our own plain wording of the meaning, not
 * an official translation, and the app says so.
 * "url" is the page where anyone can check the original.
 * These texts are always shown apart from the jokes.
 * No dependencies.
 */
globalThis.NewlywedLine = globalThis.NewlywedLine || {};

NewlywedLine.quotes = {
  "weddingPrayer": {
    "kind": "hadith",
    "arabic": "بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    "meaning": "The Prophet ﷺ used to say to the newly married: May Allah bless you, send His blessings upon you, and unite the two of you in all that is good.",
    "source": {
      "ar": "سنن أبي داود 2130",
      "en": "Sunan Abi Dawud 2130"
    },
    "url": "https://sunnah.com/abudawud:2130"
  },
  "anotherTrait": {
    "kind": "hadith",
    "arabic": "لاَ يَفْرَكْ مُؤْمِنٌ مُؤْمِنَةً إِنْ كَرِهَ مِنْهَا خُلُقًا رَضِيَ مِنْهَا آخَرَ",
    "meaning": "The Prophet ﷺ said: Let no believing man hold a believing woman in contempt. If one trait of hers displeases him, he will be pleased with another.",
    "source": {
      "ar": "صحيح مسلم 1469",
      "en": "Sahih Muslim 1469"
    },
    "url": "https://sunnah.com/muslim:1469a"
  },
  "servingFamily": {
    "kind": "hadith",
    "arabic": "سَأَلْتُ عَائِشَةَ مَا كَانَ النَّبِيُّ صلى الله عليه وسلم يَصْنَعُ فِي بَيْتِهِ قَالَتْ كَانَ يَكُونُ فِي مِهْنَةِ أَهْلِهِ ـ تَعْنِي خِدْمَةَ أَهْلِهِ ـ فَإِذَا حَضَرَتِ الصَّلاَةُ خَرَجَ إِلَى الصَّلاَةِ",
    "meaning": "Al-Aswad asked Aisha what the Prophet ﷺ used to do at home. She said that he was at the service of his family, and when the time for prayer came he went out to pray.",
    "source": {
      "ar": "صحيح البخاري 676",
      "en": "Sahih al-Bukhari 676"
    },
    "url": "https://sunnah.com/bukhari:676"
  },
  "doNotSpy": {
    "kind": "quran",
    "arabic": "يَا أَيُّهَا الَّذِينَ آمَنُوا اجْتَنِبُوا كَثِيرًا مِنَ الظَّنِّ إِنَّ بَعْضَ الظَّنِّ إِثْمٌ وَلَا تَجَسَّسُوا",
    "meaning": "You who believe, keep away from much suspicion, for some suspicion is a sin, and do not spy.",
    "source": {
      "ar": "سورة الحجرات، من الآية 12",
      "en": "Quran 49:12 (part)"
    },
    "url": "https://quran.com/49/12"
  },
  "balancedSpending": {
    "kind": "quran",
    "arabic": "وَالَّذِينَ إِذَا أَنْفَقُوا لَمْ يُسْرِفُوا وَلَمْ يَقْتُرُوا وَكَانَ بَيْنَ ذَٰلِكَ قَوَامًا",
    "meaning": "And those who, when they spend, are neither wasteful nor miserly, but keep a just balance between the two.",
    "source": {
      "ar": "سورة الفرقان، الآية 67",
      "en": "Quran 25:67"
    },
    "url": "https://quran.com/25/67"
  },
  "strongPerson": {
    "kind": "hadith",
    "arabic": "لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ",
    "meaning": "The Prophet ﷺ said: Being strong is not about winning at wrestling. The strong person is the one who keeps self-control when angry.",
    "source": {
      "ar": "صحيح البخاري 6114",
      "en": "Sahih al-Bukhari 6114"
    },
    "url": "https://sunnah.com/bukhari:6114"
  },
  "parents": {
    "kind": "quran",
    "arabic": "وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا",
    "meaning": "Your Lord has decreed that you worship none but Him, and that you treat your parents with kindness.",
    "source": {
      "ar": "سورة الإسراء، من الآية 23",
      "en": "Quran 17:23 (part)"
    },
    "url": "https://quran.com/17/23"
  },
  "garments": {
    "kind": "quran",
    "arabic": "هُنَّ لِبَاسٌ لَكُمْ وَأَنْتُمْ لِبَاسٌ لَهُنَّ",
    "meaning": "They are a garment for you, and you are a garment for them.",
    "source": {
      "ar": "سورة البقرة، من الآية 187",
      "en": "Quran 2:187 (part)"
    },
    "url": "https://quran.com/2/187"
  },
  "tranquility": {
    "kind": "quran",
    "arabic": "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِقَوْمٍ يَتَفَكَّرُونَ",
    "meaning": "And among His signs is that He created for you, from yourselves, spouses in whom you may find rest, and He placed love and mercy between you. In this there are signs for people who reflect.",
    "source": {
      "ar": "سورة الروم، الآية 21",
      "en": "Quran 30:21"
    },
    "url": "https://quran.com/30/21"
  }
};
