/*
 * stops-early.js — manual, stops 1 to 5.
 *
 * What it holds: the text of the first five stops of the line. Each stop is one
 * chapter of the "marriage manual".
 * Fields of a stop:
 *   id       fixed name, used in the page address and in the saved progress. Never change it.
 *   station  name on the station sign
 *   title    what the chapter is about
 *   note     the comic introduction
 *   ahmed    three lines that Ahmed reads aloud in his app  (masculine Arabic)
 *   fatma    three lines that Fatma reads aloud in hers  (feminine Arabic)
 *   advice   the honest advice, without a joke
 *   quote    key of the quotation in quotes.js
 * Every text has two versions: ar (Arabic, main language) and en (English). A third
 * one, arFatma, is written only when the Arabic changes to speak to a woman.
 * Loaded by index.html before stops-late.js. No other dependencies.
 */
globalThis.NewlywedLine = globalThis.NewlywedLine || {};

NewlywedLine.stops = [
  {
    id: 'departure',
    quote: 'weddingPrayer',
    station: { ar: 'محطة الرمل', en: 'Raml Station' },
    title: { ar: 'يُقرأ قبل أول استخدام', en: 'Read before first use' },
    note: {
      ar: 'مبروك على شريك الحياة الجديد. هذا الطراز يأتي بلا كتيّب تعليمات، وبلا زر إعادة ضبط، وبلا نسخة سابقة يمكن الرجوع إليها. الأداء يتحسّن مع الاستخدام.',
      en: 'Congratulations on your new spouse. This model comes with no manual, no reset button and no earlier version to go back to. Performance improves with use.',
    },
    ahmed: [
      { ar: 'أصبحتَ سائق ترام، والرخصة هي عقد الزواج. نلفت نظرك إلى أن في هذا الترام مقصورتَي قيادة.', en: 'You are now a tram driver, and the marriage contract is your licence. Please note that this tram has two driving cabs.' },
      { ar: 'قل إلى أين أنت ذاهب قبل أن تذهب. هذا ليس تقرير حالة، بل ذوق يحمل المعلومات نفسها.', en: 'Say where you are going before you go. It is not a status report. It is good manners with the same content.' },
      { ar: '«زي ما تحبي» ليست قرارًا. إنها قرار أُعيد إلى المُرسِل.', en: '"Whatever you like" is not a decision. It is a decision returned to sender.' },
    ],
    fatma: [
      { ar: 'أنتِ أيضًا استلمتِ زوجًا بلا كتيّب. احتفظي بالفاتورة لأسباب عاطفية فقط.', en: 'You have also received a husband without a manual. Keep the receipt for sentimental reasons only.' },
      { ar: 'اسأليه عن يومه، واضبطي المؤقّت. سيجيب عن السؤال، ثم عن تاريخ السؤال.', en: 'Ask him about his day, and set a timer. He will answer the question, and then the history of the question.' },
      { ar: 'إذا قال «أنا تمام»، فهذه لمبة بيان وليست تشخيصًا. اسأليه مرة ثانية.', en: 'If he says "I\'m fine", that is an indicator light, not a diagnosis. Ask once more.' },
    ],
    advice: {
      arFatma: 'ستقضيان الشهور الأولى في التعرّف إلى بعضكما. أن تجهلي شيئًا عن الآخر الآن ليس تقصيرًا، بل هو جدول الرحلة الطبيعي.',
      ar: 'ستقضيان الشهور الأولى في التعرّف إلى بعضكما. أن تجهل شيئًا عن الآخر الآن ليس تقصيرًا، بل هو جدول الرحلة الطبيعي.',
      en: 'You will spend the first months getting to know each other. Not knowing something yet is not a failing. It is simply where the journey starts.',
    },
  },
  {
    id: 'quirks',
    quote: 'anotherTrait',
    station: { ar: 'شارع الطباع', en: 'Quirks Street' },
    title: { ar: 'خصائص، وليست أعطالًا', en: 'Features, not faults' },
    note: {
      ar: 'بعد أسابيع تحت سقف واحد، يكتشف كل راكب أن الآخر يفعل أشياء صغيرة بالطريقة الخطأ. لم يتوصّل أحد إلى تحديد الطريقة الصحيحة، لكن كل طرف يؤكد أنه كان يعرفها دائمًا.',
      en: 'After a few weeks under one roof, each passenger discovers that the other does small things the wrong way. Nobody has been able to establish the right way, although each side reports having always known it.',
    },
    ahmed: [
      { ar: 'طريقتها في طيّ الفوط ليست خطأ. إنها معيار منافس.', en: 'The way she folds towels is not a mistake. It is a competing standard.' },
      { ar: 'يحق لك اقتراح تحسينات على البيت: اقتراح واحد في المرة، وليس وهي ممسكة بالشيء المطلوب تحسينه.', en: 'You may propose improvements to the house. One at a time, and not while she is holding the thing to be improved.' },
      { ar: 'لديك طباع أنت أيضًا. القائمة الكاملة متاحة عند الطلب، ومن كرمها أنها لم تنشرها.', en: 'You have quirks too. The full list is available on request, and it is kind of her not to have published it.' },
    ],
    fatma: [
      { ar: 'الكابل الذي يحتفظ به «يمكن نحتاجه» سنحتاجه مرة واحدة بعد أحد عشر عامًا، وسيذكّرك بها أحد عشر عامًا أخرى.', en: 'The cable he keeps "in case we need it" will be needed once, in eleven years. He will mention it for the following eleven.' },
      { ar: 'إذا أعاد ترتيب غسالة الأطباق بعدك، فدعيه. كل إنسان يحتاج إلى شيء واحد في البيت يطيعه.', en: 'If he rearranges the dishwasher after you, let him. Everyone needs one thing in the house that obeys.' },
      { ar: 'طباعكِ أنتِ لطيفة كلها. هذا هو الموقف الرسمي، وقد نُصح بالتمسّك به.', en: 'Your own quirks are all charming. That is the official position, and he has been advised to hold it.' },
    ],
    advice: {
      arFatma: 'قبل أن تذكري ما يضايقك، قولي بصوت مسموع شيئًا يعجبك في الآخر. ليس مجاملة، بل حتى لا ينسى أحدكما الصورة كاملة.',
      ar: 'قبل أن تذكر ما يضايقك، قل بصوت مسموع شيئًا يعجبك في الآخر. ليس مجاملة، بل حتى لا ينسى أحدكما الصورة كاملة.',
      en: 'Before you mention what annoys you, say out loud something you admire. Not as flattery, but so that neither of you loses sight of the whole person.',
    },
  },
  {
    id: 'kitchen',
    quote: 'servingFamily',
    station: { ar: 'المطبخ المركزي', en: 'Kitchen Central' },
    title: { ar: 'لا أحد يولد طبّاخًا', en: 'Nobody is born a cook' },
    note: {
      ar: 'يدخل شخصان إلى مطبخ. لم يولد أيّ منهما وهو يعرف الطبخ، وإن كانت إحدى الأمّهات تلمّح إلى غير ذلك. نذكّر بأن جهاز إنذار الدخان ليس مؤقّتًا، رغم دقّته الشديدة في المواعيد.',
      en: 'Two people enter a kitchen. Neither was born knowing how to cook, although a mother may imply otherwise. Please remember that the smoke alarm is not a timer, however punctual it may be.',
    },
    ahmed: [
      { ar: 'تعلّم ثلاث أكلات. الأولى وجبة، والثانية تنويع، والثالثة سُمعة.', en: 'Learn three dishes. One is a meal, two is variety, three is a reputation.' },
      { ar: '«أمي بتعملها بطريقة تانية» جملة صحيحة. لكن ليست كل جملة صحيحة جاهزة للنشر.', en: '"My mother makes it differently" is a true statement. Not every true statement is ready for release.' },
      { ar: 'من لم يطبخ يغسل الأطباق. ومن طبخ لا يفتّش على الغسيل.', en: 'Whoever did not cook washes up. Whoever cooked does not inspect the washing-up.' },
    ],
    fatma: [
      { ar: 'ثلاث أكلات لكِ أيضًا. ليست منافسة، لكن احتفظي بالنتيجة في مكان آمن.', en: 'Three dishes for you as well. It is not a competition, but keep the score somewhere safe.' },
      { ar: 'الوصفة التي تقول «يُترك حتى ينضج» كتبها شخص كان يعرف مسبقًا. الذنب ليس ذنبك.', en: 'A recipe that says "cook until done" was written by someone who already knew. It is not your fault.' },
      { ar: 'طلب الأكل من الخارج وصفة بمكوّن واحد ونسبة نجاح ممتازة. تُستعمل باعتدال.', en: 'Ordering in is a recipe with one ingredient and an excellent success rate. Use in moderation.' },
    ],
    advice: {
      ar: 'اطبخا معًا مرة في الأسبوع، حتى لو كانت النتيجة سيئة. العشاء يُنسى، أما الكارثة فتُحكى سنين.',
      en: 'Cook together once a week, even badly. The dinner will be forgotten. The disaster will be retold for years.',
    },
  },
  {
    id: 'phone',
    quote: 'doNotSpy',
    station: { ar: 'تقاطع الموبايل', en: 'Phone Junction' },
    title: { ar: 'الساكن الثالث', en: 'The third resident' },
    note: {
      ar: 'في أغلب البيوت اليوم ثلاثة سكان: الزوج والزوجة والموبايل. واحد منهم فقط هو آخر من يُنظر إليه قبل النوم. ننصح المتزوجين بالمنافسة على هذا المنصب.',
      en: 'Most homes now have three residents: the husband, the wife and the phone. Only one of them is the last to be looked at before sleep. Married people are advised to compete for the position.',
    },
    ahmed: [
      { ar: 'الرد على إيميلات الشغل وقت العشاء هو أيضًا «سكرول»، لكنه يرتدي كرافتة.', en: 'Answering work email at dinner is also scrolling. It is merely wearing a tie.' },
      { ar: 'إذا أرَتْكَ فيديو فشاهده حتى النهاية. مدته أربعون ثانية، واجتماع اليوم كان يمكن أن يكون أقصر منه.', en: 'If she shows you a video, watch it to the end. It lasts forty seconds. Today\'s meeting could have been shorter.' },
      { ar: '«دقيقة واحدة بس» وحدة زمنية لا تعترف بها أي هيئة مواصفات.', en: '"Just one minute" is a unit of time not recognised by any standards body.' },
    ],
    fatma: [
      { ar: 'إرسال فيديو إليه وهو على الكنبة نفسها شكل مشروع من أشكال الحوار. رفع العينين بعدها هو المستوى المتقدّم.', en: 'Sending him a video from the same sofa is a legitimate form of conversation. Looking up afterwards is the advanced level.' },
      { ar: 'الخوارزمية تعرف ما يعجبك، أما زوجك فما زال في مرحلة التدريب. زوّديه بالبيانات.', en: 'The algorithm knows what you like. Your husband is still in training. Give him data.' },
      { ar: 'إذا كان الموبايلان بعيدين والمكان هادئًا، فهذا ليس انقطاعًا في الخدمة. هذه هي الخدمة.', en: 'When both phones are away and the room is quiet, that is not an outage. That is the service.' },
    ],
    advice: {
      ar: 'اختارا وجبة واحدة كل يوم ينام فيها الموبايلان في غرفة أخرى. ورسائل كل واحد تخصّه وحده: الثقة لا تحتاج إلى كلمة سر.',
      en: 'Choose one meal a day when both phones sleep in another room. And each person\'s messages are their own: trust needs no password.',
    },
  },
  {
    id: 'budget',
    quote: 'balancedSpending',
    station: { ar: 'ميدان الميزانية', en: 'Budget Square' },
    title: { ar: 'الراكب الذي ينزل مبكرًا', en: 'The passenger who gets off early' },
    note: {
      ar: 'الفلوس هي الراكب الوحيد الذي ينزل دائمًا قبل محطته. سيلاحظ الزوجان ذلك حوالي يوم عشرين في الشهر، وستكون لدى كل منهما نظرية، وستحتوي النظريتان على كلمة «إنت».',
      en: 'Money is the only passenger that always gets off before its stop. The couple will notice around the twentieth of the month. Each will have a theory, and both theories will contain the word "you".',
    },
    ahmed: [
      { ar: '«كان عليه عرض» ليست حجّة. وهذا يشمل العِدد والكابلات وكل ما له داتا شيت.', en: '"It was on offer" is not an argument. This includes tools, cables and anything with a datasheet.' },
      { ar: 'سؤال «بكام ده؟» بالحواجب فقط يُعتبر سؤالًا كاملًا.', en: 'Asking "how much was that?" using only your eyebrows still counts as asking.' },
      { ar: 'اتفقا على مبلغ يصرفه كل واحد بلا شرح. ثم يأتي الجزء الصعب: ألّا تطلب الشرح.', en: 'Agree on an amount each of you can spend without explanation. Then comes the hard part: do not ask for the explanation.' },
    ],
    fatma: [
      { ar: 'أنتِ نصف اللجنة المالية، بحق تصويت كامل. والحضور إجباري.', en: 'You are half of the finance committee, with full voting rights. Attendance is compulsory.' },
      { ar: 'بعد الأسبوع الأول توقّفي عن تحويل اليورو إلى جنيه. المعلومة صحيحة، لكنها تفسد طعم القهوة.', en: 'After the first week, stop converting euros into pounds. The information is correct, but it ruins the coffee.' },
      { ar: 'هدية صغيرة بلا مناسبة هي أفضل صفقة في السوق. جرّبيها معه. سيقول «ليه التعب ده؟» وسيحتفظ بها في مكان ظاهر.', en: 'A small gift for no occasion is the best deal on the market. Try it on him. He will say "you shouldn\'t have" and keep it where everyone can see it.' },
    ],
    advice: {
      ar: 'ربع ساعة أول كل شهر، مع الشاي: ماذا دخل، وماذا سيخرج، ولماذا ندّخر. الفلوس التي نتكلم عنها بهدوء مرة في الشهر لا نتخانق عليها بقية الأيام.',
      en: 'Fifteen minutes on the first of every month, with tea: what came in, what will go out, what you are saving for. Money discussed calmly once a month is not argued about on the other days.',
    },
  },
];
