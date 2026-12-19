/* البرج · باكج الصف السادس الابتدائي · Connect 6 (عينة محتوى) — نفس شرح الملف: js/content/g4.js */
window.ELBORG_PACKS = window.ELBORG_PACKS || {};
window.ELBORG_PACKS.g6 = {
  id: "g6", name: "الصف السادس", book: "Connect 6",
  lessons: [
    { id: "g6l1", title: "السفر", en: "Travel", items: [
      { id: "g6l1a", type: "en2ar", en: "airport", ar: "مطار", q: "airport", choices: ["مطار", "محطة", "مينا", "فندق"], a: 0, why: "airport = مطار، من air (جو) + port (مينا)." },
      { id: "g6l1b", type: "ar2en", en: "passport", ar: "جواز سفر", q: "جواز سفر", choices: ["ticket", "passport", "luggage", "hotel"], a: 1, why: "جواز السفر = passport." },
      { id: "g6l1c", type: "en2ar", en: "luggage", ar: "شنط السفر", q: "luggage", choices: ["شنط السفر", "تذاكر", "خريطة", "حجز"], a: 0, why: "luggage = شنط السفر. كلمة ملهاش جمع بـ s." },
      { id: "g6l1d", type: "gap", en: "We travelled to Alexandria last week.", ar: "سافرنا إسكندرية الأسبوع اللي فات.", q: "We ___ to Alexandria last week.", choices: ["travel", "travelled", "travelling", "travels"], a: 1, why: "last week = ماضي، فالفعل بياخد ed: travelled." },
      { id: "g6l1e", type: "gap", en: "I will visit my uncle tomorrow.", ar: "هزور عمي بكرة.", q: "I ___ visit my uncle tomorrow.", choices: ["will", "am", "was", "did"], a: 0, why: "tomorrow = مستقبل، فبنستخدم will + الفعل." }
    ]},
    { id: "g6l2", title: "الصحة", en: "Health", items: [
      { id: "g6l2a", type: "en2ar", en: "headache", ar: "صداع", q: "headache", choices: ["صداع", "مغص", "سخونية", "كحة"], a: 0, why: "headache = صداع، من head (راس) + ache (وجع)." },
      { id: "g6l2b", type: "ar2en", en: "medicine", ar: "دوا", q: "دوا", choices: ["medicine", "hospital", "doctor", "rest"], a: 0, why: "الدوا = medicine." },
      { id: "g6l2c", type: "en2ar", en: "toothache", ar: "وجع سنان", q: "toothache", choices: ["وجع سنان", "وجع ودن", "وجع بطن", "صداع"], a: 0, why: "toothache = وجع سنان، من tooth (سن)." },
      { id: "g6l2d", type: "gap", en: "You should see a doctor.", ar: "لازم تشوف دكتور.", q: "You ___ see a doctor.", choices: ["should", "should to", "shoulds", "shoulding"], a: 0, why: "should بييجي بعده الفعل على طول: should see." },
      { id: "g6l2e", type: "gap", en: "He has a bad cough.", ar: "عنده كحة وحشة.", q: "He ___ a bad cough.", choices: ["have", "has", "having", "had"], a: 1, why: "He مفرد غايب، فبنقول has." }
    ]},
    { id: "g6l3", title: "البيئة", en: "The environment", items: [
      { id: "g6l3a", type: "en2ar", en: "pollution", ar: "تلوث", q: "pollution", choices: ["تلوث", "نضافة", "زرع", "مياه"], a: 0, why: "pollution = تلوث." },
      { id: "g6l3b", type: "ar2en", en: "recycle", ar: "يعيد التدوير", q: "يعيد التدوير", choices: ["recycle", "throw", "burn", "waste"], a: 0, why: "يعيد التدوير = recycle." },
      { id: "g6l3c", type: "en2ar", en: "rubbish", ar: "زبالة", q: "rubbish", choices: ["زبالة", "ورق", "بلاستيك", "خشب"], a: 0, why: "rubbish = زبالة." },
      { id: "g6l3d", type: "gap", en: "We should not waste water.", ar: "ماينفعش نضيع المية.", q: "We should not ___ water.", choices: ["waste", "wastes", "wasting", "wasted"], a: 0, why: "بعد should not الفعل بييجي على طول: should not waste." },
      { id: "g6l3e", type: "gap", en: "There is too much pollution in the city.", ar: "في تلوث كتير أوي في المدينة.", q: "There is too ___ pollution in the city.", choices: ["many", "much", "a lot", "few"], a: 1, why: "pollution اسم غير معدود، فبنستخدم much مش many." }
    ]},
    { id: "g6l4", title: "التكنولوجيا", en: "Technology", items: [
      { id: "g6l4a", type: "en2ar", en: "screen", ar: "شاشة", q: "screen", choices: ["شاشة", "كيبورد", "ماوس", "سماعة"], a: 0, why: "screen = شاشة." },
      { id: "g6l4b", type: "ar2en", en: "keyboard", ar: "كيبورد", q: "كيبورد", choices: ["screen", "keyboard", "mouse", "printer"], a: 1, why: "الكيبورد = keyboard، من key (زرار) + board (لوح)." },
      { id: "g6l4c", type: "spell", en: "internet", ar: "إنترنت", q: "اختار الكتابة الصحيحة لكلمة «إنترنت»", choices: ["intrnet", "internet", "intrenet", "internett"], a: 1, why: "internet هي الكتابة الصح: i-n-t-e-r-n-e-t." },
      { id: "g6l4d", type: "gap", en: "I use my mobile every day.", ar: "بستخدم موبايلي كل يوم.", q: "I use my ___ every day.", choices: ["mobile", "mobiles", "a mobile's", "mobile is"], a: 0, why: "my + الاسم المفرد: my mobile." },
      { id: "g6l4e", type: "gap", en: "She sent me an email yesterday.", ar: "هي بعتتلي إيميل امبارح.", q: "She ___ me an email yesterday.", choices: ["send", "sends", "sent", "sending"], a: 2, why: "send ← sent في الماضي. yesterday بتقول إنها ماضي." }
    ]}
  ]
};
window.ELBORG_PACKS.g6.lessons.push(
  { id: "g6l5", title: "الاتجاهات", en: "Directions", items: [
    { id: "g6l5a", type: "en2ar", en: "turn left", ar: "خد شمال", q: "turn left", choices: ["خد شمال", "خد يمين", "امشي على طول", "ارجع"], a: 0, why: "turn left = خد شمال، و turn right = خد يمين." },
    { id: "g6l5b", type: "ar2en", en: "go straight", ar: "امشي على طول", q: "امشي على طول", choices: ["turn left", "go straight", "stop here", "turn back"], a: 1, why: "امشي على طول = go straight." },
    { id: "g6l5c", type: "en2ar", en: "between", ar: "بين", q: "between", choices: ["بين", "جنب", "قدام", "ورا"], a: 0, why: "between = بين حاجتين." },
    { id: "g6l5d", type: "gap", en: "The bank is next to the school.", ar: "البنك جنب المدرسة.", q: "The bank is next ___ the school.", choices: ["to", "of", "at", "in"], a: 0, why: "next to = جنب. التعبير ثابت بـ to." },
    { id: "g6l5e", type: "gap", en: "Excuse me, where is the museum?", ar: "لو سمحت، المتحف فين؟", q: "Excuse me, ___ is the museum?", choices: ["where", "when", "who", "why"], a: 0, why: "بنسأل عن المكان بـ where." }
  ]},
  { id: "g6l6", title: "الماضي البسيط", en: "Past simple", items: [
    { id: "g6l6a", type: "gap", en: "I played football yesterday.", ar: "لعبت كورة امبارح.", q: "I ___ football yesterday.", choices: ["play", "played", "playing", "plays"], a: 1, why: "yesterday = ماضي، والفعل المنتظم بياخد ed: played." },
    { id: "g6l6b", type: "gap", en: "She went to the market last Friday.", ar: "هي راحت السوق الجمعة اللي فاتت.", q: "She ___ to the market last Friday.", choices: ["go", "goes", "went", "going"], a: 2, why: "go ← went. فعل شاذ مش بياخد ed." },
    { id: "g6l6c", type: "gap", en: "They did not come to school.", ar: "هم مجوش المدرسة.", q: "They ___ not come to school.", choices: ["do", "does", "did", "are"], a: 2, why: "النفي في الماضي بـ did not + الفعل الأصلي." },
    { id: "g6l6d", type: "gap", en: "Did you see the film?", ar: "شفت الفيلم؟", q: "___ you see the film?", choices: ["Do", "Does", "Did", "Are"], a: 2, why: "السؤال في الماضي بيبدأ بـ Did + الفعل الأصلي." },
    { id: "g6l6e", type: "gap", en: "We visited our grandmother two days ago.", ar: "زرنا جدتنا من يومين.", q: "We ___ our grandmother two days ago.", choices: ["visit", "visited", "visiting", "visits"], a: 1, why: "ago بتقول إن الزمن ماضي: visited." }
  ]},
  { id: "g6l7", title: "المستقبل", en: "The future", items: [
    { id: "g6l7a", type: "gap", en: "I am going to study tonight.", ar: "هذاكر الليلة.", q: "I am going ___ study tonight.", choices: ["to", "for", "at", "in"], a: 0, why: "be going to + الفعل للخطط المستقبلية." },
    { id: "g6l7b", type: "gap", en: "It will rain tomorrow.", ar: "هتمطر بكرة.", q: "It ___ rain tomorrow.", choices: ["will", "was", "did", "is"], a: 0, why: "will + الفعل للتنبؤ بالمستقبل." },
    { id: "g6l7c", type: "gap", en: "She is going to travel next week.", ar: "هي هتسافر الأسبوع الجاي.", q: "She ___ going to travel next week.", choices: ["is", "are", "am", "be"], a: 0, why: "She + is + going to + الفعل." },
    { id: "g6l7d", type: "en2ar", en: "next week", ar: "الأسبوع الجاي", q: "next week", choices: ["الأسبوع الجاي", "الأسبوع اللي فات", "النهاردة", "امبارح"], a: 0, why: "next = الجاي، last = اللي فات." },
    { id: "g6l7e", type: "gap", en: "We will not be late.", ar: "مش هنتأخر.", q: "We ___ not be late.", choices: ["will", "are", "were", "did"], a: 0, why: "النفي في المستقبل: will not (won't) + الفعل." }
  ]},
  { id: "g6l8", title: "المقارنة والتفضيل", en: "Comparing things", items: [
    { id: "g6l8a", type: "gap", en: "Cairo is bigger than Giza.", ar: "القاهرة أكبر من الجيزة.", q: "Cairo is ___ than Giza.", choices: ["big", "bigger", "biggest", "more big"], a: 1, why: "big ← bigger: بنضاعف الحرف الأخير ونضيف er." },
    { id: "g6l8b", type: "gap", en: "This is the tallest building in the city.", ar: "ده أطول عمارة في المدينة.", q: "This is the ___ building in the city.", choices: ["tall", "taller", "tallest", "most tall"], a: 2, why: "التفضيل بين أكتر من اتنين: the + الصفة + est." },
    { id: "g6l8c", type: "gap", en: "The Nile is the longest river.", ar: "النيل أطول نهر.", q: "The Nile is the ___ river.", choices: ["long", "longer", "longest", "most long"], a: 2, why: "the longest = الأطول." },
    { id: "g6l8d", type: "gap", en: "My phone is better than yours.", ar: "موبايلي أحسن من موبايلك.", q: "My phone is ___ than yours.", choices: ["good", "better", "best", "gooder"], a: 1, why: "good ← better ← the best. مفيش gooder." },
    { id: "g6l8e", type: "gap", en: "This book is more interesting than that one.", ar: "الكتاب ده أمتع من ده.", q: "This book is ___ interesting than that one.", choices: ["more", "most", "much", "many"], a: 0, why: "الصفات الطويلة بتاخد more مش er: more interesting." }
  ]}
);
