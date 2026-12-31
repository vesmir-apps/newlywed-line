/*
 * stops-late.js — manual, stops 6 to 9.
 *
 * Adds the last four stops to the list started in stops-early.js, which must be
 * loaded first. The fields are explained at the top of that file.
 */
NewlywedLine.stops.push(
  {
    id: 'arguments',
    quote: 'strongPerson',
    station: { ar: 'كوبري الخناقات', en: 'Argument Bridge' },
    title: { ar: 'تأخيرات متوقعة على الخط', en: 'Expected delays on the line' },
    note: {
      ar: 'كل خط له تأخيراته. وموضوع الخناقة نادرًا ما يكون هو موضوع الخناقة. لم يحدث أن تخانق زوجان فعلًا بسبب فوطة.',
      en: 'Every line has its delays. The subject of the argument is rarely the subject of the argument. No couple has ever truly fought about a towel.',
    },
    ahmed: [
      { ar: 'عبارة «اهدي بس» نسبة نجاحها صفر، وقد سُحبت من الخدمة.', en: '"Just calm down" has a success rate of zero and has been withdrawn from service.' },
      { ar: 'الاستماع ليس انتظار دورك والحلّ جاهز في يدك. اسأل أولًا: «عايزة حل ولا عايزاني أسمع؟»', en: 'Listening is not waiting for your turn with the solution in your hand. Ask first: "Do you want a solution, or do you want me to listen?"' },
      { ar: '«عندك حق» كلمتان، مجانيتان، ولا تحتاجان إلى تركيب.', en: '"You\'re right" is two words, free of charge, no installation required.' },
    ],
    fatma: [
      { ar: 'القضايا التي أُغلقت الشهر الماضي تبقى مغلقة. الأرشيف للذكريات الحلوة.', en: 'Cases closed last month stay closed. The archive is for good memories.' },
      { ar: 'إذا احتجتِ إلى عشر دقائق فاطلبي عشر دقائق. الصمت بلا جدول مواعيد هو التأخير الوحيد الذي يقلق الركاب.', en: 'If you need ten minutes, ask for ten minutes. Silence without a timetable is the only delay that worries passengers.' },
      { ar: 'الاعتذار لا يحتاج إلى فائز. إنه الوثيقة الوحيدة التي يحق لأيّ منكما أن يوقّعها أولًا.', en: 'An apology does not need a winner. It is the one document that either of you may sign first.' },
    ],
    advice: {
      ar: 'موضوع واحد في كل مرة، وبصوت عادي. وإذا احتاج أحدكما إلى الابتعاد قليلًا، فليقل متى سيعود، ثم يعود.',
      en: 'One subject at a time, at normal volume. If one of you needs to step away, say when you will be back, and then come back.',
    },
  },
  {
    id: 'families',
    quote: 'parents',
    station: { ar: 'محطة العائلتين', en: 'Families Interchange' },
    title: { ar: 'تزوّجتَ شخصًا واحدًا، نظريًا', arFatma: 'تزوّجتِ شخصًا واحدًا، نظريًا', en: 'You married one person, in theory' },
    note: {
      ar: 'تزوّج كل منكما شخصًا واحدًا. الأربعون الباقون وصلوا بمكالمة فيديو. يحبونكما، ولديهم أسئلة، وفرق التوقيت لا يعتبرونه عائقًا.',
      en: 'Each of you married one person. The other forty arrived by video call. They love you, they have questions, and they do not regard the time difference as an obstacle.',
    },
    ahmed: [
      { ar: 'أهلها أهلك. احفظ الأسماء. سيكون هناك امتحان، وسيُعقد بمكالمة فيديو، بلا إنذار.', en: 'Her family is your family. Learn the names. There will be an exam, and it will be held by video call, without warning.' },
      { ar: 'ما يحدث بينكما ليس بندًا على جدول أعمال مكالمة العائلة.', en: 'What happens between the two of you is not an item on the agenda of the family call.' },
      { ar: 'امدحها أمام والدتك، ثم امدح والدتك أمامها. الخبرة كلها في التوقيت.', en: 'Praise her in front of your mother. Then praise your mother in front of her. The expertise is all in the timing.' },
    ],
    fatma: [
      { ar: 'وصفة والدته ليست نقدًا. إنها وثيقة ذات قيمة تاريخية. اطلبيها منها.', en: 'His mother\'s recipe is not a criticism. It is a document of historical value. Ask her for it.' },
      { ar: 'إذا نصحتكما العائلتان بنصيحتين متعاكستين، فاشكرا الاثنتين وافعلا شيئًا ثالثًا.', en: 'If the two families give opposite advice, thank them both and do a third thing.' },
      { ar: 'كلّمي أهلك كثيرًا. الاشتياق إليهم ليس شكوى ضد براتيسلافا.', en: 'Call your family often. Missing them is not a complaint against Bratislava.' },
    ],
    advice: {
      ar: 'ليدافع كل منكما عن الآخر أمام أهله هو. والمشكلة الصغيرة التي تُحلّ في البيت تبقى صغيرة.',
      en: 'Each of you should be the one who stands up for the other in front of your own family. A small problem solved at home stays small.',
    },
  },
  {
    id: 'ramadan',
    quote: 'garments',
    station: { ar: 'محطة رمضان', en: 'Ramadan Station' },
    title: { ar: 'أول رمضان في بيت واحد', en: 'The first Ramadan under one roof' },
    note: {
      ar: 'أول رمضان لكما في بيت واحد، وبعيدًا عن السفرة الكبيرة. سيحاول شخصان أن يطبخا لاثنين، وسينتجان أكلًا يكفي أربعة عشر. هذا ليس خطأ في الحساب، بل عادة مستوردة من بلد آخر.',
      en: 'Your first Ramadan in the same home, and far from the big table. Two people will try to cook for two and will produce enough for fourteen. It is not a calculation error. It is a habit imported from another country.',
    },
    ahmed: [
      { ar: 'الدقائق العشر الأخيرة قبل المغرب لا تصلح للقرارات الكبيرة، ولا للملاحظات، ولا لتركيب الأثاث.', en: 'The last ten minutes before sunset are not suitable for big decisions, feedback or assembling furniture.' },
      { ar: 'من يصحو أولًا للسحور يوقظ الآخر بلطف. المنبّه أداة، أما اللطف فمهارة.', en: 'Whoever wakes first for suhoor wakes the other gently. An alarm is a tool. Gentleness is a skill.' },
      { ar: 'غسيل الأطباق بعد الإفطار متاح لك يوميًا، ولا يوجد عليه أي طابور.', en: 'The washing-up after iftar is available to you daily, and there is no queue for it.' },
    ],
    fatma: [
      { ar: 'المطبخ يتّسع لاثنين. سلّميه السلطة، فمن الصعب أن تحترق.', en: 'The kitchen has room for two. Give him the salad. It is difficult to burn.' },
      { ar: 'اختاري أكلة من بيتكم لأول إفطار. سيكون طعمها مختلفًا هنا. ليست الوصفة، إنها المسافة.', en: 'Choose one dish from your family home for the first iftar. It will taste different here. It is not the recipe. It is the distance.' },
      { ar: 'اعزما أحدًا. السفرة بضيف تبدو أكبر، وتقدّم أخيرًا تفسيرًا للكمية.', en: 'Invite someone. A table with a guest feels bigger, and it finally explains the quantity.' },
    ],
    advice: {
      ar: 'قبل أن يبدأ الشهر، اجلسا واتفقا على شكله: من ستعزمان، ومتى ترتاحان، وماذا تحبّان أن تفعلا معًا.',
      en: 'Before the month begins, sit down and agree on its shape: who you will invite, when you will rest, and what you would like to do together.',
    },
  },
  {
    id: 'arrival',
    quote: 'tranquility',
    station: { ar: 'براتيسلافا، المحطة الرئيسية', en: 'Bratislava Main Station' },
    title: { ar: 'المحطة الأخيرة، وهي الأولى', en: 'The last stop, which is the first' },
    note: {
      ar: 'نهاية الخط، وهي على هذا الخط بدايته أيضًا. نحيط السادة القادمين من الإسكندرية علمًا بأن الدانوب ليس البحر، مهما بدا واثقًا من نفسه، وبأن الهواء البارد من طاقم المحطة الدائم.',
      en: 'End of the line, which on this line is also the beginning. Passengers from Alexandria are advised that the Danube is not the sea, however confident it looks, and that the cold wind is a permanent member of staff.',
    },
    ahmed: [
      { ar: 'أنت تعرف هذه المدينة، أما هي فستقابلها في الشتاء، وهو أقل وجوهها صلاحية للتصوير. كن سفير المدينة.', en: 'You know this city. She will meet it in winter, which is not its best angle. Be its ambassador.' },
      { ar: 'أرِها أماكنك الثلاثة المفضلة، ثم اتركها تجد أماكنها. ولا يحق لك تصحيح اختياراتها.', en: 'Show her your three favourite places, then let her find her own. You may not correct hers.' },
      { ar: 'التأخّر في الشغل ضروري أحيانًا. اتصل قبل التأخير وليس بعده. الفرق بينهما زواج كامل.', en: 'Working late is sometimes necessary. Call before the delay, not after it. The difference between the two is an entire marriage.' },
    ],
    fatma: [
      { ar: 'تعلّمي عشر كلمات سلوفاكية. <bdi lang="sk">Dobrý deň</bdi> (نهارك سعيد) تفتح الأبواب. <bdi lang="sk">ďakujem</bdi> (شكرًا) تُبقيها مفتوحة. أما <bdi lang="sk">slanina</bdi> فتعني لحم خنزير مقدّدًا، وهذه للتجنّب.', en: 'Learn ten words of Slovak. <bdi lang="sk">Dobrý deň</bdi> (good day) opens doors, <bdi lang="sk">ďakujem</bdi> (thank you) keeps them open, and <bdi lang="sk">slanina</bdi> means bacon, so that one is for avoiding.' },
      { ar: 'ابحثي في المدينة عن شيء يخصّك وحدك: درس، أو مقهى، أو طريق للمشي. ثم عودي واحكي له عنه.', en: 'Find something in the city that is yours alone: a class, a café, a walk. Then come home and tell him about it.' },
      { ar: 'يوم يوحشك البحر، قولي ذلك. إنه سبب مقبول لأي شيء، بما في ذلك الحلويات.', en: 'The day you miss the sea, say so. It is a valid reason for anything, including dessert.' },
    ],
    advice: {
      ar: 'البيت ليس الشقة. البيت هو من يسألك كيف كان يومك، ثم ينتظر الإجابة.',
      en: 'Home is not the flat. Home is the person who asks how your day was, and then waits for the answer.',
    },
  }
);
