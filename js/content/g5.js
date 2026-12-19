/* البرج · باكج الصف الخامس الابتدائي · Connect 5 (عينة محتوى) — نفس شرح الملف: js/content/g4.js */
window.ELBORG_PACKS = window.ELBORG_PACKS || {};
window.ELBORG_PACKS.g5 = {
  id: "g5", name: "الصف الخامس", book: "Connect 5",
  lessons: [
    { id: "g5l1", title: "الهوايات", en: "Hobbies", items: [
      { id: "g5l1a", type: "en2ar", en: "swimming", ar: "عوم", q: "swimming", choices: ["عوم", "جري", "رسم", "قراية"], a: 0, why: "swimming = عوم، من الفعل swim." },
      { id: "g5l1b", type: "ar2en", en: "drawing", ar: "رسم", q: "رسم", choices: ["reading", "drawing", "cycling", "cooking"], a: 1, why: "الرسم = drawing، من الفعل draw." },
      { id: "g5l1c", type: "en2ar", en: "cycling", ar: "سواقة عجلة", q: "cycling", choices: ["سواقة عجلة", "سباحة", "كرة قدم", "طبخ"], a: 0, why: "cycling = سواقة العجلة، من الفعل cycle." },
      { id: "g5l1d", type: "gap", en: "I like reading stories.", ar: "بحب أقرا قصص.", q: "I like ___ stories.", choices: ["read", "reading", "reads", "to reading"], a: 1, why: "بعد like بنستخدم الفعل + ing: like reading." },
      { id: "g5l1e", type: "gap", en: "She likes drawing.", ar: "هي بتحب الرسم.", q: "She likes ___.", choices: ["draw", "drawing", "draws", "drew"], a: 1, why: "like + الفعل + ing دايمًا، مهما كان الفاعل." }
    ]},
    { id: "g5l2", title: "المهن", en: "Jobs", items: [
      { id: "g5l2a", type: "en2ar", en: "engineer", ar: "مهندس", q: "engineer", choices: ["مهندس", "دكتور", "مدرس", "فلاح"], a: 0, why: "engineer = مهندس." },
      { id: "g5l2b", type: "ar2en", en: "farmer", ar: "فلاح", q: "فلاح", choices: ["doctor", "farmer", "driver", "nurse"], a: 1, why: "الفلاح = farmer، من farm (مزرعة)." },
      { id: "g5l2c", type: "en2ar", en: "nurse", ar: "ممرضة", q: "nurse", choices: ["ممرضة", "طبيبة", "معلمة", "سواقة"], a: 0, why: "nurse = ممرضة، بتساعد الدكتور." },
      { id: "g5l2d", type: "gap", en: "A doctor works in a hospital.", ar: "الدكتور بيشتغل في مستشفى.", q: "A doctor ___ in a hospital.", choices: ["work", "works", "working", "worked"], a: 1, why: "A doctor = مفرد غايب، فالفعل بياخد s: works." },
      { id: "g5l2e", type: "gap", en: "My father is a teacher.", ar: "أبويا مدرس.", q: "My father ___ a teacher.", choices: ["is", "are", "am", "be"], a: 0, why: "My father مفرد، فبنقول is." }
    ]},
    { id: "g5l3", title: "الأماكن", en: "Places", items: [
      { id: "g5l3a", type: "en2ar", en: "hospital", ar: "مستشفى", q: "hospital", choices: ["مستشفى", "مدرسة", "سوق", "مكتبة"], a: 0, why: "hospital = مستشفى." },
      { id: "g5l3b", type: "ar2en", en: "library", ar: "مكتبة", q: "مكتبة", choices: ["hospital", "library", "market", "park"], a: 1, why: "المكتبة = library، بنستعير منها كتب." },
      { id: "g5l3c", type: "spell", en: "market", ar: "سوق", q: "اختار الكتابة الصحيحة لكلمة «سوق»", choices: ["markit", "market", "markett", "marcet"], a: 1, why: "market هي الكتابة الصح: m-a-r-k-e-t." },
      { id: "g5l3d", type: "gap", en: "There is a park near my house.", ar: "في حديقة قريبة من بيتي.", q: "There ___ a park near my house.", choices: ["is", "are", "am", "be"], a: 0, why: "a park مفرد، فبنقول There is." },
      { id: "g5l3e", type: "gap", en: "We borrow books from the library.", ar: "بنستعير كتب من المكتبة.", q: "We borrow books ___ the library.", choices: ["from", "to", "at", "of"], a: 0, why: "بنستعير from: borrow books from the library." }
    ]},
    { id: "g5l4", title: "الروتين اليومي", en: "Daily routine", items: [
      { id: "g5l4a", type: "en2ar", en: "breakfast", ar: "فطار", q: "breakfast", choices: ["فطار", "غدا", "عشا", "سناك"], a: 0, why: "breakfast = فطار، أول وجبة في اليوم." },
      { id: "g5l4b", type: "ar2en", en: "wake up", ar: "يصحى", q: "يصحى من النوم", choices: ["wake up", "get dressed", "go out", "come back"], a: 0, why: "يصحى = wake up." },
      { id: "g5l4c", type: "en2ar", en: "brush my teeth", ar: "أغسل سناني", q: "brush my teeth", choices: ["أغسل سناني", "أغسل وشي", "أمشط شعري", "ألبس"], a: 0, why: "brush my teeth = أغسل سناني بالفرشاة." },
      { id: "g5l4d", type: "gap", en: "He wakes up at six o'clock.", ar: "هو بيصحى الساعة ستة.", q: "He ___ up at six o'clock.", choices: ["wake", "wakes", "waking", "woke"], a: 1, why: "He مفرد غايب، فالفعل بياخد s: wakes up." },
      { id: "g5l4e", type: "gap", en: "I have breakfast at seven.", ar: "بتفطر الساعة سبعة.", q: "I ___ breakfast at seven.", choices: ["have", "has", "having", "had"], a: 0, why: "مع I بنقول have: I have breakfast." }
    ]}
  ]
};
window.ELBORG_PACKS.g5.lessons.push(
  { id: "g5l5", title: "الجو", en: "Weather", items: [
    { id: "g5l5a", type: "en2ar", en: "sunny", ar: "مشمس", q: "sunny", choices: ["مشمس", "ممطر", "عاصف", "مغيم"], a: 0, why: "sunny = مشمس، من sun (شمس)." },
    { id: "g5l5b", type: "ar2en", en: "rainy", ar: "ممطر", q: "ممطر", choices: ["sunny", "rainy", "windy", "cold"], a: 1, why: "ممطر = rainy، من rain (مطر)." },
    { id: "g5l5c", type: "en2ar", en: "windy", ar: "عاصف", q: "windy", choices: ["عاصف", "حار", "بارد", "دافي"], a: 0, why: "windy = عاصف، من wind (ريح)." },
    { id: "g5l5d", type: "gap", en: "It is hot in summer.", ar: "الجو حر في الصيف.", q: "It ___ hot in summer.", choices: ["is", "are", "am", "be"], a: 0, why: "مع It بنقول is دايمًا: It is hot." },
    { id: "g5l5e", type: "gap", en: "Yesterday it was cold.", ar: "امبارح كان الجو بارد.", q: "Yesterday it ___ cold.", choices: ["is", "was", "were", "be"], a: 1, why: "امبارح = ماضي، ومع It بنقول was." }
  ]},
  { id: "g5l6", title: "المواصلات", en: "Transport", items: [
    { id: "g5l6a", type: "en2ar", en: "train", ar: "قطر", q: "train", choices: ["قطر", "أتوبيس", "تاكسي", "طيارة"], a: 0, why: "train = قطر." },
    { id: "g5l6b", type: "ar2en", en: "plane", ar: "طيارة", q: "طيارة", choices: ["bus", "plane", "train", "bike"], a: 1, why: "الطيارة = plane." },
    { id: "g5l6c", type: "spell", en: "bicycle", ar: "عجلة", q: "اختار الكتابة الصحيحة لكلمة «عجلة»", choices: ["bicyle", "bycycle", "bicycle", "bicycl"], a: 2, why: "bicycle هي الكتابة الصح: b-i-c-y-c-l-e." },
    { id: "g5l6d", type: "gap", en: "I go to school by bus.", ar: "بروح المدرسة بالأتوبيس.", q: "I go to school ___ bus.", choices: ["by", "with", "on", "in"], a: 0, why: "المواصلات بنقولها by: by bus, by car, by train." },
    { id: "g5l6e", type: "gap", en: "The train is faster than the bus.", ar: "القطر أسرع من الأتوبيس.", q: "The train is ___ than the bus.", choices: ["fast", "faster", "fastest", "more fast"], a: 1, why: "المقارنة بين اتنين: الصفة القصيرة + er + than." }
  ]},
  { id: "g5l7", title: "الصفات", en: "Adjectives", items: [
    { id: "g5l7a", type: "en2ar", en: "tall", ar: "طويل", q: "tall", choices: ["طويل", "قصير", "سميك", "رفيع"], a: 0, why: "tall = طويل، و short = قصير." },
    { id: "g5l7b", type: "ar2en", en: "heavy", ar: "تقيل", q: "تقيل", choices: ["light", "heavy", "fast", "slow"], a: 1, why: "التقيل = heavy، والخيف = light." },
    { id: "g5l7c", type: "en2ar", en: "difficult", ar: "صعب", q: "difficult", choices: ["صعب", "سهل", "جميل", "وحش"], a: 0, why: "difficult = صعب، و easy = سهل." },
    { id: "g5l7d", type: "gap", en: "My bag is heavier than yours.", ar: "شنطتي أتقل من شنطتك.", q: "My bag is ___ than yours.", choices: ["heavy", "heavier", "heaviest", "more heavy"], a: 1, why: "heavy ← heavier: بنحوّل الـ y لـ i ونضيف er." },
    { id: "g5l7e", type: "gap", en: "This book is the best.", ar: "الكتاب ده الأحسن.", q: "This book is the ___.", choices: ["good", "better", "best", "goodest"], a: 2, why: "good ← better ← the best. مفيش goodest." }
  ]},
  { id: "g5l8", title: "القواعد: المضارع المستمر", en: "Present continuous", items: [
    { id: "g5l8a", type: "gap", en: "She is reading now.", ar: "هي بتقرا دلوقتي.", q: "She ___ reading now.", choices: ["is", "are", "am", "be"], a: 0, why: "She + is + الفعل + ing: She is reading." },
    { id: "g5l8b", type: "gap", en: "They are playing football.", ar: "هم بيلعبوا كورة.", q: "They ___ playing football.", choices: ["is", "are", "am", "be"], a: 1, why: "They جمع، فبنقول are + ing." },
    { id: "g5l8c", type: "gap", en: "I am writing a letter.", ar: "أنا بكتب جواب.", q: "I ___ writing a letter.", choices: ["is", "are", "am", "be"], a: 2, why: "مع I بنقول am + ing: I am writing." },
    { id: "g5l8d", type: "gap", en: "Look! The baby is sleeping.", ar: "بص! البيبي نايم.", q: "Look! The baby ___ sleeping.", choices: ["is", "are", "am", "sleep"], a: 0, why: "The baby مفرد، فبنقول is sleeping. كلمة Look بتقول إن الحاجة بتحصل دلوقتي." },
    { id: "g5l8e", type: "gap", en: "You must wear a seat belt.", ar: "لازم تلبس حزام الأمان.", q: "You ___ wear a seat belt.", choices: ["must", "must to", "musts", "musting"], a: 0, why: "must بييجي بعده الفعل على طول من غير to: must wear." }
  ]}
);
