/* البرج — شاشات: البرج، تقريري، المتجر، أنا */
(function () {
  'use strict';
  const E = window.ElBorg;
  const { esc, fmt, go, prof, pack, navHTML, lessonMastery, masteredCount, litCount } = E;

  /* ================= البرج ================= */
  E.register('tower', function (app) {
    const p = prof(), pk = pack(p.packId);
    const floors = pk.lessons.map((l, i) => {
      const lit = !!(p.floors[l.id] && p.floors[l.id].lit);
      const m = lessonMastery(p, l);
      const bricks = l.items.map(it => `<i class="${p.items[it.id] && p.items[it.id].st >= 3 ? 'on' : ''}"></i>`).join('');
      return `<button class="floor ${lit ? 'lit' : ''}" data-lesson="${l.id}">
        <span class="lbl">${i + 1}</span>
        <span class="ftitle">${lit ? '✦ ' : ''}${esc(l.title)}</span>
        <span class="br">${bricks}</span>
      </button>`;
    }).join('');
    app.innerHTML = `
    <div class="top"><div class="who"><b style="font-size:17px">برج ${esc(pk.name)}</b><span>ولّعت ${litCount(p)} من ${pk.lessons.length} ${E.plural(pk.lessons.length, 'دور', 'دورين', 'أدوار', 'دور')}</span></div>
      <div class="chips"><div class="chip amber">✦ <b>${fmt(p.sparks)}</b></div></div></div>
    <div class="pad tiny muted" style="line-height:1.7;margin-bottom:4px">اضغط على أي دور تلعبه. الدور بيتفتح لما تعدّي ٣ أسئلة صح، والشرائط الصغيرة دي الكلمات اللي اتقنتها في الدور.</div>
    <div class="tower"><div class="tower-base"></div>${floors}</div>
    <div class="pad" style="margin-top:16px">
      <div class="row between tiny muted" style="margin-bottom:8px"><span>${esc(pk.book)}</span><span>${masteredCount(p)} كلمة متقنة</span></div>
      <button class="btn ghost" data-switch="1">تغيير الصف</button>
    </div>
    ${navHTML('tower')}`;
    app.querySelectorAll('[data-lesson]').forEach(b => b.onclick = () => E.startClimb(b.dataset.lesson));
    const sw = app.querySelector('[data-switch]');
    if (sw) sw.onclick = () => pickPack();
  });

  function pickPack() {
    const p = prof();
    E.sheet(`<h3>اختار الصف</h3><p>كل صف لوحده. تقدّمك في كل صف بيتحفظ لوحده كمان.</p>
      <div class="list">${E.PACK_ORDER.map(k => { const pk = E.PACKS[k]; return `<button class="btn ${p.packId === k ? 'primary' : ''}" data-pk="${k}"><b>${pk.name}</b><span class="tiny muted">${pk.book}</span></button>`; }).join('')}</div>
      <button class="btn ghost" style="margin-top:10px" data-close="1">إلغاء</button>`);
    document.querySelectorAll('[data-pk]').forEach(b => b.onclick = () => { p.packId = b.dataset.pk; E.save(); E.closeSheet(); E.go('#/tower'); });
    document.querySelector('[data-close]').onclick = E.closeSheet;
  }
  E.pickPack = pickPack;

  /* ================= تقريري ================= */
  E.register('report', function (app) {
    const p = prof(), pk = pack(p.packId);
    const total = pk.lessons.reduce((s, l) => s + l.items.length, 0);
    const m = masteredCount(p);
    const acc = p.stats.answered ? Math.round(p.stats.correct / p.stats.answered * 100) : 0;
    const due = E.dueItems(p);
    const weak = [];
    for (const k in p.items) {
      const s = p.items[k]; if (s.wrong > 0 && s.st < 3) { const f = E.findItem(k); if (f) weak.push({ f, s }); }
    }
    weak.sort((a, b) => (a.s.st - b.s.st) || (b.s.wrong - a.s.wrong));

    const rows = pk.lessons.map((l, i) => {
      const lm = lessonMastery(p, l);
      const pct = Math.round(lm.m / lm.total * 100);
      return `<div class="line">
        <div class="grow"><b style="font-size:13.5px">${i + 1}. ${esc(l.title)}</b>
          <div class="tiny muted en" style="margin-top:2px">${esc(l.en)}</div></div>
        <div style="text-align:left;min-width:96px">
          <div class="tiny ${pct === 100 ? 'muted' : ''}" style="color:${pct === 100 ? 'var(--green)' : 'var(--muted)'}">${lm.m}/${lm.total} متقن</div>
          <div class="xpbar" style="margin-top:5px;height:6px"><i style="width:${pct}%"></i></div>
        </div></div>`;
    }).join('');

    const weakHTML = weak.length ? weak.slice(0, 12).map(w => `<div class="line">
        <div class="grow"><b class="en" style="font-size:14px">${esc(w.f.item.en)}</b>
          <div class="tiny muted">${esc(w.f.item.ar)}</div></div>
        <span class="tag ${w.s.st === 0 ? 'bad' : 'warn'}">${w.s.st === 0 ? 'ضعيفة' : 'بتتحسن'}</span>
      </div>`).join('') : '<p class="tiny muted" style="margin:0">مفيش كلمات ضعيفة دلوقتي.</p>';

    const dueHTML = due.length ? due.slice(0, 10).map(d => {
      const s = p.items[d.item.id];
      return `<div class="line"><div class="grow"><b class="en" style="font-size:14px">${esc(d.item.en)}</b>
        <div class="tiny muted">${esc(d.item.ar)} · ${esc(d.lesson.title)}</div></div>
        <span class="tag warn">مستنية</span></div>`;
    }).join('') : '<p class="tiny muted" style="margin:0">مفيش حاجة مستنية مراجعة.</p>';

    app.innerHTML = `
    <div class="top"><div class="who"><b style="font-size:17px">تقريري</b><span>${esc(p.name)} · ${pk.name}</span></div>
      <div class="chips"><div class="chip teal">${acc}% دقة</div></div></div>
    <div class="pad grid3">
      <div class="stat"><b>${m}</b><span>كلمة متقنة</span></div>
      <div class="stat"><b>${Math.round(m / total * 100)}%</b><span>من المنهج</span></div>
      <div class="stat"><b>${due.length}</b><span>مستنية مراجعة</span></div>
    </div>
    <div class="card"><h3>الدقة</h3>
      <div class="row between tiny muted"><span>${p.stats.correct} صح من ${p.stats.answered}</span><span>${p.stats.runs} ${E.plural(p.stats.runs, 'جولة', 'جولتين', 'جولات', 'جولة')} · ${p.stats.floors} ${E.plural(p.stats.floors, 'دور', 'دورين', 'أدوار', 'دور')}</span></div>
      <div class="xpbar"><i style="width:${acc}%"></i></div>
    </div>
    <div class="card"><h3>درس بدرس</h3>${rows}</div>
    <div class="card"><h3>كلمات ضعيفة</h3><p class="tiny muted" style="margin:0 0 8px">اللي غلطت فيه ولسه مش ثابت. هيرجعلك في المراجعة.</p>${weakHTML}</div>
    <div class="card"><h3>طابور المراجعة</h3><p class="tiny muted" style="margin:0 0 8px">الكلمة الغلط بترجع بكرة، وبعد ما تجاوبها صح بترجع بعد أسبوع. لما تثبت بتخرج من الطابور.</p>${dueHTML}</div>
    <div class="card tight"><h3 style="font-size:13px">إزاي بنحسب الإتقان</h3>
      <p class="tiny muted" style="margin:6px 0 0;line-height:1.8">الكلمة بتوصل «متقنة» بعد ٣ إجابات صح في ٣ أيام مختلفة. الإجابة الصح بترفعها درجة واحدة في اليوم، فمش ينفع تكرر نفس الكلمة ورا بعضها وتخلّصها. الغلط بينزّلها درجة وبيرجّعها للمراجعة بكرة. الإجابة الأسرع من ثانية مش بتتحسب إتقان.</p></div>
    ${navHTML('report')}`;
  });

  /* ================= المتجر ================= */
  E.register('shop', function (app) {
    const p = prof();
    const themes = Object.entries(E.THEMES).map(([k, t]) => {
      const owned = p.owned.theme.includes(k), on = p.theme === k;
      return `<div class="shopitem"><div class="prev" style="background:${t.swatch}"></div>
        <div class="grow"><b style="font-size:14px">${t.name}</b><div class="tiny muted">${k === 'night' ? 'الأصلي' : fmt(t.price) + ' شرارة'}</div></div>
        <button class="pill ${on ? 'on' : ''}" data-theme="${k}" ${!owned && p.sparks < t.price ? 'disabled style="opacity:.5"' : ''}>${on ? 'مختار' : owned ? 'استخدم' : 'اشتري'}</button></div>`;
    }).join('');
    const lans = Object.entries(E.LANTERNS).map(([k, t]) => {
      const owned = p.owned.lantern.includes(k), on = p.lantern === k;
      return `<div class="shopitem"><div class="prev" style="color:${t.color};box-shadow:inset 0 0 18px ${t.color}55">✦</div>
        <div class="grow"><b style="font-size:14px">${t.name}</b><div class="tiny muted">${k === 'amber' ? 'الأصلي' : fmt(t.price) + ' شرارة'}</div></div>
        <button class="pill ${on ? 'on' : ''}" data-lan="${k}" ${!owned && p.sparks < t.price ? 'disabled style="opacity:.5"' : ''}>${on ? 'مختار' : owned ? 'استخدم' : 'اشتري'}</button></div>`;
    }).join('');

    app.innerHTML = `
    <div class="top"><div class="who"><b style="font-size:17px">المتجر</b><span>اللي بتشتريه هنا بيغيّر شكل البرج بس — مفيش حاجة بتتشرى تعدّيك سؤال.</span></div>
      <div class="chips"><div class="chip amber">✦ <b>${fmt(p.sparks)}</b></div></div></div>
    <div class="card"><h3>إزاي بتكسب شرارات</h3>
      <div class="line"><span class="grow">إجابة صح</span><b>+1</b></div>
      <div class="line"><span class="grow">تعدّي دور كامل</span><b>+5</b></div>
      <div class="line"><span class="grow">تحدي اليوم</span><b>+10</b></div>
      <div class="line"><span class="grow">كل زوج صح في الساحة</span><b>+1</b></div>
      <div class="line"><span class="grow">تكسب معركة القواعد</span><b>+8</b></div>
      <div class="line"><span class="grow">كل ٥ صح في النجاة</span><b>+4</b></div>
    </div>
    <div class="card"><h3>ثيمات البرج</h3><div class="list">${themes}</div></div>
    <div class="card"><h3>لون الفانوس</h3><div class="list">${lans}</div></div>
    <div class="pad tiny muted" style="line-height:1.7">الشرارات بتتجمع من اللعب بس. مفيش شرا حقيقي ومفيش إعلانات.</div>
    ${navHTML('shop')}`;

    app.querySelectorAll('[data-theme]').forEach(b => b.onclick = () => {
      const k = b.dataset.theme, t = E.THEMES[k];
      if (p.owned.theme.includes(k)) { p.theme = k; E.applyTheme(p); E.save(); E.toast('اتغيّر الثيم.'); E.route(); }
      else if (p.sparks >= t.price) { p.sparks -= t.price; p.owned.theme.push(k); p.theme = k; E.applyTheme(p); E.save(); E.toast('اشتريت ' + t.name); E.route(); }
      else E.toast('محتاج ' + fmt(t.price - p.sparks) + ' شرارة كمان.');
    });
    app.querySelectorAll('[data-lan]').forEach(b => b.onclick = () => {
      const k = b.dataset.lan, t = E.LANTERNS[k];
      if (p.owned.lantern.includes(k)) { p.lantern = k; E.applyTheme(p); E.save(); E.route(); }
      else if (p.sparks >= t.price) { p.sparks -= t.price; p.owned.lantern.push(k); p.lantern = k; E.applyTheme(p); E.save(); E.toast('اشتريت ' + t.name); E.route(); }
      else E.toast('محتاج ' + fmt(t.price - p.sparks) + ' شرارة كمان.');
    });
  });

  /* ================= أنا ================= */
  E.register('me', function (app) {
    const p = prof();
    const t = E.titleFor(p), li = E.levelInfo(p.xp);
    const ids = Object.keys(E.state.profiles);
    const board = ids.map(id => E.state.profiles[id]).sort((a, b) => (masteredCount(b) - masteredCount(a)) || (b.xp - a.xp));
    const boardHTML = board.map((q, i) => `<div class="rank ${q.id === p.id ? 'me' : ''}">
      <div class="medal">${i + 1}</div><div class="sigil" style="width:32px;height:32px;font-size:15px;border-radius:9px">${q.sigil}</div>
      <div class="grow"><b style="font-size:13.5px">${esc(q.name)}</b><div class="tiny muted">${masteredCount(q)} متقن · <bdi dir="ltr">${fmt(q.xp)} XP</bdi></div></div>
      ${q.id === p.id ? '<span class="tag ok">أنت</span>' : ''}</div>`).join('');
    const achs = E.ACHS.map(a => `<div class="ach ${p.ach[a.id] ? 'got' : ''}"><div class="ic">${a.ic}</div>
      <div class="grow"><b>${a.name}</b><span>${a.desc}</span></div>${p.ach[a.id] ? '<span class="tag ok">✓</span>' : ''}</div>`).join('');

    app.innerHTML = `
    <div class="top"><div class="sigil lg">${p.sigil}</div>
      <div class="who"><b style="font-size:18px">${esc(p.name)}</b><span>${t.cur.name} · المستوى ${li.level}</span></div></div>
    <div class="card">
      <div class="row between tiny muted"><span>الرتبة الجاية: ${t.next ? t.next.name : 'وصلت الأخير'}</span><span>${t.next ? 'فاضل ' + Math.max(0, t.next.at - t.m) + ' ' + E.plural(Math.max(0, t.next.at - t.m), 'كلمة', 'كلمتين', 'كلمات', 'كلمة') : ''}</span></div>
      <div class="xpbar"><i style="width:${t.next ? Math.min(100, Math.round((t.m - t.cur.at) / (t.next.at - t.cur.at) * 100)) : 100}%"></i></div>
      <div class="tiny muted" style="margin-top:8px">الرتبة بتتحسب بعدد الكلمات المتقنة، مش بعدد الساعات.</div>
    </div>
    <div class="card"><h3>أرقامي</h3>
      <div class="grid3">
        <div class="stat"><b>${p.stats.bestCombo}</b><span>أطول سلسلة صح</span></div>
        <div class="stat"><b>${p.streak.best}</b><span>أطول ستريك</span></div>
        <div class="stat"><b>${p.stats.bestSurvival}</b><span>رقم النجاة</span></div>
      </div>
      <div class="grid3" style="margin-top:8px">
        <div class="stat"><b>${p.stats.bestArena}</b><span>أحسن ساحة</span></div>
        <div class="stat"><b>${p.stats.floors}</b><span>دور خلصته</span></div>
        <div class="stat"><b>${p.streak.freezes}</b><span>أيام سماح</span></div>
      </div>
      <p class="tiny muted" style="margin:10px 0 0;line-height:1.7">الستريك بيسامح: لو غبت يوم، يوم السماح بيتصرف بدالك ولسه الستريك شغال. بتكسب يوم سماح كل ٧ أيام متتابعة.</p>
    </div>
    <div class="card"><h3>الشارات (${Object.keys(p.ach).length}/${E.ACHS.length})</h3><div class="list">${achs}</div></div>
    <div class="card"><h3>ترتيب الجهاز</h3><p class="tiny muted" style="margin:0 0 8px">الترتيب بالكلمات المتقنة، مش بالخبرة.</p><div class="list">${boardHTML}</div>
      <button class="btn ghost" style="margin-top:10px" data-add="1">أضف بروفايل تاني</button>
    </div>
    <div class="card"><h3>أدوات التجربة</h3>
      <div class="list">
        <button class="btn" data-demo="1">املأ البروفايل ده بتقدّم تجريبي</button>
        <button class="btn" data-ff="1">قدّم الوقت يوم (لتجربة المراجعة)</button>
        <button class="btn danger" data-reset="1">صفّر البروفايل ده</button>
        <button class="btn danger" data-del="1">امسح البروفايل ده خالص</button>
      </div>
      <p class="tiny muted" style="margin:10px 0 0;line-height:1.7">«صفّر» بيرجّع التقدّم من الأول ويسيب البروفايل. «امسح» بيشيله من الجهاز.</p>
    </div>
    <div class="pad tiny muted center" style="padding-bottom:20px">البرج · نسخة تجريبية 0.9 · كل البيانات على الجهاز بس</div>
    ${navHTML('me')}`;

    app.querySelector('[data-add]').onclick = () => {
      E.sheet(`<h3>بروفايل جديد</h3><p>كل طفل يبقى له بروفايل لوحده على نفس الموبايل.</p>
        <input id="nn" maxlength="14" placeholder="الاسم" style="width:100%;padding:13px;border-radius:12px;background:var(--panel2);border:1px solid var(--line);color:var(--text);font-size:16px;font-family:inherit">
        <div class="wrap" style="margin:12px 0">${E.SIGILS.map((s, i) => `<button class="btn sm ${i === 0 ? 'primary' : ''}" data-sg="${s}" style="width:42px;height:42px;padding:0">${s}</button>`).join('')}</div>
        <button class="btn primary" id="mk">اعمل البروفايل</button>`);
      let sg = E.SIGILS[0];
      document.querySelectorAll('[data-sg]').forEach(b => b.onclick = () => { sg = b.dataset.sg; document.querySelectorAll('[data-sg]').forEach(x => x.classList.remove('primary')); b.classList.add('primary'); });
      document.querySelector('#mk').onclick = () => {
        const name = (document.querySelector('#nn').value || '').trim() || 'لاعب';
        const curPack = prof().packId;
        const np = E.state.profiles; const id = 'p' + Date.now().toString(36);
        np[id] = { id, name, sigil: sg, packId: curPack, createdAt: Date.now(), xp: 0, sparks: 0, earnedSparks: 0,
          items: {}, floors: {}, stats: { answered: 0, correct: 0, runs: 0, floors: 0, bestCombo: 0, combo: 0, bestSurvival: 0, bestArena: 0, battlesWon: 0, perfectFloors: 0, dailyDone: '', dailyStreak: 0 },
          streak: { n: 0, best: 0, last: '', freezes: 1 }, ach: {}, owned: { theme: ['night'], lantern: ['amber'] }, theme: 'night', lantern: 'amber' };
        E.state.activeId = id; E.save(); E.closeSheet(); E.applyTheme(np[id]); E.go('#/home'); E.toast('أهلاً ' + name);
      };
    };
    app.querySelector('[data-demo]').onclick = () => confirmSheet('تقدّم تجريبي؟', 'هيتملى البروفايل ده بتقدّم جاهز (XP وكلمات متقنة ومراجعات مستنية) عشان تشوف التقرير والمتجر شغالين. تقدّمك الحالي هيتغيّر.', 'املأ', () => E.seedDemo());
    app.querySelector('[data-ff]').onclick = () => { E.fastForward(1); };
    app.querySelector('[data-reset]').onclick = () => confirmSheet('تصفير البروفايل؟', 'هيرجع XP وكل الكلمات من الأول. البروفايل نفسه بيفضل.', 'صفّر', () => E.resetProfile());
    app.querySelector('[data-del]').onclick = () => confirmSheet('مسح البروفايل؟', 'هيتشال من الجهاز خالص ومش هينفع ترجّعه.', 'امسح', () => E.deleteProfile());
  });

  function confirmSheet(title, body, ok, fn) {
    E.sheet(`<h3>${title}</h3><p>${body}</p><button class="btn danger" id="yes">${ok}</button>
      <button class="btn ghost" style="margin-top:8px" id="no">رجوع</button>`);
    document.querySelector('#yes').onclick = () => { E.closeSheet(); fn(); };
    document.querySelector('#no').onclick = E.closeSheet;
  }
  E.confirmSheet = confirmSheet;
})();
