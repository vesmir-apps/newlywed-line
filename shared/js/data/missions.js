/*
 * missions.js — the daily missions and the medals.
 *
 * Three lists: one for Ahmed, one for Fatma and one for both. Each day the app
 * takes one mission from each list (see pickDailyMissions in logic.js).
 * New missions can be added at the end of a list. Never change an existing id,
 * because the saved progress uses it.
 * No dependencies.
 */
globalThis.NewlywedLine = globalThis.NewlywedLine || {};

NewlywedLine.missions = {
  ahmed: [
    { id: 'a-tea', ar: 'اعمل لها شايًا من دون أن تطلب. ولا تذكر ذلك. عدم ذكره هو الجزء الصعب.', en: 'Make her tea without being asked. Do not mention it. Not mentioning it is the hard part.' },
    { id: 'a-day', ar: 'اسألها كيف كان يومها. مطلوب سؤال متابعة واحد على الأقل. «تمام» ليست سؤال متابعة.', en: 'Ask how her day was. At least one follow-up question is required. "OK" is not a follow-up question.' },
    { id: 'a-compliment', ar: 'قل لها مجاملة محددة. «شكلك كويس» تقرير فحص بصري.', en: 'Pay her a specific compliment. "You look fine" is a visual inspection report.' },
    { id: 'a-laptop', ar: 'اقفل اللابتوب في الموعد المتفق عليه. إعادة فتحه «ثانية واحدة» تُلغي المهمة.', en: 'Close the laptop at the agreed time. Reopening it "for one second" cancels the mission.' },
    { id: 'a-chore', ar: 'أنجز شيئًا في البيت لم يكلّفك به أحد. لا ترفع تقريرًا.', en: 'Do a job around the house that nobody assigned to you. Do not submit a report.' },
    { id: 'a-dish', ar: 'تعلّم أكلة جديدة حتى مستوى «تؤكل».', en: 'Learn a new dish, up to the level of "edible".' },
    { id: 'a-watch', ar: 'شاهد معها شيئًا تختاره هي، ولا تسأل «مين ده؟» أكثر من مرتين.', en: 'Watch something she chooses, without asking "who is that?" more than twice.' },
    { id: 'a-message', ar: 'أرسل لها رسالة وقت الظهر لا تحتوي على أي بند لوجستي.', en: 'Send her a message at midday that contains no logistics whatsoever.' },
    { id: 'a-story', ar: 'دعها تكمل الحكاية للنهاية، حتى لو وجدتَ الحل في الدقيقة الأولى.', en: 'Let her finish the story, even if you identified the solution in the first minute.' },
    { id: 'a-parents', ar: 'اتصل بأهلها لتقول «ازيّكم» فقط. بلا جدول أعمال، وبلا محضر اجتماع.', en: 'Call her parents just to say hello. No agenda, no minutes of the meeting.' },
  ],
  fatma: [
    { id: 'f-work', ar: 'اطلبي منه أن يشرح لكِ شيئًا من شغله. أوقفيه بلطف عند الدقيقة العاشرة.', en: 'Ask him to explain something from his work. Stop him kindly at minute ten.' },
    { id: 'f-note', ar: 'اتركي له ورقة صغيرة لطيفة حيث سيجدها. ليس على الشيء الذي نسي أن يفعله.', en: 'Leave him a kind little note where he will find it. Not on the thing he forgot to do.' },
    { id: 'f-thanks', ar: 'اشكريه على شيء عادي جدًا، لدرجة أن يسأل: «أنا عملت إيه؟»', en: 'Thank him for something so ordinary that he asks what he did.' },
    { id: 'f-place', ar: 'اختاري مكانًا في المدينة لم يزره أيّ منكما، وأعلنيه كأنه اعتُمد رسميًا.', en: 'Choose a place in the city that neither of you has visited, and announce it as if it were already approved.' },
    { id: 'f-video', ar: 'أرسلي له فيديو واحدًا اليوم. واحدًا فقط. فأحسني الاختيار.', en: 'Send him one video today. Only one. Choose well.' },
    { id: 'f-childhood', ar: 'احكي له موقفًا من طفولتك قبل أن يحكيه له أهلك بروايتهم.', en: 'Tell him a story from your childhood before your family tells him their version.' },
    { id: 'f-opinion', ar: 'خذي رأيه في شيء، ثم استعملي منه ثلاثين في المئة على الأقل.', en: 'Ask for his opinion on something, then use at least thirty percent of it.' },
    { id: 'f-slovak', ar: 'تعلّمي جملة سلوفاكية وقوليها لشخص حقيقي. ثم احكي له ما حدث، بما في ذلك الجزء الذي فهمتِه.', en: 'Learn a sentence in Slovak and say it to a real person. Then tell him how it went, including the part you understood.' },
    { id: 'f-recipe', ar: 'اتصلي بوالدته واطلبي منها وصفة. دوّني كل شيء، وخصوصًا «حاجة بسيطة كده».', en: 'Call his mother and ask for a recipe. Write everything down, especially "just a little bit".' },
    { id: 'f-bag', ar: 'خبّئي شيئًا صغيرًا ولطيفًا في شنطة شغله. يُستبعد كل ما يصدر صوتًا في الاجتماعات.', en: 'Hide something small and kind in his work bag. Nothing that makes a noise in meetings.' },
  ],
  both: [
    { id: 'b-phones', ar: 'عشاء والموبايلان في غرفة أخرى. لا تقلقا عليهما، سيؤنس أحدهما الآخر.', en: 'Dinner with both phones in another room. Do not worry about them. They will have each other.' },
    { id: 'b-walk', ar: 'امشيا عشرين دقيقة بلا وجهة. تطبيق الخرائط يبقى في الجيب.', en: 'Walk for twenty minutes with no destination. The map app stays in the pocket.' },
    { id: 'b-cook', ar: 'اطبخا شيئًا جديدًا. الحد الأدنى للنجاح: أن تتعرّفا إليه بعد الانتهاء.', en: 'Cook something new. Minimum requirement: being able to identify it afterwards.' },
    { id: 'b-praise', ar: 'يذكر كل واحد شيئًا أحسن الآخر فعله هذا الأسبوع. كلمة «بس» تُصادَر على الباب.', en: 'Each names one thing the other did well this week. The word "but" is confiscated at the door.' },
    { id: 'b-trip', ar: 'خطّطا ليوم يكاد لا يكلّف شيئًا: خبز وجبن وتذكرة ترام.', en: 'Plan a day out that costs almost nothing: bread, cheese and a tram ticket.' },
    { id: 'b-guests', ar: 'اكتبا قائمة ضيوف أول عزومة في بيتكما. يُفضّل أن يقلّ العدد عن عدد الكراسي.', en: 'Write the guest list for the first dinner in your home. Ideally shorter than the list of chairs.' },
    { id: 'b-tradition', ar: 'اختارا عادة واحدة من الإسكندرية تحتفظان بها، واخترعا عادة لا يملكها أحد غيركما.', en: 'Choose one custom from Alexandria to keep, and invent one that belongs to nobody but you.' },
    { id: 'b-tidy', ar: 'رتّبا البيت معًا ربع ساعة بالمؤقّت. عند الرنين توقّفا، أيًّا كان ما في أيديكما.', en: 'Tidy up together for fifteen minutes with a timer. When it rings, stop, whatever you are holding.' },
    { id: 'b-photos', ar: 'افتحا صور الفرح واختارا الأطرف، وليس الأجمل.', en: 'Open the wedding photos and choose the funniest one, not the most beautiful.' },
    { id: 'b-money', ar: 'عشر دقائق للكلام عن الميزانية، مع الشاي. الشاي إجباري.', en: 'Ten minutes to talk about the budget, with tea. The tea is compulsory.' },
  ],
};

// Medals of each phone, from the lowest score to the highest.
NewlywedLine.medals = [
  { points: 40, name: { ar: 'تذكرة سارية', en: 'Valid ticket' }, text: { ar: 'أثبتما أنكما ركبتما عن قصد.', en: 'You have shown that you boarded on purpose.' } },
  { points: 120, name: { ar: 'مقعد بجوار الشباك', en: 'Window seat' }, text: { ar: 'بالتناوب. الاتفاق مكتوب.', en: 'By turns. The agreement is in writing.' } },
  { points: 280, name: { ar: 'اشتراك شهري', en: 'Monthly pass' }, text: { ar: 'لم يعد أحد يسأل إن كنتما معًا.', en: 'Nobody asks any more whether you are together.' } },
  { points: 600, name: { ar: 'كمساري فخري', en: 'Honorary conductor' }, text: { ar: 'يحق لكما نصح المتزوجين حديثًا. لا يُنصح بذلك.', en: 'You may now advise newlyweds. This is not advised.' } },
  { points: 1200, name: { ar: 'خط بلا تأخير', en: 'Line without delays' }, text: { ar: 'حسب البيان الرسمي. لم تُجرَ مراجعة مستقلة.', en: 'According to the official statement. There has been no independent audit.' } },
];
