/* البرج — أوضاع اللعب: التسلّق، تحدي اليوم، المراجعة، النجاة، الساحة، معركة القواعد */
(function () {
  'use strict';
  const E = window.ElBorg;
  const { esc, fmt, prof, pack, go, toast } = E;
  const app = () => document.getElementById('app');
  const wait = ms => new Promise(r => setTimeout(r, ms));

  /* ---------- سحب الأسئلة ---------- */
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function pickForLesson(p, l, n, exclude) {
    const now = Date.now();
    const scored = l.items.filter(it => !exclude || !exclude.includes(it.id)).map(it => {
      const s = p.items[it.id];
      let score = 0;
      if (!s) score += 100;                       // جديد
      else {
        if (s.due && s.due <= now) score += 200;  // مستني مراجعة
        score += (3 - s.st) * 20;                 // الأضعف الأول
        score += Math.max(0, 30 - s.seen * 5);
        if (s.wrong > s.right) score += 15;
      }
      return { it, score: score + Math.random() * 25 };
    });
    return scored.sort((a, b) => b.score - a.score).slice(0, n).map(x => x.it);
  }
  function promptFor(it) {
    if (it.type === 'en2ar') return { main: '<span class="en">' + esc(it.en) + '</span>', sub: 'يعني إيه بالعربي؟' };
    if (it.type === 'ar2en') return { main: esc(it.ar), sub: 'بالإنجليزي إيه؟' };
    if (it.type === 'spell') return { main: esc(it.q), sub: 'اختار الكتابة الصحيحة' };
    return { main: '<span dir="ltr" class="en-line">' + esc(it.q).replace('___', '<span class="blank">___</span>') + '</span>', sub: 'اختار اللي يكمّل الجملة' };
  }
  function optsAreEnglish(it) { return it.type === 'ar2en' || it.type === 'gap' || it.type === 'spell'; }
  function whyWrong(it, choice) {
    const w = it.choices[choice] || '', low = w.toLowerCase();
    if (it.type === 'spell') return '«' + w + '» كتابة غلط للكلمة.';
    if (it.type === 'en2ar') return '«' + w + '» مش معنى «' + it.en + '».';
    if (it.type === 'ar2en') return '«' + w + '» مش الترجمة الصح لـ «' + it.ar + '».';
    if (/ing$/.test(low)) return '«' + w + '» شكل مستمر، ولازم قبله is/are/am أو يجي بعد like.';
    if (/(went|sent|had|did|was|were)$/.test(low)) return '«' + w + '» ماضي، والجملة هنا مش في الماضي.';
    if (/ed$/.test(low)) return '«' + w + '» ماضي بـ ed، والجملة هنا مش في الماضي.';
    if (/^an$/.test(low)) return '«an» بتيجي قبل الكلمة اللي تبدأ بحرف متحرك بس.';
    if (/^a$/.test(low)) return '«a» بتيجي قبل الكلمة اللي تبدأ بحرف ساكن بس.';
    if (/^the$/.test(low)) return '«the» للحاجة المعروفة، والجملة هنا بتتكلم عن حاجة عامة.';
    if (/^am$/.test(low)) return '«am» بتيجي مع I بس.';
    if (/^be$/.test(low)) return '«be» مش بتستخدم لوحدها في المضارع.';
    if (/^much$/.test(low)) return '«much» للأسماء اللي مش بتتعد، والاسم هنا بيتعد.';
    if (/^many$/.test(low)) return '«many» للأسماء اللي بتتعد، والاسم هنا مش بيتعد.';
    if (/est$/.test(low)) return '«' + w + '» تفضيل، وبيحتاج the قبلها.';
    if (/er$/.test(low)) return '«' + w + '» مقارنة بين اتنين، وبيحتاج than بعدها.';
    if (/(goes|has|does|sends|wakes|works|plays|reads|visits|travels|becomes|protects)$/.test(low)) return '«' + w + '» بتاخد s مع he/she/it، والفاعل هنا مختلف.';
    return '«' + w + '» مش الإجابة الصح في الجملة دي.';
  }

  /* ---------- سؤال واحد ---------- */
  function askQuestion(o) {
    return new Promise(resolve => {
      const it = o.item;
      const pr = promptFor(it);
      const en = optsAreEnglish(it);
      let t0 = Date.now(), done = false, tick = null;
      if (window.__TEST) window.__A = it.a;
      app().className = 'app no-nav';
      app().innerHTML = `
        <div class="run">
          <div class="run-top">
            ${o.back ? `<button class="btn sm ghost" data-back="1" style="padding:6px 10px">✕</button>` : ''}
            <div class="grow">${o.header || ''}</div>
            ${o.hearts != null ? `<div class="hearts">${[0, 1, 2].map(i => `<span class="heart ${i < o.hearts ? '' : 'off'}"></span>`).join('')}</div>` : ''}
          </div>
          ${o.timer ? `<div class="timerbar"><i id="tbar"></i></div>` : ''}
          <div class="qbox">
            <div class="prompt ${pr.main.replace(/<[^>]*>/g, '').length > 22 ? 'sm' : ''}">${pr.main}<small>${pr.sub}</small></div>
            <div class="opts" id="opts">
              ${it.choices.map((c, i) => `<button class="opt" data-i="${i}">${en ? '<span class="en">' + esc(c) + '</span>' : esc(c)}</button>`).join('')}
            </div>
            <div id="fb"></div>
          </div>
          <div id="cont"></div>
        </div>`;
      if (o.back) app().querySelector('[data-back]').onclick = () => { clearInterval(tick); o.onBack && o.onBack(); };
      if (o.timer) {
        const bar = document.getElementById('tbar');
        tick = setInterval(() => {
          const left = Math.max(0, 1 - (Date.now() - t0) / o.timer);
          bar.style.width = (left * 100) + '%';
          if (left <= 0 && !done) { finish(-1, true); }
        }, 80);
      }
      function finish(choice, timeout) {
        if (done) return; done = true; clearInterval(tick);
        const ms = Date.now() - t0;
        const correct = choice === it.a;
        const res = E.answerItem(it, correct, ms);
        const btns = app().querySelectorAll('.opt');
        btns.forEach((b, i) => {
          b.disabled = true;
          if (i === it.a) b.classList.add('correct');
          else if (i === choice) b.classList.add('wrong');
          else b.classList.add('dim');
        });
        const note = res.reason === 'fast' ? ' — جاوبت أسرع من ثانية، فمش هحسبها إتقان'
          : res.reason === 'same-day' ? ' (نفس الكلمة تاني في نفس اليوم — مش بترفع الإتقان)' : '';
        const rightTxt = it.choices[it.a];
        document.getElementById('fb').innerHTML = `
          <div class="feedback ${correct ? 'ok' : 'bad'} fade">
            <b>${correct ? 'صح' : (timeout ? 'الوقت خلص' : 'مش صح')}${note}</b>
            ${correct ? '' : `<div style="margin-bottom:6px">${E.mix(timeout ? 'الوقت خلص قبل ما تجاوب.' : whyWrong(it, choice))}</div>
              الصح: <b style="display:inline">${en ? '<span class="en">' + esc(rightTxt) + '</span>' : esc(rightTxt)}</b><div style="margin-top:4px">`}
            ${E.mix(it.why)}${correct ? '' : '</div>'}
            ${res.xp ? `<div class="tiny muted" dir="ltr" style="margin-top:6px;text-align:right">+${res.xp} XP${res.sparks ? ' · +' + res.sparks + ' ✦' : ''}</div>` : ''}
            ${res.up || res.mastered ? `<div class="tiny" style="margin-top:4px;color:var(--amber)">${res.mastered ? 'الكلمة دي اتقنت' : 'الكلمة طلعت مستوى'}</div>` : ''}
          </div>`;
        const cont = document.getElementById('cont');
        cont.innerHTML = `<button class="btn primary" id="next">كمّل</button>`;
        document.getElementById('next').onclick = () => resolve({ correct, ms, res });
        document.getElementById('next').focus();
        if (correct) setTimeout(() => { const b = document.getElementById('next'); if (b) b.click(); }, 2600);
      }
      app().querySelectorAll('.opt').forEach(b => b.onclick = () => finish(+b.dataset.i, false));
    });
  }

  /* ---------- نهاية الجولة ---------- */
  function runSummary(o) {
    const p = prof();
    app().className = 'app no-nav';
    app().innerHTML = `
      <div class="run" style="justify-content:center">
        <div class="center">
          <div class="big" style="color:var(--amber)">${o.title}</div>
          <p class="muted" style="margin:8px 0 18px">${o.sub || ''}</p>
        </div>
        <div class="grid3">
          <div class="stat"><b>${o.correct}</b><span>صح</span></div>
          <div class="stat"><b>${o.xp}</b><span>XP</span></div>
          <div class="stat"><b>${o.sparks}</b><span>شرارات</span></div>
        </div>
        ${o.missed && o.missed.length ? `<div class="card" style="margin:12px 0"><h3>هيرجعلك في المراجعة</h3>
          <div class="list">${o.missed.slice(0, 6).map(m => `<div class="line"><div class="grow"><b class="en" style="font-size:14px">${esc(m.en)}</b><div class="tiny muted">${esc(m.ar)}</div></div><span class="tag warn">بكرة</span></div>`).join('')}</div></div>` : ''}
        <div class="list" style="margin-top:14px">
          ${o.again ? `<button class="btn primary" id="again">${o.againLabel || 'العب تاني'}</button>` : ''}
          <button class="btn" id="home">الرئيسية</button>
        </div>
      </div>`;
    const a = document.getElementById('again'); if (a) a.onclick = o.again;
    document.getElementById('home').onclick = () => go('#/home');
  }

  /* ================= ١ · التسلّق ================= */
  async function climb(lessonId) {
    const p = prof(), pk = pack(p.packId);
    const start = Math.max(0, pk.lessons.findIndex(l => l.id === lessonId));
    const chain = pk.lessons.slice(start, start + 3);
    const R = { hearts: 3, correct: 0, wrong: 0, xp: 0, sparks: 0, missed: [], cleared: 0 };
    E.touchStreak(p); E.save();

    for (let fi = 0; fi < chain.length; fi++) {
      const lesson = chain[fi];
      let retry = true, floorCleared = false;
      while (retry) {
        retry = false;
        let floorWrong = 0;
        const items = pickForLesson(p, lesson, 3);
        for (let qi = 0; qi < items.length; qi++) {
          const before = { xp: p.xp, sp: p.sparks };
          const header = `<div class="tiny muted">الدور ${fi + 1} · ${esc(lesson.title)}</div>
            <div style="font-size:13px;margin-top:2px">سؤال ${qi + 1} من ${items.length}</div>`;
          const r = await askQuestion({ item: items[qi], header, hearts: R.hearts, back: true, onBack: () => go('#/tower') });
          R.xp += p.xp - before.xp; R.sparks += p.sparks - before.sp;
          if (r.correct) R.correct++; else { R.wrong++; R.hearts--; floorWrong++; if (!R.missed.find(m => m.id === items[qi].id)) R.missed.push(items[qi]); }
          if (R.hearts <= 0) { E.save(); return runSummary({ title: 'خلصت القلوب', sub: 'الجولة وقفت هنا. مش مشكلة، اللي غلطت فيه مستنيك في المراجعة.', correct: R.correct, xp: R.xp, sparks: R.sparks, missed: R.missed, again: () => climb(lessonId), againLabel: 'اطلع تاني' }); }
        }
        if (floorWrong === 0) { floorCleared = true; }
        else {
          const ans = await floorResult(lesson, floorWrong, R.hearts);
          if (ans === 'retry') retry = true; else { E.save(); return runSummary({ title: 'وقفت في نص الطريق', sub: 'الدور لسه مقفول، بس اللي غلطت فيه هيرجعلك.', correct: R.correct, xp: R.xp, sparks: R.sparks, missed: R.missed, again: () => climb(lessonId) }); }
        }
      }
      if (floorCleared) {
        const first = !(p.floors[lesson.id] && p.floors[lesson.id].lit);
        p.floors[lesson.id] = { lit: true, at: (p.floors[lesson.id] && p.floors[lesson.id].at) || Date.now() };
        p.xp += 15; p.sparks += 5; p.earnedSparks += 5; p.stats.floors++;
        R.xp += 15; R.sparks += 5; R.cleared++;
        E.checkAch(); E.save();
        await lanternScreen(lesson, first, R);
        if (R.hearts <= 0) break;
        if (fi === chain.length - 1) break;
        const cont = await nextFloorAsk(chain[fi + 1]);
        if (!cont) break;
      }
    }
    E.save();
    const p2 = prof();
    runSummary({
      title: R.cleared ? 'طلعت ' + R.cleared + ' ' + E.plural(R.cleared, 'دور', 'دورين', 'أدوار', 'دور') : 'جولة حلوة',
      sub: 'كل كلمة صح بتقربك من إتقانها. اللي غلطت فيه هيرجعلك بكرة.',
      correct: R.correct, xp: R.xp, sparks: R.sparks, missed: R.missed,
      again: () => climb(lessonId), againLabel: 'اطلع تاني'
    });
  }

  function floorResult(lesson, wrongCount, hearts) {
    return new Promise(resolve => {
      app().className = 'app no-nav';
      app().innerHTML = `<div class="run" style="justify-content:center">
        <div class="center"><div class="big" style="color:var(--muted);font-size:34px">الدور لسه مقفول</div>
        <p class="muted" style="margin:10px 0 0;line-height:1.7">غلطت ${wrongCount} من ٣ في «${esc(lesson.title)}».<br>الفانوس بيولّع لما الـ٣ يبقوا صح.</p></div>
        <div class="list" style="margin-top:18px">
          <button class="btn primary" id="retry">أعد الدور (فاضل ${hearts} قلوب)</button>
          <button class="btn ghost" id="leave">اطلع من البرج</button>
        </div></div>`;
      document.getElementById('retry').onclick = () => resolve('retry');
      document.getElementById('leave').onclick = () => resolve('leave');
    });
  }

  function lanternScreen(lesson, first, R) {
    return new Promise(resolve => {
      app().className = 'app no-nav';
      app().innerHTML = `<div class="run" style="justify-content:center">
        <div class="center pop">
          <div style="font-size:64px;color:var(--amber);filter:drop-shadow(0 0 26px var(--glow))">✦</div>
          <div class="big" style="color:var(--amber);font-size:30px">الفانوس ولّع</div>
          <p class="muted" style="margin:10px 0 0">${first ? 'دور جديد اتفتح في البرج.' : 'رجعت ولّعت الدور ده تاني.'}</p>
          <p class="tiny muted" dir="ltr" style="margin:6px 0 0">+15 XP · +5 ✦</p>
        </div>
        <div class="card" style="margin-top:18px">
          <div class="row between tiny muted"><span>${esc(lesson.title)}</span><span>٣ من ٣ صح في الدور</span></div>
          <div class="xpbar"><i style="width:100%"></i></div>
          <p class="tiny muted" style="margin:10px 0 0;line-height:1.7">الإتقان بيكبر على أيام: الكلمة بتحتاج ٣ إجابات صح في ٣ أيام مختلفة. الأسئلة اللي جاوبتها دي هترجعلك مراجعة بكرة، وبعد أسبوع، لحد ما تثبت.</p>
        </div>
        <button class="btn primary" id="ok" style="margin-top:14px">كمّل</button>
      </div>`;
      document.getElementById('ok').onclick = () => resolve();
    });
  }

  function nextFloorAsk(lesson) {
    return new Promise(resolve => {
      app().className = 'app no-nav';
      app().innerHTML = `<div class="run" style="justify-content:center">
        <div class="center"><div class="tiny muted">الدور اللي بعده</div>
          <div style="font-size:26px;font-weight:800;margin:8px 0">${esc(lesson.title)}</div>
          <div class="tiny muted en">${esc(lesson.en)}</div></div>
        <div class="list" style="margin-top:22px">
          <button class="btn primary" id="go">اطلع الدور</button>
          <button class="btn ghost" id="stop">كفاية كده</button>
        </div></div>`;
      document.getElementById('go').onclick = () => resolve(true);
      document.getElementById('stop').onclick = () => resolve(false);
    });
  }

  window.ElBorg.startClimb = climb;

/* ================= ٢ · تحدي اليوم ================= */
(function () {
  const E = window.ElBorg;
  function seeded(seed) { let x = seed; return function () { x = (x * 1103515245 + 12345) & 0x7fffffff; return x / 0x7fffffff; }; }
  function dailyItems(p) {
    const pk = pack(p.packId);
    const key = E.todayKey() + '|' + p.id;
    let h = 0; for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) & 0x7fffffff;
    const rnd = seeded(h);
    const out = [];
    pk.lessons.forEach(l => {
      const idx = Math.floor(rnd() * l.items.length);
      out.push({ item: l.items[idx], lesson: l });
    });
    // اختار ٥ من غير تكرار درس
    return out.sort(() => rnd() - 0.5).slice(0, 5);
  }
  async function daily() {
    const p = prof();
    if (p.stats.dailyDone === E.todayKey()) {
      app().className = 'app no-nav';
      app().innerHTML = `<div class="run" style="justify-content:center"><div class="center">
        <div style="font-size:52px">☀</div><div class="big" style="font-size:26px;color:var(--amber)">خلصت تحدي النهاردة</div>
        <p class="muted" style="margin:10px 0 0">تحدي جديد بكرة الصبح.<br>لو عايز تلعب، البرج مفتوح.</p></div>
        <div class="list" style="margin-top:20px"><button class="btn primary" id="h">الرئيسية</button>
        <button class="btn ghost" id="r">راجع اللي غلطت فيه</button></div></div>`;
      document.getElementById('h').onclick = () => E.go('#/home');
      document.getElementById('r').onclick = () => startReview();
      return;
    }
    const set = dailyItems(p);
    let correct = 0, missed = [], xp0 = p.xp, sp0 = p.sparks;
    E.touchStreak(p);
    for (let i = 0; i < set.length; i++) {
      const r = await askQuestion({
        item: set[i].item, hearts: null, back: true, onBack: () => E.go('#/home'),
        header: `<div class="tiny muted">تحدي اليوم · ${i + 1} من ${set.length}</div><div style="font-size:13px;margin-top:2px">${esc(set[i].lesson.title)}</div>`
      });
      if (r.correct) correct++; else missed.push(set[i].item);
    }
    const bonusXP = 40, bonusSP = 10;
    p.xp += bonusXP; p.sparks += bonusSP; p.earnedSparks += bonusSP;
    p.stats.dailyDone = E.todayKey();
    p.stats.dailyStreak = (p.stats.dailyStreak || 0) + 1;
    E.checkAch(); E.save();
    runSummary({
      title: correct === set.length ? 'كامل النهاردة' : 'خلصت التحدي',
      sub: `${correct} من ${set.length} صح · +${bonusXP} XP و +${bonusSP} ✦ مكافأة التحدي`,
      correct, xp: p.xp - xp0, sparks: p.sparks - sp0, missed,
      again: null
    });
  }
  window.ElBorg.startDaily = daily;
})();

/* ================= ٣ · المراجعة ================= */
async function startReview() {
  const p = prof();
  const due = E.dueItems(p).slice(0, 10);
  if (!due.length) {
    const upcoming = Object.keys(p.items).map(k => p.items[k]).filter(s => s.due > Date.now()).sort((a, b) => a.due - b.due)[0];
    const when = upcoming ? Math.max(1, Math.round((upcoming.due - Date.now()) / 3600000)) : 0;
    app().className = 'app no-nav';
    app().innerHTML = `<div class="run" style="justify-content:center"><div class="center">
      <div style="color:var(--teal)">${E.icon('review', 42)}</div><div class="big" style="font-size:24px">مفيش حاجة مستنية</div>
      <p class="muted" style="margin:10px 0 0;line-height:1.7">${when ? 'أقرب كلمة هترجعلك بعد ' + when + ' ساعة.' : 'الطابور فاضي. العب دور في البرج عشان يبقى فيه حاجة تراجعها.'}</p></div>
      <div class="list" style="margin-top:20px"><button class="btn primary" id="h">الرئيسية</button></div></div>`;
    document.getElementById('h').onclick = () => E.go('#/home');
    return;
  }
  let correct = 0, missed = [], xp0 = p.xp, sp0 = p.sparks;
  E.touchStreak(p);
  for (let i = 0; i < due.length; i++) {
    const r = await askQuestion({
      item: due[i].item, hearts: null, back: true, onBack: () => E.go('#/home'),
      header: `<div class="tiny muted">مراجعة · ${i + 1} من ${due.length}</div><div style="font-size:13px;margin-top:2px">${esc(due[i].lesson.title)}</div>`
    });
    if (r.correct) correct++; else missed.push(due[i].item);
  }
  E.save();
  runSummary({
    title: correct === due.length ? 'كل حاجة ثابتة' : 'المراجعة خلصت',
    sub: `${correct} من ${due.length} صح. ${missed.length ? 'اللي غلطت فيه رجع لبكرة.' : 'اللي جاوبته صح هيرجع بعد أسبوع.'}`,
    correct, xp: p.xp - xp0, sparks: p.sparks - sp0, missed, again: () => startReview(), againLabel: 'راجع تاني'
  });
}

/* ================= ٤ · النجاة ================= */
async function startSurvival() {
  const p = prof(), pk = pack(p.packId);
  const pool = [];
  pk.lessons.forEach(l => l.items.forEach(it => pool.push({ item: it, lesson: l })));
  let score = 0, xp0 = p.xp, sp0 = p.sparks, missed = [];
  E.touchStreak(p);
  while (true) {
    const limit = Math.max(7, 15 - Math.floor(score / 3));
    const pick = pool[Math.floor(Math.random() * pool.length)];
    const r = await askQuestion({
      item: pick.item, hearts: 1, timer: limit * 1000, back: true, onBack: () => E.go('#/home'),
      header: `<div class="tiny muted">النجاة · قلب واحد · ${limit} ثانية</div><div style="font-size:13px;margin-top:2px">صح: ${score}</div>`
    });
    if (!r.correct) {
      if (score > p.stats.bestSurvival) p.stats.bestSurvival = score;
      E.checkAch(); E.save();
      runSummary({ title: 'خلصت عند ' + score, sub: 'قلب واحد بس. كل ما تطلع بيقل الوقت.', correct: score, xp: p.xp - xp0, sparks: p.sparks - sp0, missed, again: () => startSurvival(), againLabel: 'جرب تاني' });
      return;
    }
    score++;
    if (score % 5 === 0) { p.sparks += 4; p.earnedSparks += 4; }
  }
}
window.ElBorg.startSurvival = startSurvival;
window.ElBorg.startReview = startReview;

/* ================= ٥ · ساحة الكلمات ================= */
function startArena() {
  const p = prof(), pk = pack(p.packId);
  const vocab = [];
  pk.lessons.forEach(l => l.items.forEach(it => { if (it.type === 'en2ar') vocab.push(it); }));
  const pairs = shuffle(vocab).slice(0, 6);
  const left = shuffle(pairs), right = shuffle(pairs);
  let selL = null, selR = null, matched = 0, t0 = Date.now(), left_s = 90, over = false, tick;
  const xp0 = p.xp, sp0 = p.sparks;
  E.touchStreak(p);

  app().className = 'app no-nav';
  app().innerHTML = `<div class="run">
    <div class="run-top"><button class="btn sm ghost" id="x" style="padding:6px 10px">✕</button>
      <div class="grow"><div class="tiny muted">ساحة الكلمات · وصّل الكلمة بمعناها</div></div>
      <div class="chip teal" id="clock">90</div></div>
    <div class="timerbar"><i id="tbar" style="width:100%"></i></div>
    <div class="tiny muted center" id="score" style="margin-top:6px">وصّلت 0 من 6</div>
    <div class="arena" id="arena" style="margin-top:12px">
      <div class="list" id="colL">${left.map((it, i) => `<button class="mtile" data-side="L" data-id="${it.id}"><span class="en">${esc(it.en)}</span></button>`).join('')}</div>
      <div class="list" id="colR">${right.map((it, i) => `<button class="mtile" data-side="R" data-id="${it.id}">${esc(it.ar)}</button>`).join('')}</div>
    </div>
    <div class="tiny muted center" style="margin-top:14px">الغلطة بتنقص ٣ ثواني من الوقت</div>
  </div>`;
  const clock = document.getElementById('clock'), tbar = document.getElementById('tbar');
  document.getElementById('x').onclick = () => { clearInterval(tick); E.go('#/home'); };
  tick = setInterval(() => {
    left_s = 90 - Math.floor((Date.now() - t0) / 1000);
    if (left_s <= 0) { left_s = 0; endArena(); }
    clock.textContent = left_s;
    tbar.style.width = Math.max(0, left_s / 90 * 100) + '%';
  }, 250);

  app().querySelectorAll('.mtile').forEach(b => b.onclick = () => {
    if (over || b.classList.contains('gone')) return;
    const side = b.dataset.side;
    if (side === 'L') { if (selL) selL.classList.remove('sel'); selL = b; }
    else { if (selR) selR.classList.remove('sel'); selR = b; }
    b.classList.add('sel');
    if (selL && selR) {
      const a = selL, c = selR;
      if (a.dataset.id === c.dataset.id) {
        a.classList.add('gone'); c.classList.add('gone');
        a.classList.remove('sel'); c.classList.remove('sel');
        selL = selR = null; matched++;
        const f = E.findItem(a.dataset.id);
        E.answerItem(f.item, true, 2500);
        p.xp += 5; p.sparks += 1; p.earnedSparks += 1;
        document.getElementById('score').textContent = 'وصّلت ' + matched + ' من 6';
        if (matched === 6) endArena();
      } else {
        a.classList.add('bad'); c.classList.add('bad');
        const f = E.findItem(a.dataset.id);
        if (f) E.answerItem(f.item, false, 2500);
        t0 -= 3000;
        setTimeout(() => { a.classList.remove('bad', 'sel'); c.classList.remove('bad', 'sel'); }, 320);
        selL = selR = null;
      }
    }
  });

  function endArena() {
    if (over) return; over = true; clearInterval(tick);
    if (matched > p.stats.bestArena) p.stats.bestArena = matched;
    E.checkAch(); E.save();
    app().className = 'app no-nav';
    app().innerHTML = `<div class="run" style="justify-content:center">
      <div class="center pop"><div class="big" style="color:var(--teal)">${matched} / 6</div>
      <p class="muted" style="margin:8px 0 0">${matched === 6 ? 'خلصت الساحة كلها.' : 'الوقت خلص.'}</p></div>
      <div class="grid3" style="margin-top:16px">
        <div class="stat"><b>${matched}</b><span>أزواج</span></div>
        <div class="stat"><b>${p.xp - xp0}</b><span>XP</span></div>
        <div class="stat"><b>${p.sparks - sp0}</b><span>شرارات</span></div>
      </div>
      <div class="list" style="margin-top:18px"><button class="btn primary" id="again">العب تاني</button>
      <button class="btn" id="h">الرئيسية</button></div></div>`;
    document.getElementById('again').onclick = () => startArena();
    document.getElementById('h').onclick = () => E.go('#/home');
  }
}
window.ElBorg.startArena = startArena;

/* ================= ٦ · معركة القواعد ================= */
async function startBattle() {
  const p = prof(), pk = pack(p.packId);
  const grammar = [];
  pk.lessons.forEach(l => l.items.forEach(it => { if (it.type === 'gap' || it.type === 'spell') grammar.push({ item: it, lesson: l }); }));
  let bossHP = 100, youHP = 100, combo = 0, correct = 0, xp0 = p.xp, sp0 = p.sparks, missed = [];
  E.touchStreak(p);
  const taunts = ['الحارس: لسه صغير على البرج.', 'الحارس: الكلمات مش كفاية.', 'الحارس: وريني قواعدك.', 'الحارس: قربت تخلص، بس مش كفاية.'];
  while (bossHP > 0 && youHP > 0) {
    const pick = grammar[Math.floor(Math.random() * grammar.length)];
    const hit = 20 + Math.min(10, combo * 5);
    const r = await askQuestion({
      item: pick.item, back: true, onBack: () => E.go('#/home'),
      header: `<div class="row" style="gap:6px;margin-bottom:4px"><span style="color:var(--rose)">${E.icon('battle', 16)}</span><span class="tiny muted">معركة القواعد · الحارس</span></div>
        <div class="row" style="margin-top:6px;gap:6px"><span class="tiny" style="width:26px">هو</span><div class="hp" style="flex:1"><i style="width:${bossHP}%"></i></div><span class="tiny muted">${bossHP}</span></div>
        <div class="row" style="margin-top:4px;gap:6px"><span class="tiny" style="width:26px">أنت</span><div class="hp you" style="flex:1"><i style="width:${youHP}%"></i></div><span class="tiny muted">${youHP}</span></div>`
    });
    if (r.correct) { bossHP = Math.max(0, bossHP - hit); combo++; correct++; }
    else { youHP = Math.max(0, youHP - 25); combo = 0; if (!missed.find(m => m.id === pick.item.id)) missed.push(pick.item); }
    E.save();
  }
  if (bossHP <= 0) {
    p.xp += 60; p.sparks += 8; p.earnedSparks += 8; p.stats.battlesWon++;
    E.checkAch(); E.save();
    runSummary({ title: 'كسبت المعركة', sub: 'الحارس وقع. +60 XP و +8 ✦.', correct, xp: p.xp - xp0, sparks: p.sparks - sp0, missed, again: () => startBattle(), againLabel: 'معركة تانية' });
  } else {
    E.save();
    runSummary({ title: 'الحارس غلبك', sub: taunts[Math.floor(Math.random() * taunts.length)] + ' جرب تاني بعد ما تراجع.', correct, xp: p.xp - xp0, sparks: p.sparks - sp0, missed, again: () => startBattle(), againLabel: 'حاول تاني' });
  }
}
window.ElBorg.startBattle = startBattle;
})();
