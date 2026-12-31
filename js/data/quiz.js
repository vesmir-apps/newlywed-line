/*
 * quiz.js — questions and diagnoses of the couple test.
 *
 * The questions and options are written as noun phrases ("the perfect evening"),
 * not as sentences with "he" or "she". That way the same text works in Arabic for
 * both of them, when answering about oneself and when guessing about the other.
 * Never change an id or the order of the options: a test in progress is saved with them.
 * No dependencies.
 */
globalThis.NewlywedLine = globalThis.NewlywedLine || {};

NewlywedLine.quizQuestions = [
  { id: 'morning', text: { ar: 'أول شيء في الصباح', en: 'First thing in the morning' }, options: [
    { ar: 'صمت تام', en: 'Complete silence' }, { ar: 'قهوة، ثم كلام', en: 'Coffee, then words' },
    { ar: 'حوار كامل بمقدمة وخاتمة', en: 'A full conversation with an introduction and a conclusion' }, { ar: 'خمس دقائق أخرى، قابلة للتجديد', en: 'Five more minutes, renewable' } ] },
  { id: 'evening', text: { ar: 'السهرة المثالية', en: 'The perfect evening' }, options: [
    { ar: 'خروج', en: 'Going out' }, { ar: 'ضيوف في البيت', en: 'Guests at home' },
    { ar: 'الكنبة ومعها أي شيء', en: 'The sofa, with anything' }, { ar: 'التخطيط للسفرة القادمة', en: 'Planning the next trip' } ] },
  { id: 'upset', text: { ar: 'عند الزعل', en: 'When upset' }, options: [
    { ar: 'كلام فوري', en: 'Immediate talking' }, { ar: 'سكوت أولًا، ثم كلام', en: 'Silence first, then talking' },
    { ar: 'تنظيف شيء ما بحماس', en: 'Cleaning something, with energy' }, { ar: '«مفيش حاجة»، بأداء غير مقنع', en: '"It\'s nothing", unconvincingly performed' } ] },
  { id: 'temperature', text: { ar: 'درجة حرارة البيت', en: 'The temperature at home' }, options: [
    { ar: 'الإسكندرية في أغسطس', en: 'Alexandria in August' }, { ar: 'برودة مع بطانية', en: 'Cool, with a blanket' },
    { ar: 'قابلة للتفاوض', en: 'Negotiable' }, { ar: 'رأي الطرف الآخر، مع تسجيل اعتراض', en: 'As the other wishes, objection noted' } ] },
  { id: 'suitcase', text: { ar: 'شنطة السفر', en: 'The suitcase' }, options: [
    { ar: 'جاهزة قبلها بثلاثة أيام', en: 'Ready three days before' }, { ar: 'جاهزة قبلها بثلاث ساعات', en: 'Ready three hours before' },
    { ar: 'نصف فارغة، للاحتياط', en: 'Half empty, just in case' }, { ar: 'فيها البيت كله', en: 'Contains the whole house' } ] },
  { id: 'lost', text: { ar: 'عند التوهان في مدينة جديدة', en: 'When lost in a new city' }, options: [
    { ar: 'سؤال أول شخص في الشارع', en: 'Asking the first person in the street' }, { ar: 'اتّباع الخريطة', en: 'Following the map' },
    { ar: 'اتّباع الإحساس', en: 'Following instinct' }, { ar: 'اعتبارها جولة سياحية', en: 'Declaring it a guided tour' } ] },
  { id: 'gift', text: { ar: 'أفضل هدية', en: 'The best gift' }, options: [
    { ar: 'شيء مفيد', en: 'Something useful' }, { ar: 'شيء مصنوع باليد', en: 'Something handmade' },
    { ar: 'مفاجأة كاملة', en: 'A complete surprise' }, { ar: 'الشيء المذكور مرة واحدة في مارس', en: 'The thing mentioned once, in March' } ] },
  { id: 'dessert', text: { ar: 'الحلو على السفرة', en: 'Dessert on the table' }, options: [
    { ar: 'يُقسم بالعدل', en: 'Shared fairly' }, { ar: 'يؤكل قبل الأكل', en: 'Eaten before the meal' },
    { ar: '«حتة صغيرة بس»، خمس مرات', en: '"Just a tiny bit", five times' }, { ar: 'يُحفظ لبكرة ويختفي في ظروف غامضة', en: 'Saved for tomorrow, then gone in mysterious circumstances' } ] },
  { id: 'punctuality', text: { ar: 'معنى «نتقابل الساعة سبعة»', en: 'The meaning of "let\'s meet at seven"' }, options: [
    { ar: 'سبعة إلا ربع', en: 'A quarter to seven' }, { ar: 'سبعة بالضبط', en: 'Seven exactly' },
    { ar: 'الخروج من البيت الساعة سبعة', en: 'Leaving home at seven' }, { ar: 'مفهوم فلسفي', en: 'A philosophical concept' } ] },
  { id: 'calm', text: { ar: 'أسرع طريق إلى الهدوء', en: 'The fastest way to calm' }, options: [
    { ar: 'المشي', en: 'A walk' }, { ar: 'الأكل', en: 'Food' }, { ar: 'الكلام', en: 'Talking' }, { ar: 'النوم', en: 'Sleep' } ] },
  { id: 'furniture', text: { ar: 'تركيب الأثاث', en: 'Assembling furniture' }, options: [
    { ar: 'قراءة التعليمات أولًا', en: 'Reading the instructions first' }, { ar: 'البدء، ثم قراءة التعليمات', en: 'Starting, then reading the instructions' },
    { ar: 'الإشراف العام', en: 'General supervision' }, { ar: 'تبقّت ثلاثة مسامير والأمور تمام', en: 'Three screws left over and everything is fine' } ] },
  { id: 'alexandria', text: { ar: 'أكثر ما يوحش من الإسكندرية', en: 'What is missed most from Alexandria' }, options: [
    { ar: 'البحر', en: 'The sea' }, { ar: 'سفرة العائلة', en: 'The family table' },
    { ar: 'الأكل', en: 'The food' }, { ar: 'الدوشة', en: 'The noise' } ] },
];

