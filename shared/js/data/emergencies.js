/*
 * emergencies.js — the emergency brake: small domestic crises and what to do.
 *
 * Each case has a name and four steps. "safety" is an optional real safety
 * warning, shown first and without jokes.
 * arFatma is the Arabic version that speaks to a woman, only where it changes.
 * No dependencies.
 */
globalThis.NewlywedLine = globalThis.NewlywedLine || {};

NewlywedLine.emergencies = [
  { id: 'forgot', name: { ar: 'نسيتُ شيئًا مهمًا', en: 'I forgot something important' }, steps: [
    { ar: 'توقّف عن البحث عن المسؤول. قائمة المرشحين فيها اسم واحد.', arFatma: 'توقّفي عن البحث عن المسؤول. قائمة المرشحين فيها اسم واحد.', en: 'Stop looking for who is responsible. The list of candidates has one name on it.' },
    { ar: 'الاعتراف الآن أرخص من الاعتراف بعد الاكتشاف. والسعر يرتفع كل ساعة.', en: 'Confessing now is cheaper than confessing after discovery. The price goes up every hour.' },
    { ar: 'بدلًا من «كنت مشغول»: «نسيت، وأنا آسف». أقصر، وصحيحة.', arFatma: 'بدلًا من «كنت مشغولة»: «نسيت، وأنا آسفة». أقصر، وصحيحة.', en: 'Instead of "I was busy", say "I forgot, and I\'m sorry". It is shorter, and it is true.' },
    { ar: 'سجّل الموعد القادم الآن بمنبّهين. الثاني مخصّص لتجاهل الأول.', arFatma: 'سجّلي الموعد القادم الآن بمنبّهين. الثاني مخصّص لتجاهل الأول.', en: 'Put the next date in the calendar now, with two alarms. The second is for ignoring the first.' } ] },
  { id: 'silly', name: { ar: 'خناقة على حاجة تافهة', en: 'We are arguing about something silly' }, steps: [
    { ar: 'حدّدا الموضوع الرسمي (الفوطة). ثم حدّدا الموضوع الحقيقي (ليس الفوطة).', en: 'Identify the official subject (the towel). Then identify the real subject (not the towel).' },
    { ar: 'تأكّدا أن الطرفين أكلا وناما. قدر كبير من الخلافات يُحلّ بالعيش والجبنة.', en: 'Check that both parties have eaten and slept. A good many disagreements are solved with bread and cheese.' },
    { ar: 'يقول كل واحد ما سمعه من الآخر، قبل أن يقول رأيه.', en: 'Each of you says what you heard the other say, before saying what you think.' },
    { ar: 'من يضحك أولًا يفوز. هذه هي الطريقة الوحيدة المعتمدة للفوز.', en: 'Whoever laughs first wins. It is the only approved way of winning.' } ] },
  { id: 'burnt', name: { ar: 'العشاء احترق', en: 'Dinner is burnt' },
    safety: { arFatma: 'إذا اشتعل الزيت: أطفئي النار تحت الحلّة وغطّيها، ولا تستعملي الماء أبدًا. إذا لم تنطفئ، فاخرجا واتصلا بالرقم 112.', ar: 'إذا اشتعل الزيت: أطفئ النار تحت الحلّة وغطِّها، ولا تستعمل الماء أبدًا. إذا لم تنطفئ، فاخرجا واتصلا بالرقم 112.', en: 'If oil is on fire: turn off the heat and cover the pan, and never use water. If it does not go out, leave and call 112.' }, steps: [
    { ar: 'أطفئ النار وافتح الشباك. التصوير لاحقًا.', arFatma: 'أطفئي النار وافتحي الشباك. التصوير لاحقًا.', en: 'Turn off the heat and open the window. Photographs come later.' },
    { ar: 'ممنوع قول «محروقة شوية بس». الطبخة تتحمّل، لكن الطبّاخ لا.', en: 'Do not say "it\'s only slightly burnt". The dish can take it. The cook cannot.' },
    { ar: 'صنّفا الحالة: تُكشط، أو تُخفى بالصلصة، أو تدخل التاريخ.', en: 'Classify the damage: can be scraped, can be hidden under sauce, or belongs to history.' },
    { ar: 'اطلبا أكلًا، واحتفظا بصورة. بعد عشر سنين سيكون هذا هو العشاء الجميل.', en: 'Order something, and keep a photo. In ten years this will be the good dinner.' } ] },
  { id: 'calm-down', name: { ar: 'قلتُ «اهدي»', arFatma: 'قلتُ «اهدا»', en: 'I said "calm down"' }, steps: [
    { ar: 'لا تشرح قصدك. الشرح يحتوي على «اهدي» ثانية.', arFatma: 'لا تشرحي قصدك. الشرح يحتوي على «اهدا» ثانية.', en: 'Do not explain what you meant. The explanation contains a second "calm down".' },
    { ar: 'اخفض صوتك أنت، واجلس.', arFatma: 'اخفضي صوتكِ أنتِ، واجلسي.', en: 'Lower your own voice, and sit down.' },
    { ar: 'قل: «قلتها غلط. احكي لي من الأول، أنا سامع». ثم نفّذ الجزء الأخير.', arFatma: 'قولي: «قلتها غلط. احكي لي من الأول، أنا سامعة». ثم نفّذي الجزء الأخير.', en: 'Say: "That came out wrong. Tell me again, I\'m listening." Then carry out the last part.' },
    { ar: 'اعمل شايًا. لن يحلّ شيئًا، لكنه يعطي الجميع شيئًا يمسكونه.', arFatma: 'اعملي شايًا. لن يحلّ شيئًا، لكنه يعطي الجميع شيئًا يمسكونه.', en: 'Make tea. It solves nothing, but it gives everyone something to hold.' } ] },
  { id: 'visitors', name: { ar: 'ضيوف بعد ربع ساعة', en: 'Visitors in fifteen minutes' }, steps: [
    { ar: 'واحد للصالة وواحد للحمّام. بلا نقاش، فالنقاش مدته أربع عشرة دقيقة.', en: 'One takes the living room, one takes the bathroom. No discussion: the discussion lasts fourteen minutes.' },
    { ar: 'كل ما ليس له مكان يدخل غرفة النوم. اقفلا الباب. لا توجد غرفة نوم.', en: 'Everything without a place goes into the bedroom. Close the door. There is no bedroom.' },
    { ar: 'ضعا الشاي على النار. صوت الغلّاية يعطي انطباعًا بأن كل شيء كان مخططًا.', en: 'Put the kettle on. The sound of a kettle suggests that all of this was planned.' },
    { ar: 'افتحا الباب مبتسمين. ممنوع الاعتذار عن الفوضى، حتى لا يبحثوا عنها.', en: 'Open the door smiling. Do not apologise for the mess, or they will look for it.' } ] },
  { id: 'homesick', name: { ar: 'أحدنا اشتاق إلى البيت', en: 'One of us is homesick' }, steps: [
    { ar: 'لا تحاول إصلاح الأمر، فهو ليس عطلًا. إنه حب بتعريفة دولية.', arFatma: 'لا تحاولي إصلاح الأمر، فهو ليس عطلًا. إنه حب بتعريفة دولية.', en: 'Do not try to fix it. It is not a fault. It is love at the international rate.' },
    { ar: 'اطلب حكاية من هناك، واسمعها كاملة، بما فيها الجيران.', arFatma: 'اطلبي حكاية من هناك، واسمعيها كاملة، بما فيها الجيران.', en: 'Ask for a story from back there, and listen to all of it, including the neighbours.' },
    { ar: 'اتصلا بأحد من هناك معًا، واطبخا شيئًا رائحته من هناك.', en: 'Call someone there together, and cook something that smells of there.' },
    { ar: 'اخرجا لرؤية الدانوب. ليس البحر، لكنه يبذل ما في وسعه.', en: 'Go and look at the Danube. It is not the sea, but it is doing its best.' } ] },
  { id: 'purchase', name: { ar: 'اشتريتُ شيئًا ولم أقل بعد', en: 'I bought something and have not said so yet' }, steps: [
    { ar: 'الإعلان اليوم. كل يوم سكوت يُضاف إلى السعر.', en: 'Announce it today. Every day of silence is added to the price.' },
    { ar: 'البداية بالرقم، وليس بنسبة الخصم.', en: 'Begin with the figure, not with the discount.' },
    { ar: 'مراجعة مهلة الاسترجاع قبل إلقاء الكلمة.', en: 'Check the return period before giving the speech.' },
    { ar: 'في المرة القادمة: اتفاق مسبق على المبلغ الذي يصبح بعده القرار قرار اثنين.', en: 'Next time: agree in advance on the amount above which the decision belongs to both of you.' } ] },
];
