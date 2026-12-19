/* البرج · باكج أولى إعدادي · Hello 1 (عينة محتوى) — نفس شرح الملف: js/content/g4.js */
window.ELBORG_PACKS = window.ELBORG_PACKS || {};
window.ELBORG_PACKS.p1 = {
  id: "p1", name: "أولى إعدادي", book: "Hello 1",
  lessons: [
    { id: "p1l1", title: "وقت الفراغ", en: "Free time", items: [
      { id: "p1l1a", type: "en2ar", en: "volunteer", ar: "متطوع", q: "volunteer", choices: ["متطوع", "مدرب", "مشجع", "مصور"], a: 0, why: "volunteer = متطوع، شخص بيشتغل من غير مقابل." },
      { id: "p1l1b", type: "ar2en", en: "collect", ar: "يجمع", q: "يجمع (حاجات زي الطوابع)", choices: ["collect", "connect", "correct", "complete"], a: 0, why: "يجمع = collect، زي collect stamps." },
      { id: "p1l1c", type: "en2ar", en: "competition", ar: "مسابقة", q: "competition", choices: ["مسابقة", "تمرين", "مباراة", "تدريب"], a: 0, why: "competition = مسابقة، والفعل compete." },
      { id: "p1l1d", type: "gap", en: "I have played the piano since 2020.", ar: "بلعب بيانو من سنة ٢٠٢٠.", q: "I have played the piano ___ 2020.", choices: ["since", "for", "from", "at"], a: 0, why: "since مع نقطة زمن محددة (2020)، و for مع مدة (for six years)." },
      { id: "p1l1e", type: "gap", en: "She has lived here for five years.", ar: "هي عايشة هنا من خمس سنين.", q: "She has lived here ___ five years.", choices: ["since", "for", "ago", "at"], a: 1, why: "for مع المدة: for five years." }
    ]},
    { id: "p1l2", title: "مصر القديمة", en: "Ancient Egypt", items: [
      { id: "p1l2a", type: "en2ar", en: "pyramid", ar: "هرم", q: "pyramid", choices: ["هرم", "معبد", "مقبرة", "تمثال"], a: 0, why: "pyramid = هرم. الجمع pyramids." },
      { id: "p1l2b", type: "ar2en", en: "temple", ar: "معبد", q: "معبد", choices: ["pyramid", "temple", "palace", "museum"], a: 1, why: "المعبد = temple." },
      { id: "p1l2c", type: "en2ar", en: "ancient", ar: "قديم جدًا", q: "ancient", choices: ["قديم جدًا", "جديد", "حديث", "مستقبلي"], a: 0, why: "ancient = قديم جدًا، زي ancient Egypt." },
      { id: "p1l2d", type: "gap", en: "The pyramids were built thousands of years ago.", ar: "الأهرامات اتبنت من آلاف السنين.", q: "The pyramids ___ built thousands of years ago.", choices: ["was", "were", "are", "is"], a: 1, why: "The pyramids جمع + الماضي = were." },
      { id: "p1l2e", type: "gap", en: "The museum which we visited was amazing.", ar: "المتحف اللي زرناه كان رائع.", q: "The museum ___ we visited was amazing.", choices: ["which", "who", "whose", "where"], a: 0, why: "which بترجع على حاجة مش عاقل (المتحف)، و who للعاقل." }
    ]},
    { id: "p1l3", title: "الصحة واللياقة", en: "Health and fitness", items: [
      { id: "p1l3a", type: "en2ar", en: "exercise", ar: "تمرين", q: "exercise", choices: ["تمرين", "راحة", "أكل", "نوم"], a: 0, why: "exercise = تمرين رياضي." },
      { id: "p1l3b", type: "ar2en", en: "balanced diet", ar: "أكل متوازن", q: "أكل متوازن", choices: ["fast food", "balanced diet", "sweet snack", "cold drink"], a: 1, why: "الأكل المتوازن = balanced diet." },
      { id: "p1l3c", type: "en2ar", en: "fitness", ar: "لياقة", q: "fitness", choices: ["لياقة", "سمنة", "تعب", "مرض"], a: 0, why: "fitness = لياقة بدنية." },
      { id: "p1l3d", type: "gap", en: "You should not eat too much sugar.", ar: "ماينفعش تاكل سكر كتير.", q: "You should not eat too ___ sugar.", choices: ["many", "much", "few", "lot"], a: 1, why: "sugar اسم غير معدود، فبنستخدم much." },
      { id: "p1l3e", type: "gap", en: "If you exercise, you will feel better.", ar: "لو اتمرنت هتحس أحسن.", q: "If you exercise, you ___ feel better.", choices: ["will", "would", "are", "did"], a: 0, why: "الشرط الأول: If + مضارع، will + الفعل." }
    ]},
    { id: "p1l4", title: "الاختراعات", en: "Inventions", items: [
      { id: "p1l4a", type: "en2ar", en: "invent", ar: "يخترع", q: "invent", choices: ["يخترع", "يكتشف", "يصنع", "يبيع"], a: 0, why: "invent = يخترع حاجة جديدة. discover = يكتشف حاجة موجودة." },
      { id: "p1l4b", type: "ar2en", en: "invention", ar: "اختراع", q: "اختراع", choices: ["invention", "inventor", "inventing", "inventive"], a: 0, why: "الاختراع = invention، والمخترع = inventor." },
      { id: "p1l4c", type: "en2ar", en: "electricity", ar: "كهربا", q: "electricity", choices: ["كهربا", "مية", "غاز", "شمس"], a: 0, why: "electricity = كهربا." },
      { id: "p1l4d", type: "gap", en: "The telephone was invented by Alexander Graham Bell.", ar: "التليفون اخترعه جراهام بيل.", q: "The telephone was ___ by Graham Bell.", choices: ["invent", "invented", "inventing", "invention"], a: 1, why: "المبني للمجهول في الماضي: was + التصريف الثالث (invented)." },
      { id: "p1l4e", type: "gap", en: "Who was the inventor of the telephone?", ar: "مين مخترع التليفون؟", q: "Who was the ___ of the telephone?", choices: ["invention", "inventor", "invent", "invented"], a: 1, why: "الشخص اللي بيخترع = inventor." }
    ]}
  ]
};
window.ELBORG_PACKS.p1.lessons.push(
  { id: "p1l5", title: "المهن والمستقبل", en: "Jobs and careers", items: [
    { id: "p1l5a", type: "en2ar", en: "career", ar: "مسار مهني", q: "career", choices: ["مسار مهني", "وظيفة مؤقتة", "إجازة", "تدريب"], a: 0, why: "career = المسار المهني كله، مش وظيفة واحدة." },
    { id: "p1l5b", type: "ar2en", en: "apply for", ar: "يتقدم لوظيفة", q: "يتقدم لوظيفة", choices: ["apply for", "look for", "give up", "take off"], a: 0, why: "apply for a job = يتقدم لوظيفة." },
    { id: "p1l5c", type: "en2ar", en: "experience", ar: "خبرة", q: "experience", choices: ["خبرة", "شهادة", "مرتب", "مقابلة"], a: 0, why: "experience = خبرة." },
    { id: "p1l5d", type: "gap", en: "I would like to become an engineer.", ar: "أنا عايز أبقى مهندس.", q: "I would like ___ an engineer.", choices: ["become", "becoming", "became", "becomes"], a: 0, why: "would like + to + الفعل، وهنا to اتحذفت بعد like؟ لأ: الصح would like to become. الاختيار هنا become لأن to ظاهرة في الجملة." },
    { id: "p1l5e", type: "gap", en: "She has worked here since 2019.", ar: "هي بتشتغل هنا من ٢٠١٩.", q: "She ___ worked here since 2019.", choices: ["has", "have", "is", "was"], a: 0, why: "She + has + التصريف الثالث (worked) للمضارع التام." }
  ]},
  { id: "p1l6", title: "البيئة", en: "The environment", items: [
    { id: "p1l6a", type: "en2ar", en: "renewable", ar: "متجدد", q: "renewable", choices: ["متجدد", "محدود", "غالي", "سام"], a: 0, why: "renewable = متجدد، زي طاقة الشمس والرياح." },
    { id: "p1l6b", type: "ar2en", en: "reduce", ar: "يقلل", q: "يقلل", choices: ["reduce", "reuse", "recycle", "remove"], a: 0, why: "reduce = يقلل. القاعدة التلاتة: reduce, reuse, recycle." },
    { id: "p1l6c", type: "en2ar", en: "climate", ar: "مناخ", q: "climate", choices: ["مناخ", "جو النهاردة", "مطر", "ريح"], a: 0, why: "climate = المناخ على المدى الطويل، مش حالة الجو النهاردة." },
    { id: "p1l6d", type: "gap", en: "We must protect the environment.", ar: "لازم نحمي البيئة.", q: "We must ___ the environment.", choices: ["protect", "protects", "protecting", "protected"], a: 0, why: "بعد must الفعل بييجي على طول: must protect." },
    { id: "p1l6e", type: "gap", en: "Plastic bags are harmful to animals.", ar: "أكياس البلاستيك مضرة بالحيوانات.", q: "Plastic bags are harmful ___ animals.", choices: ["to", "for", "at", "of"], a: 0, why: "harmful to = مضرة بـ." }
  ]},
  { id: "p1l7", title: "الإعلام", en: "Media", items: [
    { id: "p1l7a", type: "en2ar", en: "advertisement", ar: "إعلان", q: "advertisement", choices: ["إعلان", "خبر", "مقال", "برنامج"], a: 0, why: "advertisement = إعلان، وبنختصرها ad." },
    { id: "p1l7b", type: "ar2en", en: "audience", ar: "جمهور", q: "جمهور", choices: ["audience", "author", "editor", "reader"], a: 0, why: "الجمهور = audience، اللي بيتفرج أو بيسمع." },
    { id: "p1l7c", type: "en2ar", en: "reliable", ar: "موثوق", q: "reliable", choices: ["موثوق", "مشهور", "ممل", "غالي"], a: 0, why: "reliable = موثوق، تقدر تعتمد عليه." },
    { id: "p1l7d", type: "gap", en: "The news was surprising.", ar: "الخبر كان مفاجئ.", q: "The news ___ surprising.", choices: ["was", "were", "are", "be"], a: 0, why: "news كلمة جمع في الشكل بس مفرد في المعنى: The news was." },
    { id: "p1l7e", type: "gap", en: "I watch the news every evening.", ar: "بتفرج على الأخبار كل مسا.", q: "I watch the news ___ evening.", choices: ["every", "all", "each of", "some"], a: 0, why: "every + مفرد: every evening." }
  ]},
  { id: "p1l8", title: "الصداقة", en: "Friendship", items: [
    { id: "p1l8a", type: "en2ar", en: "loyal", ar: "مخلص", q: "loyal", choices: ["مخلص", "كسول", "غامض", "عصبي"], a: 0, why: "loyal = مخلص لصحابه." },
    { id: "p1l8b", type: "ar2en", en: "trust", ar: "يثق", q: "يثق", choices: ["trust", "try", "treat", "train"], a: 0, why: "يثق = trust." },
    { id: "p1l8c", type: "en2ar", en: "argument", ar: "خناقة كلام", q: "argument", choices: ["خناقة كلام", "اتفاق", "هدية", "وعد"], a: 0, why: "argument = خلاف أو خناقة كلام." },
    { id: "p1l8d", type: "gap", en: "We have been friends for ten years.", ar: "إحنا أصحاب من عشر سنين.", q: "We have been friends ___ ten years.", choices: ["for", "since", "from", "during"], a: 0, why: "for + مدة (ten years)، since + نقطة بداية." },
    { id: "p1l8e", type: "gap", en: "He is the friend who always helps me.", ar: "هو الصاحب اللي دايمًا بيساعدني.", q: "He is the friend ___ always helps me.", choices: ["who", "which", "whose", "where"], a: 0, why: "who بترجع على شخص عاقل." }
  ]}
);
