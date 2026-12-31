/*
 * ui-text.js — every word of the interface (buttons, headings, notices).
 *
 * Each text has two versions: ar and en. Words in braces, like {name}, are
 * replaced by the app (see fillText in logic.js).
 * arFatma is a third version, only for the texts whose Arabic changes to speak to
 * a woman; helpers.pick uses it in her app. Texts ending in _ahmed / _fatma are
 * different in each app in both languages.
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
    ar: 'في قائمة المتصفح (⋮)، اختر «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق».',
    arFatma: 'في قائمة المتصفح (⋮)، اختاري «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق».',
    en: 'In the browser menu (⋮), choose "Add to Home screen" or "Install app".',
  },
  installStepsApple: {
    ar: 'في Safari، اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية». الأفضل فعل ذلك قبل البدء، لأن التقدّم هناك يبدأ من الصفر.',
    arFatma: 'في Safari، اضغطي زر المشاركة ثم «إضافة إلى الشاشة الرئيسية». الأفضل فعل ذلك قبل البدء، لأن التقدّم هناك يبدأ من الصفر.',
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
  brakeTeaser: { ar: 'حدث شيء؟ اسحب الفرامل', arFatma: 'حدث شيء؟ اسحبي الفرامل', en: 'Something happened? Pull the brake' },
  gift: { ar: 'ألف مبروك. هدية لكما، مع كل المحبة.', en: 'Congratulations. A gift for you both, with affection.' },

  // A stop of the manual
  stopNumber: { ar: 'المحطة {number} من {total}', en: 'Stop {number} of {total}' },
  ticketFor: { ar: 'تذكرة {name}', en: "{name}'s ticket" },
  readAloud_ahmed: {
    ar: 'تُقرأ بصوت عالٍ أمام {other}، وبوجه جاد.',
    en: 'To be read aloud to {other}, with a straight face.',
  },
  readAloud_fatma: {
    ar: 'يقرأ {other} تذكرته أولًا، ثم يأتي دورك: بصوت عالٍ، وبوجه جاد.',
    en: '{other} reads his ticket first. Then it is your turn: aloud, and with a straight face.',
  },
  afterReading_ahmed: {
    ar: 'والآن دور {other}. تذكرتها على موبايلها، وحق الرد مكفول.',
    en: 'Now it is {other}\'s turn. Her ticket is on her phone, and the right of reply is guaranteed.',
  },
  afterReading_fatma: {
    ar: 'انتهت القراءة. الاعتراضات تُقدَّم كتابةً، ومعها شاي.',
    en: 'End of the reading. Objections are to be submitted in writing, with tea.',
  },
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
    ar: 'هذه الصفحة لا تُقرأ بصوت عالٍ. لدى {other} مهمة سرّية أخرى على موبايلها، والسؤال عنها ممنوع. المهمة المشتركة واحدة على الموبايلين. تتغيّر المهام كل يوم.',
    arFatma: 'هذه الصفحة لا تُقرأ بصوت عالٍ. لدى {other} مهمة سرّية أخرى على موبايله، والسؤال عنها ممنوع. المهمة المشتركة واحدة على الموبايلين. تتغيّر المهام كل يوم.',
    en: 'This page is not to be read aloud. {other} has a different secret mission on the other phone, and asking about it is forbidden. The mission for two is the same on both phones. The missions change every day.',
  },
  missionSecret: { ar: 'مهمة سرّية', en: 'Secret mission' },
  missionTogether: { ar: 'معًا', en: 'Together' },
  missionDo: { ar: 'تمّت', en: 'Done' },
  missionUndo: { ar: 'تمّت، تراجع؟', en: 'Done. Undo?' },
  pointsWorth: { ar: '{points} نقطة', en: '{points} points' },
  yourPoints: { ar: 'نقاطك', en: 'Your points' },
  medalsTitle: { ar: 'الأوسمة', en: 'Medals' },
  medalAt: { ar: 'عند {points} نقطة', en: 'At {points} points' },
  medalEarned: { ar: 'تم الحصول عليه', en: 'Earned' },
  savedHere: {
    ar: 'التقدّم محفوظ على هذا الموبايل فقط، ولا يُرسل إلى أي مكان. لكل واحد نقاطه، والمقارنة مسموحة. وإذا تحوّلت إلى خناقة، فالفرامل في آخر القائمة.',
    en: 'Progress is saved on this phone only and is not sent anywhere. Each of you has your own points, and comparing them is allowed. If it turns into an argument, the brake is at the end of the menu.',
  },
  notSaved: {
    ar: 'هذا المتصفح لا يسمح بالحفظ. كل شيء يعمل، لكن التقدّم سيضيع عند إغلاق الصفحة.',
    en: 'This browser does not allow saving. Everything works, but progress will be lost when the page is closed.',
  },

  // Couple test
  testTitle: { ar: 'اختبار اللياقة الزوجية', en: 'Marital fitness test' },
  testIntro: {
    ar: 'هنا أسئلة عنك أنت. اقرأ السؤال والاختيارات بصوت عالٍ، واختر إجابتك سرًّا، ثم سجّل ما تخمّنه {other}. النتيجة تشخيص علمي لا أساس له.',
    arFatma: 'هنا أسئلة عنكِ أنتِ. اقرئي السؤال والاختيارات بصوت عالٍ، واختاري إجابتك سرًّا، ثم سجّلي ما يخمّنه {other}. النتيجة تشخيص علمي لا أساس له.',
    en: 'These questions are about you. Read the question and the options aloud, choose your answer in secret, then record what {other} guesses. The result is a scientific diagnosis with no basis whatsoever.',
  },
  testOtherPhone: {
    ar: 'أسئلة {other} على موبايلها. ابدآ بأيّ الموبايلين، ثم بدّلا الأدوار.',
    arFatma: 'أسئلة {other} على موبايله. ابدآ بأيّ الموبايلين، ثم بدّلا الأدوار.',
    en: 'The questions about {other} are on the other phone. Start with either phone, then swap roles.',
  },
  testStart: { ar: 'ابدأ الأسئلة', arFatma: 'ابدئي الأسئلة', en: 'Start the questions' },
  testLast: { ar: 'آخر نتيجة: {score} من {total}', en: 'Last result: {score} of {total}' },
  promptAnswer: {
    ar: 'اقرأ بصوت عالٍ، ثم اختر إجابتك من دون أن ترى {other} الشاشة',
    arFatma: 'اقرئي بصوت عالٍ، ثم اختاري إجابتك من دون أن يرى {other} الشاشة',
    en: 'Read aloud, then choose your answer without letting {other} see the screen',
  },
  promptGuess: { ar: 'ماذا تخمّن {other}؟ سجّل إجابتها', arFatma: 'ماذا يخمّن {other}؟ سجّلي إجابته', en: 'What does {other} guess? Record it here' },
  questionNumber: { ar: '{number} من {total}', en: '{number} of {total}' },
  undoAnswer: { ar: 'تراجع عن الإجابة السابقة', en: 'Undo the last answer' },
  quitTest: { ar: 'إنهاء الاختبار', en: 'Leave the test' },
  revealCorrect: { ar: 'تخمين صحيح', en: 'Correct guess' },
  revealWrong: { ar: 'موضوع للكلام الليلة', en: 'Something to talk about tonight' },
  revealAnswer: { ar: 'إجابتك: {truth}', en: 'Your answer: {truth}' },
  revealGuess: { ar: 'تخمين {other}: {guess}', en: '{other} guessed: {guess}' },
  nextQuestion: { ar: 'السؤال التالي', en: 'Next question' },
  seeDiagnosis: { ar: 'إلى التشخيص', en: 'See the diagnosis' },
  resultTitle: { ar: 'التشخيص، ويُقرأ بصوت عالٍ', en: 'Diagnosis, to be read aloud' },
  resultScore: { ar: '{score} من {total} تخمينات صحيحة', en: '{score} of {total} correct guesses' },
  resultTopics: { ar: 'موضوعات للكلام الليلة', en: 'Something to talk about tonight' },
  resultPerfect: { ar: 'لا توجد تخمينات خاطئة. الموضوع الليلة: من نظر إلى الشاشة؟', en: 'There were no wrong guesses. Tonight\'s topic: who looked at the screen?' },
  resultSwap: {
    ar: 'والآن بدّلا الأدوار: {other} تقرأ من موبايلها، وأنت تخمّن.',
    arFatma: 'والآن بدّلا الأدوار: {other} يقرأ من موبايله، وأنتِ تخمّنين.',
    en: 'Now swap roles: {other} reads from the other phone, and you guess.',
  },
  testAgain: { ar: 'اختبار جديد بأسئلة أخرى', en: 'New test with other questions' },

  // Emergency brake
  brakeTitle: { ar: 'فرامل الطوارئ', en: 'Emergency brake' },
  brakeIntro: { ar: 'اختر نوع الحالة. الاستعمال بلا سبب مسموح، وأحيانًا لطيف.', arFatma: 'اختاري نوع الحالة. الاستعمال بلا سبب مسموح، وأحيانًا لطيف.', en: 'Choose the type of incident. Use without cause is allowed, and sometimes sweet.' },
  brakeOther: { ar: 'حالة أخرى', en: 'Another incident' },
  brakeSafety: { ar: 'السلامة أولًا', en: 'Safety first' },
  brakeSerious: {
    ar: 'هذه الفرامل للحالات الصغيرة. إذا كان الأمر جادًا، فتكلّما مع شخص تثقان به. وإذا شعر أحد بالخطر، فاتصلا بالرقم 112.',
    en: 'This brake is for small incidents. If something is serious, talk to someone you trust. If anyone feels in danger, call 112.',
  },
};
