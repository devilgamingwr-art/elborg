/* البرج — المحرك الأساسي: الحفظ، البروفايلات، الخبرة، الإتقان، الشارات، الشاشات */
(function () {
  'use strict';
  const DAY = 86400000, HOUR = 3600000;
  const KEY = 'elborg.v1';
  const MASTERED = 3;
  const DUE_AFTER = [DAY, DAY, 7 * DAY, 30 * DAY]; // بعد ما المستوى يوصل 1 / 2 / 3
  const MIN_THINK_MS = 1200; // أسرع من كده مش بنحسبها إتقان

  const PACKS = window.ELBORG_PACKS || {};
  const PACK_ORDER = ['g4', 'g5', 'g6', 'p1'];

  const TITLES = [
    { at: 0, name: 'واقف عند الباب' }, { at: 5, name: 'طالع السلم' },
    { at: 15, name: 'حامل الفانوس' }, { at: 30, name: 'باني البرج' },
    { at: 50, name: 'حكيم البرج' }, { at: 80, name: 'سيد البرج' }
  ];
  const THEMES = {
    night: { name: 'ليل البرج', price: 0, swatch: '#0a0f1e' },
    desert: { name: 'رمل الغروب', price: 400, swatch: '#251a14' },
    emerald: { name: 'زمرد', price: 700, swatch: '#0f231d' },
    dawn: { name: 'فجر', price: 1200, swatch: '#faf7f1' }
  };
  const LANTERNS = {
    amber: { name: 'فانوس عسلي', price: 0, color: '#f6b445' },
    teal: { name: 'فانوس فيروزي', price: 250, color: '#37c8b4' },
    rose: { name: 'فانوس وردي', price: 450, color: '#e0648a' }
  };
  const SIGILS = ['✦', '◆', '▲', '◉', '❖', '⬟'];

  const ACHS = [
    { id: 'first', ic: '✦', name: 'أول فانوس', desc: 'ولّعت أول دور في البرج', test: p => litCount(p) >= 1 },
    { id: 'm10', ic: '◈', name: '١٠ كلمات', desc: 'اتقنت ١٠ كلمات', test: p => masteredCount(p) >= 10 },
    { id: 'm25', ic: '◈', name: '٢٥ كلمة', desc: 'اتقنت ٢٥ كلمة', test: p => masteredCount(p) >= 25 },
    { id: 'm50', ic: '❖', name: '٥٠ كلمة', desc: 'اتقنت ٥٠ كلمة', test: p => masteredCount(p) >= 50 },
    { id: 'tower', ic: '▲', name: 'برج كامل', desc: 'ولّعت كل أدوار الباكج', test: p => { const pk = PACKS[p.packId]; return pk && litCount(p) >= pk.lessons.length; } },
    { id: 'streak7', ic: '☀', name: 'أسبوع كامل', desc: '٧ أيام متتابعة', test: p => p.streak.best >= 7 },
    { id: 'acc20', ic: '◎', name: 'دقيق', desc: '٢٠ إجابة صح ورا بعض', test: p => p.stats.bestCombo >= 20 },
    { id: 'surv15', ic: '⚡', name: 'ملك النجاة', desc: '١٥ إجابة صح في النجاة', test: p => p.stats.bestSurvival >= 15 },
    { id: 'boss', ic: '⚔', name: 'قاهر الحارس', desc: 'كسبت معركة قواعد', test: p => p.stats.battlesWon >= 1 },
    { id: 'arena', ic: '⬢', name: 'سريع اليد', desc: '٨ أزواج في الساحة', test: p => p.stats.bestArena >= 8 }
  ];

  /* ---------------- تخزين ---------------- */
  const blank = () => ({ version: 1, profiles: {}, activeId: null, lastRoute: '#/home' });
  let S = blank();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) { const d = JSON.parse(raw); if (d && d.profiles) S = Object.assign(blank(), d); }
    } catch (e) { console.warn('storage read failed', e); }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { toast('مش قادر أحفظ على الجهاز. المساحة ممكن تكون مليانة.'); }
  }
  function prof() { return S.profiles[S.activeId] || null; }
  function todayKey(d) {
    const t = d || new Date();
    return t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
  }
  function dayDiff(a, b) {
    const A = new Date(a + 'T00:00:00'), B = new Date(b + 'T00:00:00');
    return Math.round((B - A) / DAY);
  }

  function newProfile(name, sigil, packId) {
    const id = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const p = {
      id, name, sigil: sigil || '✦', packId: packId || 'g4',
      createdAt: Date.now(), xp: 0, sparks: 0, earnedSparks: 0,
      items: {}, floors: {},
      stats: { answered: 0, correct: 0, runs: 0, floors: 0, bestCombo: 0, combo: 0, bestSurvival: 0, bestArena: 0, battlesWon: 0, perfectFloors: 0, dailyDone: '', dailyStreak: 0 },
      streak: { n: 0, best: 0, last: '', freezes: 1 },
      ach: {}, owned: { theme: ['night'], lantern: ['amber'] },
      theme: 'night', lantern: 'amber'
    };
    S.profiles[id] = p; S.activeId = id; save();
    return p;
  }

  /* ---------------- المحتوى ---------------- */
  function pack(id) { return PACKS[id || (prof() && prof().packId)]; }
  function lesson(id) {
    const pk = pack(); if (!pk) return null;
    return pk.lessons.find(l => l.id === id) || null;
  }
  function allItems(pk) {
    const out = [];
    (pk || pack()).lessons.forEach(l => l.items.forEach(i => out.push({ item: i, lesson: l })));
    return out;
  }
  function findItem(id) {
    for (const l of pack().lessons) { const i = l.items.find(x => x.id === id); if (i) return { item: i, lesson: l }; }
    return null;
  }

  /* ---------------- الإتقان والخبرة ---------------- */
  function itemState(p, id) {
    return p.items[id] || (p.items[id] = { st: 0, seen: 0, right: 0, wrong: 0, last: 0, due: 0, lapses: 0 });
  }
  function isDue(p, id) { const s = p.items[id]; return !!s && s.due > 0 && s.due <= Date.now(); }
  function dueItems(p) {
    return allItems(pack(p.packId)).filter(x => isDue(p, x.item.id))
      .sort((a, b) => p.items[a.item.id].due - p.items[b.item.id].due);
  }
  function masteredCount(p) {
    let n = 0; for (const k in p.items) if (p.items[k].st >= MASTERED) n++;
    return n;
  }
  function litCount(p) { let n = 0; for (const k in p.floors) if (p.floors[k].lit) n++; return n; }
  function lessonMastery(p, l) {
    let m = 0; l.items.forEach(i => { const s = p.items[i.id]; if (s && s.st >= MASTERED) m++; });
    return { m, total: l.items.length };
  }

  function answerItem(item, correct, ms) {
    const p = prof(); const s = itemState(p, item.id);
    const now = Date.now();
    const wasDue = s.due > 0 && s.due <= now;
    const fresh = s.last === 0;
    const spaced = fresh || (now - s.last) >= 20 * HOUR;
    const tooFast = ms < MIN_THINK_MS;
    let xp = 0, sparks = 0, up = false, reason = '';

    s.seen++; s.last = now;
    p.stats.answered++;
    if (correct) {
      s.right++;
      p.stats.correct++;
      p.stats.combo++;
      if (p.stats.combo > p.stats.bestCombo) p.stats.bestCombo = p.stats.combo;
      xp = wasDue ? 15 : 10; sparks = 1;
      if (s.st < MASTERED && spaced && !tooFast) { s.st++; up = true; }
      else if (tooFast) reason = 'fast';
      else if (!spaced) reason = 'same-day';
      s.due = now + DUE_AFTER[Math.min(s.st, 3)];
      if (up && s.st >= MASTERED) { xp += 20; }
    } else {
      s.wrong++; s.lapses++; s.st = Math.max(0, s.st - 1);
      p.stats.combo = 0;
      s.due = now + DAY;
    }
    p.xp += xp; p.sparks += sparks; p.earnedSparks += sparks;
    return { xp, sparks, up, reason, wasDue, st: s.st, due: s.due, mastered: s.st >= MASTERED };
  }

  function levelInfo(xp) {
    let L = 1, cum = 0, need = 100;
    while (true) {
      need = Math.round(100 * Math.pow(L, 1.35) / 10) * 10;
      if (xp < cum + need) break;
      cum += need; L++;
      if (L > 60) break;
    }
    return { level: L, into: xp - cum, need, cum, pct: Math.min(100, Math.round((xp - cum) / need * 100)) };
  }

  function touchStreak(p) {
    const t = todayKey(); const st = p.streak;
    if (st.last === t) return false;
    if (!st.last) { st.n = 1; }
    else {
      const d = dayDiff(st.last, t);
      if (d === 1) st.n++;
      else if (d === 2 && st.freezes > 0) { st.freezes--; st.n++; toast('استخدمت يوم سماح — الستريك كمل.'); }
      else st.n = 1;
    }
    st.last = t;
    if (st.n > st.best) st.best = st.n;
    if (st.n > 0 && st.n % 7 === 0 && st.freezes < 2) st.freezes++;
    return true;
  }

  function checkAch() {
    const p = prof(); const got = [];
    ACHS.forEach(a => { if (!p.ach[a.id] && a.test(p)) { p.ach[a.id] = Date.now(); got.push(a); } });
    return got;
  }

  function titleFor(p) {
    const m = masteredCount(p); let cur = TITLES[0], next = null;
    TITLES.forEach((t, i) => { if (m >= t.at) { cur = t; next = TITLES[i + 1] || null; } });
    return { cur, next, m };
  }

  /* ---------------- مساعدات واجهة ---------------- */

  const ICONS = {
    home: '<path d="M3 10.5 10 4l7 6.5V17a1 1 0 0 1-1 1h-4v-5H8v5H4a1 1 0 0 1-1-1z"/>',
    tower: '<path d="M7 17V6l3-3 3 3v11M5 17h10M9 9h2M9 12h2"/>',
    report: '<path d="M4 16V9M8 16V5M12 16v-4M16 16V7"/>',
    shop: '<path d="M4 7h12l-1 10H5zM7 7V5a3 3 0 0 1 6 0v2"/>',
    me: '<circle cx="10" cy="7" r="3"/><path d="M4 17c0-3 3-5 6-5s6 2 6 5"/>',
    daily: '<circle cx="10" cy="10" r="3.2"/><path d="M10 2.5v1.8M10 15.7v1.8M2.5 10h1.8M15.7 10h1.8M4.7 4.7l1.3 1.3M14 14l1.3 1.3M15.3 4.7 14 6M6 14l-1.3 1.3"/>',
    review: '<path d="M16.5 10a6.5 6.5 0 1 1-2.2-4.9M16.5 3.2v3.6h-3.6"/>',
    survival: '<path d="M11 2 5 11h3.6L8 18l6-9h-3.6z"/>',
    arena: '<rect x="3" y="3" width="5.5" height="5.5" rx="1"/><rect x="11.5" y="3" width="5.5" height="5.5" rx="1"/><rect x="3" y="11.5" width="5.5" height="5.5" rx="1"/><rect x="11.5" y="11.5" width="5.5" height="5.5" rx="1"/>',
    battle: '<path d="M3 17 17 3M13 3h4v4M17 17 3 3M3 13v4h4"/>',
    close: '<path d="M5 5l10 10M15 5L5 15"/>',
    flame: '<path d="M10 2c3 4 5 5 5 8a5 5 0 0 1-10 0c0-2 1-3 2-4 0 1 1 2 2 2 0-2 1-4 1-6z"/>'
  };
  function icon(n, sz) { return '<svg viewBox="0 0 20 20" width="' + (sz || 18) + '" height="' + (sz || 18) + '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + ICONS[n] + '</svg>'; }
  function mix(s) {
    return esc(s).replace(/[A-Za-z][A-Za-z0-9'\u2019\-]*(?:[ ][A-Za-z][A-Za-z0-9'\u2019\-]*)*/g, m => '<bdi dir="ltr" class="en-in">' + m + '</bdi>');
  }
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const isEn = s => /^[A-Za-z0-9\s'’\-.,!?]+$/.test(String(s));
  const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  function plural(n, one, two, few, many) {
    if (n === 1) return one; if (n === 2) return two;
    if (n >= 3 && n <= 10) return few; return many;
  }
  function lang(s) { return isEn(s) ? '<span class="en">' + esc(s) + '</span>' : esc(s); }

  let toastT = null;
  function toast(msg) {
    const el = $('#toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2400);
  }
  function sheet(html) {
    $('#sheet-body').innerHTML = html; $('#sheet').hidden = false;
    $('#sheet').onclick = e => { if (e.target.id === 'sheet') closeSheet(); };
  }
  function closeSheet() { $('#sheet').hidden = true; $('#sheet-body').innerHTML = ''; }

  function applyTheme(p) {
    document.documentElement.setAttribute('data-theme', p.theme || 'night');
    const lan = LANTERNS[p.lantern || 'amber'];
    document.documentElement.style.setProperty('--amber', lan.color);
    document.documentElement.style.setProperty('--glow', lan.color + '66');
  }

  /* ---------------- التوجيه ---------------- */
  const ROUTES = {};
  let currentRoute = '';
  function go(hash, replace) {
    if (location.hash === hash) { route(); return; }
    if (replace) location.replace(hash); else location.hash = hash;
  }
  function route() {
    const h = (location.hash || '#/home').split('?')[0];
    if (h !== currentRoute) { currentRoute = h; S.lastRoute = h; save(); }
    if (!prof() && h !== '#/start') { go('#/start', true); return; }
    const name = h.replace('#/', '');
    const fn = ROUTES[name] || ROUTES.home;
    const app = $('#app'); app.className = 'app' + (name === 'home' || name === 'tower' || name === 'report' || name === 'shop' || name === 'me' ? '' : ' no-nav');
    fn(app);
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  function navHTML(active) {
    const it = [['home', 'الرئيسية'], ['tower', 'البرج'], ['report', 'تقريري'], ['shop', 'المتجر'], ['me', 'أنا']];
    return '<nav class="nav"><div class="nav-in">' + it.map(([k, t]) =>
      `<a href="#/${k}" class="${active === k ? 'on' : ''}"><span class="ic">${icon(k)}</span><span>${t}</span></a>`).join('') + '</div></nav>';
  }

  /* ---------------- شاشة البداية ---------------- */
  ROUTES.start = function (app) {
    app.className = 'app no-nav';
    app.innerHTML = `
    <div style="padding:26px 20px 8px;text-align:center">
      <div class="moon" style="position:static;margin:0 auto 14px;width:46px;height:46px"></div>
      <h1 style="font-size:34px;letter-spacing:-1px">البرج</h1>
      <p class="muted" style="margin:8px 0 0;font-size:14px;line-height:1.7">كل دور درس من كتابك.<br>جاوب ٣ أسئلة، ولّع فانوس، واطلع فوق.</p>
    </div>
    <div class="card">
      <h3>ابدأ ببروفايل جديد</h3>
      <p class="tiny muted" style="margin:0 0 12px;line-height:1.7">مفيش حساب ومفيش إيميل. كل حاجة بتتحفظ على الجهاز بس.</p>
      <label class="tiny muted">الاسم</label>
      <input id="pname" maxlength="14" placeholder="اكتب اسمك" style="width:100%;margin:6px 0 14px;padding:13px;border-radius:12px;background:var(--panel2);border:1px solid var(--line);color:var(--text);font-size:16px;font-family:inherit">
      <label class="tiny muted">علامتك</label>
      <div class="wrap six" id="sigils" style="margin:8px 0 16px">${SIGILS.map((s, i) => `<button class="btn sm ${i === 0 ? 'primary' : ''}" data-sig="${s}" style="width:44px;height:44px;padding:0;font-size:18px">${s}</button>`).join('')}</div>
      <label class="tiny muted">صفّك</label>
      <div class="list" style="margin:8px 0 16px">${PACK_ORDER.map((k, i) => { const p = PACKS[k]; return `<button class="btn ${i === 0 ? 'teal' : ''}" data-pack="${k}"><b>${p.name}</b><span class="tiny muted" style="margin-inline-start:6px">${p.book}</span></button>`; }).join('')}</div>
      <button class="btn primary" id="createBtn">يلا نطلع</button>
    </div>`;
    let sig = SIGILS[0], pk = PACK_ORDER[0];
    app.querySelectorAll('[data-sig]').forEach(b => b.onclick = () => {
      sig = b.dataset.sig; app.querySelectorAll('[data-sig]').forEach(x => x.classList.remove('primary')); b.classList.add('primary');
    });
    app.querySelectorAll('[data-pack]').forEach(b => b.onclick = () => {
      pk = b.dataset.pack; app.querySelectorAll('[data-pack]').forEach(x => x.classList.remove('teal')); b.classList.add('teal');
    });
    $('#createBtn').onclick = () => {
      const name = ($('#pname').value || '').trim() || 'لاعب';
      newProfile(name, sig, pk); applyTheme(prof()); go('#/home');
    };
  };

  /* ---------------- الرئيسية ---------------- */
  ROUTES.home = function (app) {
    const p = prof(), pk = pack(p.packId), li = levelInfo(p.xp), t = titleFor(p);
    const nextLesson = pk.lessons.find(l => !(p.floors[l.id] && p.floors[l.id].lit)) || pk.lessons[0];
    const due = dueItems(p).length;
    const dailyDone = p.stats.dailyDone === todayKey();
    app.innerHTML = `
    <div class="top">
      <div class="sigil">${p.sigil}</div>
      <div class="who"><b>${esc(p.name)}</b><span>${t.cur.name} · ${pk.name}</span></div>
      <div class="chips">
        <div class="chip amber">${icon('flame', 14)}<b>${p.streak.n}</b></div>
        <div class="chip teal">✦ <b>${fmt(p.sparks)}</b></div>
      </div>
    </div>
    <div class="card">
      <div class="row between"><span class="tiny muted">المستوى ${li.level}</span><span class="tiny muted" dir="ltr">${fmt(li.into)} / ${fmt(li.need)} XP</span></div>
      <div class="xpbar"><i style="width:${li.pct}%"></i></div>
      <div class="row between" style="margin-top:10px">
        <span class="tiny muted">إجمالي <bdi dir="ltr">${fmt(p.xp)} XP</bdi></span>
        <span class="tiny muted">${masteredCount(p)} كلمة متقنة</span>
      </div>
    </div>
    <div class="card" style="background:linear-gradient(160deg,var(--panel2),var(--panel))">
      <div class="row between" style="margin-bottom:6px"><h3 style="margin:0">الدور الجاي</h3><span class="tag">${p.floors[nextLesson.id] && p.floors[nextLesson.id].lit ? 'اتفتح' : 'لسه'}</span></div>
      <p style="margin:0 0 12px;font-size:14px">${esc(nextLesson.title)} <span class="muted tiny en">${esc(nextLesson.en)}</span></p>
      <button class="btn primary" data-act="climb" data-lesson="${nextLesson.id}">اطلع الدور ده</button>
    </div>
    <div class="pad grid2">
      <button class="btn mode" data-act="daily"><span class="mic">${icon('daily')}</span><span>تحدي اليوم</span>${dailyDone ? '<span class="tag ok">خلص</span>' : '<span class="tag warn">جديد</span>'}</button>
      <button class="btn mode" data-act="review"><span class="mic">${icon('review')}</span><span>المراجعة</span>${due ? `<span class="tag warn">${due}</span>` : '<span class="tag">فاضية</span>'}</button>
      <button class="btn mode" data-act="survival"><span class="mic">${icon('survival')}</span><span>النجاة</span></button>
      <button class="btn mode" data-act="arena"><span class="mic">${icon('arena')}</span><span>ساحة الكلمات</span></button>
      <button class="btn mode" data-act="battle"><span class="mic">${icon('battle')}</span><span>معركة القواعد</span></button>
      <button class="btn mode" data-act="report"><span class="mic">${icon('report')}</span><span>تقريري</span></button>
    </div>
    ${due ? `<div class="card tight" style="border-color:rgba(246,180,69,.4)"><div class="row between"><div><b style="font-size:14px">${due} ${plural(due, 'كلمة مستنية مراجعة', 'كلمتين مستنيين مراجعة', 'كلمات مستنية مراجعة', 'كلمة مستنية مراجعة')}</b><div class="tiny muted" style="margin-top:3px">اللي غلطت فيه بيرجعلك بكرة وبعد أسبوع لحد ما يثبت.</div></div><button class="btn sm primary" data-act="review">راجع</button></div></div>` : ''}
    ${navHTML('home')}`;
    bindHome(app);
  };

  function bindHome(app) {
    app.querySelectorAll('[data-act]').forEach(b => b.onclick = () => {
      const a = b.dataset.act;
      if (a === 'climb') window.ElBorg.startClimb(b.dataset.lesson);
      else if (a === 'daily') window.ElBorg.startDaily();
      else if (a === 'review') window.ElBorg.startReview();
      else if (a === 'survival') window.ElBorg.startSurvival();
      else if (a === 'arena') window.ElBorg.startArena();
      else if (a === 'battle') window.ElBorg.startBattle();
      else if (a === 'report') go('#/report');
    });
  }

  window.ElBorg = {
    get state() { return S; }, prof, save, pack, lesson, allItems, findItem, itemState, isDue, dueItems,
    masteredCount, litCount, lessonMastery, answerItem, levelInfo, touchStreak, checkAch, titleFor,
    toast, sheet, closeSheet, go, route, applyTheme, icon, mix, ICONS, plural, register: function (n, f) { ROUTES[n] = f; }, esc, lang, isEn, fmt, navHTML, bindHome,
    PACKS, PACK_ORDER, THEMES, LANTERNS, SIGILS, ACHS, MASTERED, DAY, todayKey, dayDiff, levelFromXp: levelInfo,
    resetProfile, deleteProfile, fastForward, seedDemo,
    start: function () { load(); if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(function(){}); const p = prof(); if (p) applyTheme(p); route(); }
  };

  /* ---------------- أدوات التجربة ---------------- */
  function resetProfile() {
    const p = prof();
    const fresh = newProfile(p.name, p.sigil, p.packId);
    fresh.owned = p.owned; fresh.theme = p.theme; fresh.lantern = p.lantern;
    delete S.profiles[p.id]; S.activeId = fresh.id; save(); go('#/home'); toast('البروفايل رجع من الأول.');
  }
  function deleteProfile() {
    const p = prof(); delete S.profiles[p.id];
    const rest = Object.keys(S.profiles);
    S.activeId = rest.length ? rest[0] : null; save();
    go(S.activeId ? '#/home' : '#/start');
  }
  function fastForward(days) {
    const p = prof(); const shift = days * DAY;
    for (const k in p.items) { if (p.items[k].due) p.items[k].due -= shift; if (p.items[k].last) p.items[k].last -= shift; }
    if (p.streak.last) { const d = new Date(p.streak.last + 'T00:00:00'); d.setDate(d.getDate() - days); p.streak.last = todayKey(d); }
    save(); go('#/home'); toast('قدّمت الوقت ' + days + ' يوم.');
  }
  function seedDemo() {
    const p = prof(); const pk = pack(p.packId); let n = 0;
    pk.lessons.forEach((l, li) => {
      l.items.forEach((it, ii) => {
        const s = itemState(p, it.id);
        if (li < 2) { s.st = 3; s.seen = 4; s.right = 4; s.last = Date.now() - (3 + ii) * DAY; s.due = Date.now() + 20 * DAY; n++; }
        else if (li === 2) { s.st = 2; s.seen = 3; s.right = 2; s.wrong = 1; s.last = Date.now() - 2 * DAY; s.due = Date.now() - DAY; }
        else if (li === 3 && ii < 3) { s.st = 1; s.seen = 2; s.right = 1; s.wrong = 1; s.last = Date.now() - 8 * DAY; s.due = Date.now() - 2 * DAY; }
      });
      if (li < 2) p.floors[l.id] = { lit: true, at: Date.now() - 3 * DAY };
    });
    p.xp = 1420; p.sparks = 260; p.earnedSparks = 520;
    p.stats.answered = 68; p.stats.correct = 51; p.stats.bestCombo = 9; p.stats.floors = 2; p.stats.runs = 5;
    p.streak = { n: 4, best: 4, last: todayKey(), freezes: 1 };
    checkAch(); save(); go('#/home'); toast('بروفايل تجريبي جاهز.');
  }
})();
