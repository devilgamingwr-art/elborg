/* البرج · باكج الصف الرابع الابتدائي · Connect 4 (عينة محتوى)
   الملف بيانات بس. تقدر تعدّل أي كلمة أو سؤال من غير ما تلمس الكود.
   كل درس = دور في البرج، وكل دور ٣ أسئلة بتتسحب من أسئلة الدرس.
   أنواع السؤال: en2ar (كلمة إنجليزي → معنى عربي) · ar2en (معنى عربي → كلمة إنجليزي)
                 spell (اختار الكتابة الصحيحة) · gap (جملة فيها فراغ)
   a = ترتيب الإجابة الصح في choices (يبدأ من صفر) · why = الشرح بعد الإجابة */
window.ELBORG_PACKS = window.ELBORG_PACKS || {};
window.ELBORG_PACKS.g4 = {
  id: "g4", name: "الصف الرابع", book: "Connect 4",
  lessons: [
    { id: "g4l1", title: "أدوات المدرسة", en: "School things", items: [
      { id: "g4l1a", type: "en2ar", en: "pen", ar: "قلم", q: "pen", choices: ["قلم", "كتاب", "مسطرة", "شنطة"], a: 0, why: "pen = قلم، الكلمة اللي بنكتب بيها." },
      { id: "g4l1b", type: "ar2en", en: "ruler", ar: "مسطرة", q: "مسطرة", choices: ["book", "ruler", "pen", "bag"], a: 1, why: "المسطرة = ruler، بنرسم بيها خطوط مستقيمة." },
      { id: "g4l1c", type: "spell", en: "pencil", ar: "قلم رصاص", q: "اختار الكتابة الصحيحة لكلمة «قلم رصاص»", choices: ["pensil", "pencil", "pincel", "pencel"], a: 1, why: "pencil هي الكتابة الصح. لاحظ الـ c في النص." },
      { id: "g4l1d", type: "gap", en: "This is a book.", ar: "ده كتاب.", q: "This ___ a book.", choices: ["is", "are", "am", "be"], a: 0, why: "مع This بنستخدم is: This is a book." },
      { id: "g4l1e", type: "gap", en: "I have an orange bag.", ar: "عندي شنطة برتقالي.", q: "I have ___ orange bag.", choices: ["a", "an", "the", "some"], a: 1, why: "بنستخدم an قبل الكلمة اللي بتبدأ بحرف متحرك: an orange bag." }
    ]},
    { id: "g4l2", title: "العيلة", en: "My family", items: [
      { id: "g4l2a", type: "en2ar", en: "mother", ar: "أم", q: "mother", choices: ["أم", "أب", "أخت", "جدة"], a: 0, why: "mother = أم، و father = أب." },
      { id: "g4l2b", type: "ar2en", en: "brother", ar: "أخ", q: "أخ", choices: ["sister", "brother", "father", "grandfather"], a: 1, why: "الأخ = brother، والأخت = sister." },
      { id: "g4l2c", type: "en2ar", en: "grandmother", ar: "جدة", q: "grandmother", choices: ["جدة", "عمة", "خالة", "أخت"], a: 0, why: "grandmother = جدة. بنضيف grand للقرابة الأكبر بجيل." },
      { id: "g4l2d", type: "gap", en: "My father and mother are at home.", ar: "أبويا وأمي في البيت.", q: "My father and mother ___ at home.", choices: ["is", "are", "am", "be"], a: 1, why: "اتنين = جمع، فبنستخدم are." },
      { id: "g4l2e", type: "gap", en: "She is my sister.", ar: "دي أختي.", q: "She ___ my sister.", choices: ["is", "are", "am", "be"], a: 0, why: "She معاها is دايمًا: She is my sister." }
    ]},
    { id: "g4l3", title: "الحيوانات", en: "Animals", items: [
      { id: "g4l3a", type: "en2ar", en: "bird", ar: "طائر", q: "bird", choices: ["طائر", "سمكة", "قطة", "كلب"], a: 0, why: "bird = طائر، والجمع birds." },
      { id: "g4l3b", type: "ar2en", en: "dog", ar: "كلب", q: "كلب", choices: ["cat", "dog", "horse", "fish"], a: 1, why: "الكلب = dog، والقطة = cat." },
      { id: "g4l3c", type: "spell", en: "horse", ar: "حصان", q: "اختار الكتابة الصحيحة لكلمة «حصان»", choices: ["hors", "hourse", "horse", "horss"], a: 2, why: "horse هي الكتابة الصح: h-o-r-s-e." },
      { id: "g4l3d", type: "gap", en: "A cat is small.", ar: "القطة صغيرة.", q: "A cat ___ small.", choices: ["is", "are", "am", "be"], a: 0, why: "A cat مفرد، فبنقول is." },
      { id: "g4l3e", type: "gap", en: "Two cats are in the garden.", ar: "قطتين في الجنينة.", q: "Two ___ are in the garden.", choices: ["cat", "cats", "cates", "cat is"], a: 1, why: "بعد الرقم two بنجمع: two cats." }
    ]},
    { id: "g4l4", title: "الأكل والشرب", en: "Food and drink", items: [
      { id: "g4l4a", type: "en2ar", en: "bread", ar: "عيش", q: "bread", choices: ["عيش", "لبن", "بيض", "أرز"], a: 0, why: "bread = عيش، و milk = لبن." },
      { id: "g4l4b", type: "ar2en", en: "milk", ar: "لبن", q: "لبن", choices: ["bread", "milk", "rice", "egg"], a: 1, why: "اللبن = milk، بنشربه في الفطار." },
      { id: "g4l4c", type: "en2ar", en: "rice", ar: "أرز", q: "rice", choices: ["أرز", "مكرونة", "عيش", "لحمة"], a: 0, why: "rice = أرز." },
      { id: "g4l4d", type: "gap", en: "I drink milk every morning.", ar: "بشرب لبن كل صباح.", q: "I drink ___ every morning.", choices: ["milk", "milks", "a milk", "milk's"], a: 0, why: "milk كلمة ملهاش جمع في الاستخدام العادي: I drink milk." },
      { id: "g4l4e", type: "gap", en: "There are two eggs on the plate.", ar: "في بيضتين في الطبق.", q: "There ___ two eggs on the plate.", choices: ["is", "are", "am", "be"], a: 1, why: "two eggs جمع، فبنستخدم There are." }
    ]}
  ]
};
window.ELBORG_PACKS.g4.lessons.push(
  { id: "g4l5", title: "البيت", en: "My house", items: [
    { id: "g4l5a", type: "en2ar", en: "kitchen", ar: "مطبخ", q: "kitchen", choices: ["مطبخ", "أوضة نوم", "حمام", "جنينة"], a: 0, why: "kitchen = مطبخ، فيه بنطبخ." },
    { id: "g4l5b", type: "ar2en", en: "bathroom", ar: "حمام", q: "حمام", choices: ["bedroom", "bathroom", "kitchen", "garden"], a: 1, why: "الحمام = bathroom، و bedroom = أوضة النوم." },
    { id: "g4l5c", type: "en2ar", en: "garden", ar: "جنينة", q: "garden", choices: ["جنينة", "سطح", "بلكونة", "سلم"], a: 0, why: "garden = جنينة، فيها شجر وزرع." },
    { id: "g4l5d", type: "gap", en: "We cook in the kitchen.", ar: "بنطبخ في المطبخ.", q: "We cook in the ___.", choices: ["kitchen", "bedroom", "garden", "bathroom"], a: 0, why: "الطبخ بيكون في المطبخ = kitchen." },
    { id: "g4l5e", type: "gap", en: "The book is on the desk.", ar: "الكتاب على المكتب.", q: "The book is ___ the desk.", choices: ["on", "in", "at", "to"], a: 0, why: "الحاجة اللي فوق سطح بنقول عليها on: on the desk." }
  ]},
  { id: "g4l6", title: "جسم الإنسان", en: "My body", items: [
    { id: "g4l6a", type: "en2ar", en: "eye", ar: "عين", q: "eye", choices: ["عين", "ودن", "مناخير", "إيد"], a: 0, why: "eye = عين، والجمع eyes." },
    { id: "g4l6b", type: "ar2en", en: "hand", ar: "إيد", q: "إيد", choices: ["head", "hand", "ear", "nose"], a: 1, why: "الإيد = hand، بنكتب بيها." },
    { id: "g4l6c", type: "en2ar", en: "nose", ar: "مناخير", q: "nose", choices: ["مناخير", "بق", "سن", "شعر"], a: 0, why: "nose = مناخير، بنشم بيها." },
    { id: "g4l6d", type: "gap", en: "I have two eyes.", ar: "عندي عينين.", q: "I have two ___.", choices: ["eyes", "eye", "eyies", "eyen"], a: 0, why: "بعد two بنجمع: eye ← eyes." },
    { id: "g4l6e", type: "gap", en: "We hear with our ears.", ar: "بنسمع بوداننا.", q: "We hear with our ___.", choices: ["ears", "eyes", "noses", "hands"], a: 0, why: "السمع بالودن = ears." }
  ]},
  { id: "g4l7", title: "الهدوم", en: "Clothes", items: [
    { id: "g4l7a", type: "en2ar", en: "shoes", ar: "جزمة", q: "shoes", choices: ["جزمة", "شراب", "طاقية", "قميص"], a: 0, why: "shoes = جزمة. الكلمة دايمًا جمع لأنها للرجلين." },
    { id: "g4l7b", type: "ar2en", en: "shirt", ar: "قميص", q: "قميص", choices: ["shoes", "shirt", "hat", "socks"], a: 1, why: "القميص = shirt." },
    { id: "g4l7c", type: "spell", en: "socks", ar: "شراب", q: "اختار الكتابة الصحيحة لكلمة «شراب»", choices: ["soks", "soccs", "socks", "soocks"], a: 2, why: "socks هي الكتابة الصح: s-o-c-k-s." },
    { id: "g4l7d", type: "gap", en: "I wear a red shirt.", ar: "بلبس قميص أحمر.", q: "I wear a red ___.", choices: ["shirt", "shirts", "a shirt", "shirt's"], a: 0, why: "بعد a بنستخدم المفرد: a red shirt." },
    { id: "g4l7e", type: "gap", en: "My shoes are new.", ar: "جزمتي جديدة.", q: "My shoes ___ new.", choices: ["is", "are", "am", "be"], a: 1, why: "shoes جمع، فبنقول are." }
  ]},
  { id: "g4l8", title: "الأفعال اليومية", en: "Everyday actions", items: [
    { id: "g4l8a", type: "en2ar", en: "read", ar: "يقرأ", q: "read", choices: ["يقرأ", "يكتب", "يرسم", "يجري"], a: 0, why: "read = يقرأ، و write = يكتب." },
    { id: "g4l8b", type: "ar2en", en: "write", ar: "يكتب", q: "يكتب", choices: ["read", "write", "draw", "run"], a: 1, why: "يكتب = write." },
    { id: "g4l8c", type: "gap", en: "I go to school every day.", ar: "بروح المدرسة كل يوم.", q: "I ___ to school every day.", choices: ["go", "goes", "going", "went"], a: 0, why: "مع I بنستخدم الفعل بدون إضافة: I go." },
    { id: "g4l8d", type: "gap", en: "He goes to school by bus.", ar: "هو بيروح المدرسة بالأتوبيس.", q: "He ___ to school by bus.", choices: ["go", "goes", "going", "went"], a: 1, why: "مع He بنضيف es: he goes." },
    { id: "g4l8e", type: "gap", en: "I can jump high.", ar: "أنا أقدر أنط عالي.", q: "I can ___ high.", choices: ["jump", "jumps", "jumping", "jumped"], a: 0, why: "بعد can الفعل بيكون بدون إضافات: can jump." }
  ]}
);