// Diagnoses. "upTo" is the highest number of correct guesses (out of 8) for each one.
NewlywedLine.quizResults = [
  { upTo: 2, name: { ar: 'خطّان تقابلا للتوّ', en: 'Two lines that have just met' }, text: {
    ar: 'أنتما غريبان لهما ذوق ممتاز في اختيار الغرباء. لا داعي للقلق: كل إجابة لم تعرفاها حوار جميل ما زال في انتظاركما. العلاج: سؤال واحد كل ليلة، بلا شاشات.',
    en: 'You are two strangers with excellent taste in strangers. There is no cause for concern: every answer you missed is a good conversation you still get to have. Treatment: one question a night, no screens.' } },
  { upTo: 4, name: { ar: 'تذكرة واحدة، ومقعدان متباعدان', en: 'One ticket, seats apart' }, text: {
    ar: 'تعرفان بعضكما بالقدر الكافي لطلب الطعام، وليس بالقدر الكافي لطلب الحلو. الحالة مستقرة وتتحسّن. العلاج: مشوار طويل، وأسئلة ليس لها غرض.',
    en: 'You know each other well enough to order the food, but not the dessert. The condition is stable and improving. Treatment: a long walk and questions that serve no purpose.' } },
  { upTo: 6, name: { ar: 'العربة نفسها', en: 'Same carriage' }, text: {
    ar: 'واضح أن أحدكما كان يستمع. ويُحتمل أنكما كنتما تستمعان معًا، وهي حالة نادرة. العلاج: الاستمرار، من دون غرور.',
    en: 'It is clear that one of you was listening. Possibly both, which is rare. Treatment: carry on, without becoming proud of it.' } },
  { upTo: 8, name: { ar: 'حالة تستدعي التحقيق', en: 'A case for the inspectors' }, text: {
    ar: 'إما أنكما خُلقتما لبعضكما، وإما أن أحدًا نظر إلى الإجابات. فتح المفتّش ملفًا في الموضوع. العلاج: لا يوجد، ولا حاجة إليه.',
    en: 'Either you are made for each other or somebody looked at the answers. The inspector has opened a file. Treatment: none available, none needed.' } },
];
