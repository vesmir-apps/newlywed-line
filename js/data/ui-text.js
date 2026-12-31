/*
 * ui-text.js — every word of the interface (buttons, headings, notices).
 *
 * Each text has two versions: ar and en. Words in braces, like {name}, are
 * replaced by the app (see fillText in logic.js).
 * Texts ending in _ahmed / _fatma exist because Arabic verbs change with gender.
 * No dependencies.
 */
globalThis.NewlywedLine = globalThis.NewlywedLine || {};

NewlywedLine.uiText = {
  // General
  appName: { ar: 'خط العرسان', en: 'The Newlywed Line' },
  switchLanguage: { ar: 'English', en: 'عربي' },
  switchLanguageLabel: { ar: 'Switch to English', en: 'التبديل إلى العربية' },
  navHome: { ar: 'الخط', en: 'Line' },
  navMissions: { ar: 'المهام', en: 'Missions' },
  navTest: { ar: 'الاختبار', en: 'Test' },
  navBrake: { ar: 'الفرامل', en: 'Brake' },
  mainMenu: { ar: 'القائمة الرئيسية', en: 'Main menu' },

  // Home
  heroTitle: { ar: 'من الإسكندرية إلى براتيسلافا، ذهاب فقط', en: 'Alexandria to Bratislava, one way' },
  heroText: {
    ar: 'دليل التشغيل الرسمي لزواج {ahmed} و{fatma}. يُرجى التمسّك جيدًا: كلٌّ بالآخر.',
    en: 'The official operating manual for the marriage of {ahmed} and {fatma}. Please hold on tight, to each other.',
  },
  heroStart: { ar: 'اركبا من أول محطة', en: 'Board at the first stop' },
  heroContinue: { ar: 'المحطة التالية: {station}', en: 'Next stop: {station}' },
  heroAgain: { ar: 'رحلة أخرى من البداية', en: 'Ride again from the start' },
  install: { ar: 'إضافة إلى الشاشة الرئيسية', en: 'Add to home screen' },
  installSteps: {
    ar: 'في قائمة المتصفح (⋮)، اختارا «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق».',
    en: 'In the browser menu (⋮), choose "Add to Home screen" or "Install app".',
  },
  installStepsApple: {
    ar: 'في Safari، اضغطا زر المشاركة ثم «إضافة إلى الشاشة الرئيسية». الأفضل فعل ذلك قبل البدء، لأن التقدّم هناك يبدأ من الصفر.',
    en: 'In Safari, tap Share and then "Add to Home Screen". It is best to do this before you start, because progress begins from zero there.',
  },
  heroAlt: {
    ar: 'رسم لترام أزرق فوق سقفه شنط سفر، يسير من قلعة قايتباي في الإسكندرية إلى قلعة براتيسلافا.',
    en: 'Drawing of a blue tram with suitcases on its roof, travelling from the Qaitbay citadel in Alexandria to Bratislava Castle.',
  },
  tramStory: {
    ar: 'توقّف ترام الرمل الأزرق سنة ٢٠٢٦ لإعادة بناء الخط. عربة واحدة وجدت عملًا آخر.',
    en: 'The blue Raml tram stopped in 2026 so that its line could be rebuilt. One carriage found another job.',
  },
  staffTitle: { ar: 'طاقم الخط', en: 'Line staff' },
  staffAhmed: { ar: 'السائق. يعرف الطريق، ويسأل مع ذلك.', en: 'Driver. He knows the way, and asks anyway.' },
  staffFatma: { ar: 'رئيسة مجلس الإدارة. والسائق يتبعها.', en: 'Chair of the Board. The driver reports to her.' },
  mapTitle: { ar: 'محطات الدليل', en: 'Stops of the manual' },
  visited: { ar: 'تمت الزيارة', en: 'Visited' },
  todayTitle: { ar: 'مهام اليوم', en: "Today's missions" },
  todayDone: { ar: 'أُنجز {done} من {total}', en: '{done} of {total} done' },
  todayOpen: { ar: 'إلى المهام', en: 'Go to the missions' },
  brakeTeaser: { ar: 'حدث شيء؟ اسحب الفرامل', en: 'Something happened? Pull the brake' },
  gift: { ar: 'ألف مبروك. هدية لكما، مع كل المحبة.', en: 'Congratulations. A gift for you both, with affection.' },

  // A stop of the manual
  stopNumber: { ar: 'المحطة {number} من {total}', en: 'Stop {number} of {total}' },
  ticketFor: { ar: 'تذكرة {name}', en: "{name}'s ticket" },
  adviceTitle: { ar: 'بلا مزاح', en: 'Without joking' },
  quoteTitle_quran: { ar: 'من القرآن الكريم', en: 'From the Quran' },
  quoteTitle_hadith: { ar: 'من الحديث الشريف', en: 'From the hadith' },
  quoteMeaningNote: { ar: '', en: 'Meaning in our own words, not an official translation.' },
  previousStop: { ar: 'السابقة', en: 'Previous' },
  nextStop: { ar: 'المحطة التالية', en: 'Next stop' },
  backToLine: { ar: 'العودة إلى الخط', en: 'Back to the line' },

  // Missions
  missionsTitle: { ar: 'مهام اليوم', en: "Today's missions" },
  missionsIntro: {
    ar: 'مهمة لكل واحد ومهمة لكما معًا. النقاط مشتركة، لأن الفريق واحد. تتغيّر المهام كل يوم.',
    en: 'One mission each and one together. The points are shared, because it is one team. The missions change every day.',
  },
  missionTogether: { ar: 'معًا', en: 'Together' },
  missionDo: { ar: 'تمّت', en: 'Done' },
  missionUndo: { ar: 'تمّت، تراجع؟', en: 'Done. Undo?' },
  pointsWorth: { ar: '{points} نقطة', en: '{points} points' },
  teamPoints: { ar: 'نقاط الفريق', en: 'Team points' },
  medalsTitle: { ar: 'الأوسمة', en: 'Medals' },
  medalAt: { ar: 'عند {points} نقطة', en: 'At {points} points' },
  medalEarned: { ar: 'تم الحصول عليه', en: 'Earned' },
  savedHere: {
    ar: 'التقدّم محفوظ على هذا الجهاز فقط، ولا يُرسل إلى أي مكان. الأفضل استعمال موبايل واحد لكما.',
    en: 'Progress is saved on this device only and is not sent anywhere. It works best if you share one phone.',
  },
  notSaved: {
    ar: 'هذا المتصفح لا يسمح بالحفظ. كل شيء يعمل، لكن التقدّم سيضيع عند إغلاق الصفحة.',
    en: 'This browser does not allow saving. Everything works, but progress will be lost when the page is closed.',
  },

  // Couple test
  testTitle: { ar: 'اختبار اللياقة الزوجية', en: 'Marital fitness test' },
  testIntro: {
    ar: 'موبايل واحد وشخصان. يجيب كل واحد عن نفسه، ثم يخمّن إجابات الآخر. النتيجة تشخيص علمي لا أساس له.',
    en: 'One phone, two people. Each of you answers about yourself, then guesses the other\'s answers. The result is a scientific diagnosis with no basis whatsoever.',
  },
  testWhoFirst: { ar: 'من يبدأ؟', en: 'Who goes first?' },
  testLast: { ar: 'آخر نتيجة: {score} من {total}', en: 'Last result: {score} of {total}' },
  passTitle: { ar: 'الموبايل إلى {name}', en: 'Hand the phone to {name}' },
  passText: { ar: 'ممنوع النظر. المفتّش يراقب.', en: 'No looking. The inspector is watching.' },
  passReady_ahmed: { ar: 'أنا {name}، وأنا جاهز', en: 'I am {name}, and I am ready' },
  passReady_fatma: { ar: 'أنا {name}، وأنا جاهزة', en: 'I am {name}, and I am ready' },
  answerSelf_ahmed: { ar: 'يا {name}، أجب عن نفسك', en: '{name}, answer about yourself' },
  answerSelf_fatma: { ar: 'يا {name}، أجيبي عن نفسك', en: '{name}, answer about yourself' },
  answerGuess_ahmed: { ar: 'يا {name}، ماذا اختارت {other}؟', en: '{name}, what did {other} choose?' },
  answerGuess_fatma: { ar: 'يا {name}، ماذا اختار {other}؟', en: '{name}, what did {other} choose?' },
  questionNumber: { ar: '{number} من {total}', en: '{number} of {total}' },
  undoAnswer: { ar: 'تراجع عن الإجابة السابقة', en: 'Undo the last answer' },
  quitTest: { ar: 'إنهاء الاختبار', en: 'Leave the test' },
  resultTitle: { ar: 'التشخيص', en: 'Diagnosis' },
  resultScore: { ar: '{score} من {total} تخمينات صحيحة', en: '{score} of {total} correct guesses' },
  resultTopics: { ar: 'موضوعات للكلام الليلة', en: 'Something to talk about tonight' },
  resultRow_ahmed: { ar: 'اختار {subject}: {truth}. وتخمين {guesser}: {guess}.', en: '{subject} chose: {truth}. {guesser} guessed: {guess}.' },
  resultRow_fatma: { ar: 'اختارت {subject}: {truth}. وتخمين {guesser}: {guess}.', en: '{subject} chose: {truth}. {guesser} guessed: {guess}.' },
  resultPerfect: { ar: 'لا توجد إجابات خاطئة. الموضوع الليلة: من نظر إلى الشاشة؟', en: 'There were no wrong guesses. Tonight\'s topic: who looked at the screen?' },
  testAgain: { ar: 'اختبار جديد بأسئلة أخرى', en: 'New test with other questions' },

  // Emergency brake
  brakeTitle: { ar: 'فرامل الطوارئ', en: 'Emergency brake' },
  brakeIntro: { ar: 'اختر نوع الحالة. الاستعمال بلا سبب مسموح، وأحيانًا لطيف.', en: 'Choose the type of incident. Use without cause is allowed, and sometimes sweet.' },
  brakeOther: { ar: 'حالة أخرى', en: 'Another incident' },
  brakeSafety: { ar: 'السلامة أولًا', en: 'Safety first' },
  brakeSerious: {
    ar: 'هذه الفرامل للحالات الصغيرة. إذا كان الأمر جادًا، فتكلّما مع شخص تثقان به. وإذا شعر أحد بالخطر، فاتصلا بالرقم 112.',
    en: 'This brake is for small incidents. If something is serious, talk to someone you trust. If anyone feels in danger, call 112.',
  },
};
