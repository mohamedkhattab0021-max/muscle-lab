/* ===== معمل العضلات — التطبيق ===== */
(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const app = $('#app');
  const nf = new Intl.NumberFormat('ar-EG-u-nu-latn');

  /* ---------- أيقونات ---------- */
  const IC = {
    arrow: '<svg viewBox="0 0 24 24" fill="none"><path d="M14 6l-6 6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrowBack: '<svg viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    dumbbell: '<svg viewBox="0 0 24 24" fill="none"><path d="M6.5 8.5v7M17.5 8.5v7M3.5 10.5v3M20.5 10.5v3M6.5 12h11" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    pill: '<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="8.5" width="17" height="7" rx="3.5" transform="rotate(-45 12 12)" stroke="currentColor" stroke-width="1.9"/><path d="M9.2 14.8l5.6-5.6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3.5 20 6.5v6c0 4.4-3.2 7.4-8 8.5-4.8-1.1-8-4.1-8-8.5v-6l8-3Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="m9 12 2.2 2.2L15.5 10" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 6.5A1.5 1.5 0 0 1 5.5 5H10a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4V6.5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M20 6.5A1.5 1.5 0 0 0 18.5 5H14a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6V6.5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
    calc: '<svg viewBox="0 0 24 24" fill="none"><rect x="4.5" y="3.5" width="15" height="17" rx="2.5" stroke="currentColor" stroke-width="1.9"/><path d="M8 8h8M8 12h2m3 0h3M8 16h2m3 0h3" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3.5c3.5 3 5.5 5.6 5.5 8.6A5.5 5.5 0 0 1 12 17.6a5.5 5.5 0 0 1-5.5-5.5c0-3 2-5.6 5.5-8.6Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M12 20.5v-3" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    drop: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3.5s5.5 5.7 5.5 9.5A5.5 5.5 0 0 1 12 18.5a5.5 5.5 0 0 1-5.5-5.5c0-3.8 5.5-9.5 5.5-9.5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 4.5 21 19H3l9-14.5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M12 10v4M12 16.5v.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none"><path d="m5 12.5 4.5 4.5L19 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none"><rect x="8.5" y="8.5" width="11" height="11" rx="2.5" stroke="currentColor" stroke-width="1.9"/><path d="M15.5 5.5h-9a2 2 0 0 0-2 2v9" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    print: '<svg viewBox="0 0 24 24" fill="none"><path d="M7 9V4.5h10V9" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><rect x="4" y="9" width="16" height="7" rx="2" stroke="currentColor" stroke-width="1.9"/><path d="M7 14h10v5.5H7V14Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.9"/><path d="M10.2 8.8 15.4 12l-5.2 3.2V8.8Z" fill="currentColor"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.9"/><path d="M12 11v5M12 8v.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>'
  };

  /* ---------- تخزين محلي ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('ml_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('ml_' + k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- مساعدات ---------- */
  function toast(msg) {
    let t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg;
    requestAnimationFrame(() => t.classList.add('show'));
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove('show'), 2200);
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = n => nf.format(Math.round(n));

  /* ---------- الحساب ---------- */
  function scheme(goal, type) {
    const m = {
      bulk: { c: '4 × 6–8', i: '3 × 8–12' },
      cut: { c: '4 × 8–12', i: '3 × 12–15' },
      prep: { c: '4 × 10–15', i: '3 × 15–20' },
      maintain: { c: '3 × 8–12', i: '3 × 12–15' }
    };
    return (m[goal] || m.maintain)[type];
  }

  function buildMeals(kcal, P, C, F) {
    const Fd = ML.FOODS;

    /* أصناف اليوم: [اسم الصنف، الوجبة، النوع] */
    const items = [
      ['rice', 1, 'carb'], ['oats', 0, 'carb'], ['potato', 3, 'carb'], ['bread', 2, 'carb'],
      ['chicken', 1, 'prot'], ['tuna', 3, 'prot'], ['cottage', 3, 'prot'], ['yogurt', 2, 'prot'],
      ['veg', 0, 'fixed'], ['veg', 1, 'fixed'], ['veg', 2, 'fixed'], ['veg', 3, 'fixed'],
      ['egg', 0, 'fixed'], ['banana', 0, 'fixed'], ['nuts', 2, 'fixed'],
      ['oil', 1, 'fat'], ['oil', 3, 'fat']
    ];
    /* توزيع مبدئي بالجرام */
    const grams = {
      rice: (C * .38) / (Fd.rice.c / 100), oats: (C * .22) / (Fd.oats.c / 100),
      potato: (C * .24) / (Fd.potato.c / 100), bread: (C * .16) / (Fd.bread.c / 100),
      chicken: (P * .42) / (Fd.chicken.p / 100), tuna: (P * .24) / (Fd.tuna.p / 100),
      cottage: (P * .17) / (Fd.cottage.p / 100), yogurt: (P * .17) / (Fd.yogurt.p / 100),
      veg: 400, egg: 100, banana: 120, nuts: 20, oil: F * .5
    };

    const mTot = list => {
      const t = { k: 0, p: 0, c: 0, f: 0 };
      list.forEach(([food, , , mult]) => {
        const w = (grams[food] * (mult || 1)) / 100, F0 = Fd[food];
        t.k += F0.k * w; t.p += F0.p * w; t.c += F0.c * w; t.f += F0.f * w;
      });
      return t;
    };

    /* ضبط تكراري: البروتين من الأصناف البروتينية، الكارب من الكاربية، والدهون بالزيت */
    for (let it = 0; it < 12; it++) {
      const prot = items.filter(i => i[2] === 'prot').map(i => [i[0], i[1], i[2], 1]);
      const carb = items.filter(i => i[2] === 'carb').map(i => [i[0], i[1], i[2], 1]);
      const fixedList = items.filter(i => i[2] === 'fixed').map(i => [i[0], i[1], i[2], i[0] === 'veg' ? .25 : 1]);
      const fatList = items.filter(i => i[2] === 'fat').map(i => [i[0], i[1], i[2], .5]);

      const tF = mTot(fixedList), tC = mTot(carb), tP = mTot(prot);
      const pOther = tF.p + tC.p, cOther = tF.c + tP.c, fOther = tF.f + tP.f + tC.f;

      const pScale = tP.p > 0.1 ? (P - pOther) / tP.p : 1;
      const cScale = tC.c > 0.1 ? (C - cOther) / tC.c : 1;
      const fNeed = Math.max(0, F - fOther);

      items.forEach(([food, , kind]) => {
        if (kind === 'prot') grams[food] = Math.max(0, grams[food] * (1 + (pScale - 1) * .7));
        if (kind === 'carb') grams[food] = Math.max(0, grams[food] * (1 + (cScale - 1) * .7));
      });
      grams.oil = fNeed;
    }

    /* تقريب وتوزيع على الوجبات */
    Object.keys(grams).forEach(k => { grams[k] = Math.max(0, Math.round(grams[k] / 5) * 5); });
    if (grams.egg < 50) grams.egg = 50;

    const names = ['الفطار', 'الغدا', 'سناك', 'العشا'];
    const meals = names.map((nm, mi) => {
      const list = items.filter(i => i[1] === mi);
      let k = 0, p = 0, c = 0, f = 0;
      const out = [];
      const seen = {};
      list.forEach(([food]) => {
        let gramsHere = grams[food];
        if (food === 'veg') gramsHere = Math.round(grams.veg / 4);
        if (food === 'oil') gramsHere = Math.round(grams.oil / 2);
        if (seen[food]) gramsHere += seen[food] * 0; /* نفس الصنف في نفس الوجبة نادر */
        seen[food] = gramsHere;
        const w = gramsHere / 100, F0 = Fd[food];
        k += F0.k * w; p += F0.p * w; c += F0.c * w; f += F0.f * w;
        let label = gramsHere + ' جم';
        if (food === 'egg') label = Math.max(1, Math.round(gramsHere / 50)) + ' بيضة (~' + gramsHere + ' جم)';
        if (food === 'banana') label = '1 موزة';
        if (food === 'oil') label = gramsHere + ' جم (~' + Math.round(gramsHere * 9) + ' سعرة)';
        out.push({ name: F0.name, label, grams: gramsHere });
      });
      return { name: nm, items: out.filter(i => i.grams > 0), k: Math.round(k), p: Math.round(p), c: Math.round(c), f: Math.round(f) };
    });

    const tot = meals.reduce((a, m) => ({ k: a.k + m.k, p: a.p + m.p, c: a.c + m.c, f: a.f + m.f }), { k: 0, p: 0, c: 0, f: 0 });
    return { meals, tot };
  }

  function calcPlan(inp) {
    const goal = ML.GOALS.find(x => x.id === inp.goal) || ML.GOALS[3];
    const bmr = 10 * inp.weight + 6.25 * inp.height - 5 * inp.age + (inp.sex === 'male' ? 5 : -161);
    const tdee = bmr * inp.activity;
    const floor = inp.sex === 'male' ? 1500 : 1250;
    const kcal = Math.max(Math.round((tdee * (1 + goal.kcalPct)) / 10) * 10, floor);
    const protein = Math.round(goal.protein * inp.weight);
    const fat = Math.round(goal.fat * inp.weight);
    const carbs = Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4));
    const water = Math.round(inp.weight * 35 / 100) / 10;
    const split = ML.SPLITS[inp.days] || ML.SPLITS[3];
    const meals = buildMeals(kcal, protein, carbs, fat);

    return {
      inp, goal, bmr: Math.round(bmr), tdee: Math.round(tdee), kcal, protein, carbs, fat, water, split, meals,
      macroKcal: protein * 4 + carbs * 4 + fat * 9
    };
  }

  /* ---------- نصوص الخطة ---------- */
  function planText(p) {
    const L = [];
    L.push('خطة معمل العضلات' + (p.inp.name ? ' — ' + p.inp.name : ''));
    L.push('الهدف: ' + p.goal.name + ' | ' + p.inp.weight + ' كجم، ' + p.inp.height + ' سم، ' + p.inp.age + ' سنة');
    L.push('');
    L.push('السعرات: ' + p.kcal + ' سعرة/يوم');
    L.push('بروتين: ' + p.protein + ' جم | كارب: ' + p.carbs + ' جم | دهون: ' + p.fat + ' جم');
    L.push('ماء: ' + p.water + ' لتر يوميًا');
    L.push('');
    L.push('التقسيم الأسبوعي (' + p.inp.days + ' أيام):');
    p.split.forEach(d => {
      L.push('• ' + d.name + ' — ' + d.focus);
      d.moves.forEach(mk => {
        const m = ML.MOVES[mk];
        L.push('   - ' + (p.inp.place === 'home' ? m.home : m.gym) + ' — ' + scheme(p.inp.goal, m.t));
      });
    });
    L.push('');
    L.push('الكارديو: ' + p.goal.cardio);
    L.push('');
    L.push('نموذج يوم أكل:');
    p.meals.meals.forEach(m => {
      L.push('• ' + m.name + ': ' + m.items.map(i => i.name + ' ' + i.label).join(' + '));
    });
    L.push('الإجمالي: ' + p.meals.tot.k + ' سعرة | بروتين ' + p.meals.tot.p + ' | كارب ' + p.meals.tot.c + ' | دهون ' + p.meals.tot.f);
    L.push('');
    L.push('ملاحظة: ' + p.goal.note);
    L.push('— المعلومات تعليمية ومش بديل عن استشارة طبيب أو أخصائي تغذية.');
    return L.join('\n');
  }

  /* ---------- الصفحات ---------- */
  function pageHome() {
    const done = Object.keys(store.get('courses', {})).length;
    return `
    <section class="hero">
      <span class="eyebrow">${IC.flame} تطبيق المدرب</span>
      <h1>خطط تدريب وتغذية مبنية على أرقامك</h1>
      <p>دخّل الوزن والطول والعمر والهدف، وطلّع خطة سعرات وماكروز وتقسيم أسبوعي ونموذج أكل بأسعار مصر — في ثانية.</p>
      <div class="hero-actions">
        <a class="btn" href="#/plan">${IC.calc} احسب خطتي</a>
        <a class="btn ghost" href="#/courses">${IC.book} الكورسات</a>
      </div>
    </section>

    <div class="stats" style="margin-top:14px">
      <div class="stat hi"><div class="k">أهداف جاهزة</div><div class="v">4 <small>خطط</small></div></div>
      <div class="stat"><div class="k">مكملات موثقة</div><div class="v">${ML.SUPPS.length} <small>مكمل</small></div></div>
      <div class="stat"><div class="k">دروس الكورسات</div><div class="v">${ML.COURSES.length} <small>درس</small></div></div>
      <div class="stat"><div class="k">خلصتها</div><div class="v">${done} <small>من ${ML.COURSES.length}</small></div></div>
    </div>

    <div class="section-title">الأقسام</div>
    <div class="tiles">
      <a class="tile" href="#/plan">
        <span class="arrow">${IC.arrow}</span>
        <span class="ico">${IC.calc}</span>
        <b>خطط التدريب</b>
        <span>سعرات وماكروز وتقسيم أسبوعي و12 أسبوع تقدم</span>
      </a>
      <a class="tile" href="#/supplements">
        <span class="arrow">${IC.arrow}</span>
        <span class="ico">${IC.pill}</span>
        <b>المكملات</b>
        <span>جرعة وتوقيت وفايدة حقيقية ومين محتاجها</span>
      </a>
      <a class="tile" href="#/steroids">
        <span class="arrow">${IC.arrow}</span>
        <span class="ico">${IC.shield}</span>
        <b>المنشطات</b>
        <span>معلومات ومخاطر وتحاليل وإحالة لطبيب — بدون جرعات</span>
      </a>
      <a class="tile" href="#/courses">
        <span class="arrow">${IC.arrow}</span>
        <span class="ico">${IC.book}</span>
        <b>الكورسات</b>
        <span>${ML.COURSES.length} درس قصير في التدريب والتغذية والاستشفاء</span>
      </a>
    </div>

    <div class="section-title">إزاي بيشتغل</div>
    <div class="card">
      <ul class="clean">
        <li><b>1) دخّل أرقامك:</b> الوزن، الطول، العمر، مستوى النشاط، الهدف، عدد أيام التمرين، والمكان (جيم أو بيت).</li>
        <li><b>2) التطبيق بيحسب:</b> احتياجك (Mifflin-St Jeor)، السعرات المستهدفة، البروتين والكارب والدهون، والماكروز.</li>
        <li><b>3) تطلع خطة كاملة:</b> تقسيم أسبوعي على حسب أيامك، جدول 12 أسبوع، كارديو، ونموذج يوم أكل بأكل مصري.</li>
      </ul>
    </div>

    <div class="note" style="margin-top:14px">${IC.info}<span>كل الحسابات بتتم على جهازك. مفيش حسابات ولا تتبع ولا بيانات بتتبعت لأي مكان.</span></div>
    ${footer()}`;
  }

  function footer() {
    return `
    <div class="footer">
      معمل العضلات — معلومات تدريبية عامة، استشر طبيب قبل أي برنامج
    </div>`;
  }

  function pagePlan() {
    return `
    <h1>خطة جديدة</h1>
    <p class="muted small">دخّل أرقامك مرة واحدة، والخطة تتظبط على هدفك. الحساب كله على جهازك.</p>

    <form id="planForm" class="stack" autocomplete="off" novalidate>
      <div class="card stack">
        <div class="field">
          <label for="pname">اسم العميل (اختياري)</label>
          <input class="input" id="pname" type="text" placeholder="مثال: كابتن أشرف">
        </div>

        <div class="field">
          <label>النوع</label>
          <div class="seg" id="segSex">
            <button type="button" data-v="male" class="on">ذكر</button>
            <button type="button" data-v="female">أنثى</button>
          </div>
        </div>

        <div class="grid-2">
          <div class="field">
            <label for="pweight">الوزن</label>
            <div class="input-wrap"><input class="input" id="pweight" type="number" inputmode="decimal" min="30" max="250" step="0.1" placeholder="80" required><span class="unit">كجم</span></div>
          </div>
          <div class="field">
            <label for="pheight">الطول</label>
            <div class="input-wrap"><input class="input" id="pheight" type="number" inputmode="numeric" min="120" max="230" placeholder="175" required><span class="unit">سم</span></div>
          </div>
        </div>

        <div class="grid-2">
          <div class="field">
            <label for="page">العمر</label>
            <div class="input-wrap"><input class="input" id="page" type="number" inputmode="numeric" min="14" max="90" placeholder="30" required><span class="unit">سنة</span></div>
          </div>
          <div class="field">
            <label for="pdays">أيام التمرين</label>
            <select class="input" id="pdays">
              <option value="2">يومان</option>
              <option value="3">3 أيام</option>
              <option value="4" selected>4 أيام</option>
              <option value="5">5 أيام</option>
              <option value="6">6 أيام</option>
            </select>
          </div>
        </div>

        <div class="field">
          <label for="pact">مستوى النشاط اليومي</label>
          <select class="input" id="pact">
            ${ML.ACTIVITY.map((a, i) => `<option value="${a.v}"${i === 2 ? ' selected' : ''}>${a.label}</option>`).join('')}
          </select>
        </div>

        <div class="field">
          <label>الهدف</label>
          <div class="goal-grid" id="goalGrid">
            ${ML.GOALS.map((g, i) => `
              <button type="button" class="goal${i === 0 ? ' on' : ''}" data-v="${g.id}">
                <b>${g.name}</b><span>${g.sub}</span>
              </button>`).join('')}
          </div>
        </div>

        <div class="field">
          <label>مكان التمرين</label>
          <div class="seg" id="segPlace">
            <button type="button" data-v="gym" class="on">جيم كامل</button>
            <button type="button" data-v="home">بيت / دمبل بسيط</button>
          </div>
        </div>

        <button class="btn block" type="submit">${IC.calc} احسب الخطة</button>
      </div>
    </form>

    <div id="planOut" style="margin-top:16px"></div>
    ${footer()}`;
  }

  function pageSupplements(filter) {
    const cats = ['الكل', 'أساسي', 'مفيد', 'اختياري', 'مش محتاج'];
    const list = ML.SUPPS.filter(s => filter === 'الكل' || s.cat === filter);
    const badge = c => c === 'أساسي' ? 'a' : c === 'مفيد' ? 'g' : c === 'مش محتاج' ? 'r' : 'n';
    return `
    <h1>المكملات</h1>
    <p class="muted small">كل مكمل هنا فيه جرعته وتوقيته وفايدته الحقيقية ومين محتاجه وآثاره الجانبية. الأساسي قليل ومفيد، والباقي فلوس على الفاضي.</p>

    <div class="chips" id="suppChips" style="margin:12px 0 14px">
      ${cats.map(c => `<button class="chip${c === filter ? ' on' : ''}" data-cat="${c}">${c}${c === 'الكل' ? ' (' + ML.SUPPS.length + ')' : ''}</button>`).join('')}
    </div>

    <div class="note" style="margin-bottom:14px">${IC.info}<span>لو بتاخد دواء أو عندك مرض مزمن، اسأل طبيبك قبل أي مكمل. المكمل مش بديل عن أكل مظبوط.</span></div>

    <div class="stack">
      ${list.map(s => `
        <details class="acc">
          <summary>
            <span class="card-head ico" style="width:34px;height:34px;flex:0 0 34px;border-radius:10px"><span style="display:grid;place-items:center">${IC.pill}</span></span>
            <span class="grow">
              <b style="font-size:14px;display:block">${s.name}</b>
              <small class="muted tiny">${s.en}</small>
            </span>
            <span class="badge ${badge(s.cat)}">${s.cat}</span>
            <span class="chev">${IC.chev}</span>
          </summary>
          <div class="acc-body">
            <div class="row-def"><b>الجرعة</b><span>${s.dose}</span></div>
            <div class="row-def"><b>التوقيت</b><span>${s.timing}</span></div>
            <div class="row-def"><b>بيعمل إيه</b><span>${s.does}</span></div>
            <div class="row-def"><b>مين محتاجه</b><span>${s.who}</span></div>
            <div class="row-def"><b>آثار جانبية</b><span>${s.sides}</span></div>
            <div class="row-def"><b>التكلفة</b><span>${s.cost}</span></div>
            <div class="row-def"><b>قوة الدليل</b><span><span class="badge ${s.tag === 'دليل قوي' ? 'g' : s.tag === 'مضر' ? 'r' : 'n'}">${s.tag}</span></span></div>
          </div>
        </details>`).join('')}
    </div>
    ${footer()}`;
  }

  function pageSteroids() {
    return `
    <h1>المنشطات</h1>
    <div class="card warn" style="margin-bottom:14px">
      <div class="row" style="align-items:flex-start;gap:10px">
        <span style="color:var(--red);flex:0 0 22px">${IC.alert}</span>
        <div>
          <b style="display:block;margin-bottom:4px">القسم ده تعليمي فقط</b>
          <span class="small" style="color:#FFD5D5">مفيش هنا جرعات ولا كورسات ولا مصادر شراء، ومش هنضيفها. الهدف إنك تعرف المخاطر والحقائق وتروح لطبيب مختص.</span>
        </div>
      </div>
    </div>

    <p class="muted small">${ML.STEROID_INTRO}</p>

    <div class="section-title">الفئات</div>
    <div class="stack" style="margin-bottom:16px">
      ${ML.STEROID_CATS.map(c => `
        <details class="acc">
          <summary><span class="grow"><b style="font-size:14px">${c.name}</b></span><span class="chev">${IC.chev}</span></summary>
          <div class="acc-body">
            <div class="row-def"><b>إيه هو</b><span>${c.what}</span></div>
            <div class="row-def"><b>المخاطر</b><span style="color:#FFC9C9">${c.risk}</span></div>
          </div>
        </details>`).join('')}
    </div>

    <div class="section-title">المخاطر الحقيقية</div>
    <div class="card stack" style="margin-bottom:16px">
      ${ML.STEROID_RISKS.map(r => `<div><b style="color:var(--accent);font-size:13.5px">${r.h}</b><p class="small" style="color:#D3DDEF;margin:3px 0 0">${r.t}</p></div>`).join('')}
    </div>

    <div class="section-title">الوضع القانوني في مصر</div>
    <div class="card" style="margin-bottom:16px">
      <ul class="clean">${ML.STEROID_LEGAL.map(x => `<li>${x}</li>`).join('')}</ul>
      <div class="note" style="margin-top:12px">${IC.info}<span>القوانين بتتغير. قبل أي قرار، اتأكد من الوضع الحالي مع محامي أو الجهات الصحية.</span></div>
    </div>

    <div class="section-title">التحاليل والمتابعة</div>
    <div class="card" style="margin-bottom:16px">
      <table class="table">
        <thead><tr><th>المجموعة</th><th>التحاليل</th></tr></thead>
        <tbody>${ML.BLOODWORK.map(b => `<tr><td><b>${b.g}</b></td><td class="num">${b.items}</td></tr>`).join('')}</tbody>
      </table>
      <p class="small muted" style="margin-top:10px">التحاليل دي بيطلبها الطبيب المختص ويقرأها هو. القراءة الغلط لتحليل ممكن تكون أخطر من مفيش تحليل.</p>
    </div>

    <a class="card accent" href="#/lesson/safe" style="display:block">
      <div class="spread">
        <div><b style="display:block">المنشطات: القرار الآمن</b><span class="small muted">درس قصير قبل أي قرار — 6 دقائق</span></div>
        <span style="color:var(--accent)">${IC.arrow}</span>
      </div>
    </a>

    <div class="note danger" style="margin-top:14px">${IC.alert}<span>لو بتستخدم أي مادة من القسم ده، لازم تكون تحت إشراف طبيب غدد صماء أو طب رياضي، ومتابعة تحاليل دورية. مفيش مادة "آمنة" بدون إشراف.</span></div>
    ${footer()}`;
  }

  function pageCourses() {
    const done = store.get('courses', {});
    const n = ML.COURSES.filter(c => done[c.id]).length;
    const pct = Math.round(n / ML.COURSES.length * 100);
    return `
    <h1>الكورسات</h1>
    <p class="muted small">دروس قصيرة بالكارتات: تقراها في دقايق وتطبقها في التمرين اللي بعده. تقدمك محفوظ على جهازك بس.</p>

    <div class="card" style="margin:14px 0">
      <div class="spread"><b>تقدمك</b><span class="badge a">${n} من ${ML.COURSES.length}</span></div>
      <div class="progress-line"><i style="width:${pct}%"></i></div>
    </div>

    <div class="stack">
      ${ML.COURSES.map((c, i) => `
        <a class="lesson-row${done[c.id] ? ' done' : ''}" href="#/lesson/${c.id}">
          <span class="lesson-num">${done[c.id] ? IC.check : (i + 1)}</span>
          <span class="grow"><b>${c.title}</b><small>${c.sub} · ${c.minutes} دقائق</small></span>
          <span style="color:var(--muted-2)">${IC.arrow}</span>
        </a>`).join('')}
    </div>
    ${footer()}`;
  }

  function pageLesson(id) {
    const idx = ML.COURSES.findIndex(c => c.id === id);
    if (idx < 0) return pageCourses();
    const c = ML.COURSES[idx];
    const done = store.get('courses', {});
    const isDone = !!done[c.id];
    const next = ML.COURSES[idx + 1];
    return `
    <a class="back" href="#/courses">${IC.arrowBack} الكورسات</a>
    <h1>${c.title}</h1>
    <p class="muted small">${c.sub} · ${c.minutes} دقائق · الدرس ${idx + 1} من ${ML.COURSES.length}</p>

    <div class="stack" style="margin-top:14px">
      ${c.cards.map(card => `
        <div class="lesson-card">
          <h3>${card.h}</h3>
          <p class="small" style="color:#D7E0F0;margin:0">${card.t}</p>
        </div>`).join('')}
    </div>

    <div class="row" style="margin-top:16px;gap:10px">
      <button class="btn ${isDone ? 'ghost' : ''}" id="markDone" data-id="${c.id}" style="flex:1">
        ${isDone ? IC.check + ' تم — إلغاء' : 'خلّصت الدرس'}
      </button>
      ${next ? `<a class="btn ghost" href="#/lesson/${next.id}" style="flex:1">الدرس التالي ${IC.arrow}</a>` : `<a class="btn ghost" href="#/courses" style="flex:1">رجوع للكورسات</a>`}
    </div>
    ${footer()}`;
  }

  function pagePrivacy() {
    return `
    <a class="back" href="#/home">${IC.arrowBack} الرئيسية</a>
    <h1>سياسة الخصوصية</h1>
    <div class="card stack">
      <p><b>مفيش حسابات ومفيش تسجيل.</b> التطبيق مفتوح ومش بيطلب منك اسمك ولا إيميلك ولا رقم تليفونك.</p>
      <p><b>كل الحسابات على جهازك.</b> الوزن والطول والعمر والهدف بتتحسب في المتصفح نفسه، ومش بتتبعت لأي سيرفر.</p>
      <p><b>مفيش تتبع.</b> مفيش أدوات تحليلات ولا إعلانات ولا بكسل ولا كوكيز تتبع. مفيش أي بيانات بتتباع أو بتتشارك مع طرف تالت.</p>
      <p><b>تخزين محلي بسيط.</b> بنحفظ تقدّمك في الكورسات بس (أنهي درس خلصته) في ذاكرة المتصفح على جهازك. تقدر تمسحه من إعدادات المتصفح في أي وقت.</p>
      <p><b>الاستضافة.</b> التطبيق مستضاف مجانًا على GitHub Pages. زي أي موقع، سيرفر الاستضافة بيسجل بيانات تقنية أساسية (زي عنوان IP ووقت الزيارة) لتشغيل الخدمة وحمايتها، وده بيحصل عند الاستضافة نفسها مش عندنا.</p>
      <p><b>الروابط الخارجية.</b> لو فيه روابط لمواقع تانية، سياستها هي اللي تنطبق هناك مش سياستنا.</p>
      <p><b>الأطفال.</b> التطبيق مش موجّه للأطفال تحت 16 سنة، وقسم المنشطات تعليمي للبالغين فقط.</p>
      <p class="muted small">آخر تحديث: ديسمبر 2026.</p>
    </div>
    ${footer()}`;
  }

  function pageTerms() {
    return `
    <a class="back" href="#/home">${IC.arrowBack} الرئيسية</a>
    <h1>الشروط وإخلاء المسؤولية</h1>
    <div class="card stack">
      <p><b>مش نصيحة طبية.</b> كل المحتوى في «معمل العضلات» تعليمي ومعلوماتي عام، ومش بديل عن استشارة طبيب أو أخصائي تغذية أو مدرب مؤهل. الحسابات بتعتمد على معادلات عامة (Mifflin-St Jeor) ومش بتعرف تاريخك المرضي.</p>
      <p><b>استشارة إلزامية.</b> قبل بدء أي نظام تدريب أو تغذية أو مكمل، لازم تستشير طبيب، خصوصًا لو عندك مرض مزمن، ضغط، سكر، مشاكل قلب أو كلى أو كبد، أو بتاخد أدوية، أو لو حامل أو مرضعة.</p>
      <p><b>المنشطات.</b> القسم ده تعليمي فقط: بيشرح الفئات والمخاطر والوضع القانوني والتحاليل، ومش بيقدم جرعات ولا كورسات ولا مصادر شراء. استخدام أي مادة منشطة بدون إشراف طبي خطر على الصحة وممكن يكون مخالف للقانون.</p>
      <p><b>مسؤولية الاستخدام.</b> أنت مسؤول عن الطريقة اللي بتستخدم بيها المعلومات. الأرقام تقديرية وبتختلف من شخص لآخر، والنتايج مش مضمونة.</p>
      <p><b>حدود المسؤولية.</b> التطبيق ومحتواه بيتم توفيرهم "زي ما هما" بدون أي ضمانات. مش بنتحمل أي مسؤولية عن إصابة أو ضرر أو خسارة ناتجة عن استخدام المحتوى أو الاعتماد عليه.</p>
      <p><b>الأسعار والمعلومات.</b> أي إشارة لتكلفة مكمل أو منتج هي تقدير عام وبتتغير، ومش عرض بيع ولا توصية بشراء منتج معين.</p>
      <p><b>رسومات التمارين.</b> رسومات الحركة في التطبيق من مكتبة <a href="https://github.com/everkinetic/data" target="_blank" rel="noopener">Everkinetic</a> ومستخدمة بترخيص <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. التعديل علينا: تلوين الرسومات بباليت التطبيق فقط (تغيير الألوان)، ومفيش تغيير في شكل الحركة.</p>
      <p><b>التغييرات.</b> المحتوى ممكن يتحدّث في أي وقت. استمرارك في استخدام التطبيق معناه إنك موافق على الشروط دي.</p>
      <p class="muted small">آخر تحديث: ديسمبر 2026.</p>
    </div>
    ${footer()}`;
  }

  /* ---------- عرض الخطة ---------- */
  function planHTML(p) {
    const { inp, goal } = p;
    const pc = p.protein * 4, cc = p.carbs * 4, fc = p.fat * 9;
    const tot = Math.max(1, pc + cc + fc);
    const moveName = mk => inp.place === 'home' ? ML.MOVES[mk].home : ML.MOVES[mk].gym;
    const diff = p.meals.tot.k - p.kcal;

    return `
    <div class="card accent">
      <div class="spread">
        <div>
          <h2 style="margin:0">${inp.name ? esc(inp.name) : 'خطتك'}</h2>
          <span class="small muted">${goal.name} · ${inp.weight} كجم · ${inp.height} سم · ${inp.age} سنة · ${inp.days} أيام</span>
        </div>
        <span class="badge a">${goal.name}</span>
      </div>
    </div>

    <div class="stats" style="margin-top:12px">
      <div class="stat"><div class="k">احتياجك الأساسي (BMR)</div><div class="v">${fmt(p.bmr)}<small>سعرة</small></div></div>
      <div class="stat"><div class="k">احتياجك اليومي (TDEE)</div><div class="v">${fmt(p.tdee)}<small>سعرة</small></div></div>
      <div class="stat hi"><div class="k">هدف السعرات</div><div class="v">${fmt(p.kcal)}<small>سعرة</small></div></div>
      <div class="stat"><div class="k">الماء</div><div class="v">${p.water}<small>لتر</small></div></div>
    </div>

    <div class="section-title">الماكروز اليومية</div>
    <div class="card">
      <div class="macro">
        <div class="macro-top"><span>بروتين <b>${p.protein} جم</b></span><span class="muted">${Math.round(pc / tot * 100)}%</span></div>
        <div class="bar p"><i style="width:${pc / tot * 100}%"></i></div>
      </div>
      <div class="macro">
        <div class="macro-top"><span>كارب <b>${p.carbs} جم</b></span><span class="muted">${Math.round(cc / tot * 100)}%</span></div>
        <div class="bar c"><i style="width:${cc / tot * 100}%"></i></div>
      </div>
      <div class="macro">
        <div class="macro-top"><span>دهون <b>${p.fat} جم</b></span><span class="muted">${Math.round(fc / tot * 100)}%</span></div>
        <div class="bar f"><i style="width:${fc / tot * 100}%"></i></div>
      </div>
      <p class="tiny muted" style="margin-top:10px">بروتين ${(p.protein / inp.weight).toFixed(1)} جم/كجم · دهون ${(p.fat / inp.weight).toFixed(1)} جم/كجم · السعرات من الماكروز ${fmt(p.macroKcal)}</p>
    </div>

    <div class="section-title">التقسيم الأسبوعي</div>
    <div class="card">
      ${p.split.map(d => `
        <div class="day-block">
          <div class="day-head"><b>${d.name}</b><span>${d.focus}</span></div>
          ${d.moves.map(mk => {
            const m = ML.MOVES[mk];
            const has = !!(ML.MOVE_CUES && ML.MOVE_CUES[mk]);
            return `<div class="ex"><span>${moveName(mk)}${has ? `<button class="play" data-move="${mk}" aria-label="شوف الحركة">${IC.play}</button>` : ''}</span><span>${scheme(inp.goal, m.t)}</span></div>`;
          }).join('')}
        </div>`).join('')}
      <p class="tiny muted" style="margin-top:10px">${inp.place === 'home' ? 'نسخة البيت: دمبل + وزن الجسم + مطاط. لو عندك بار وعقلة، استخدم نسخة الجيم.' : 'نسخة الجيم الكامل: بار + أجهزة + كابل.'} رتّح 48–72 ساعة بين تمرينين لنفس العضلة.</p>
    </div>

    <div class="section-title">خطة 12 أسبوع</div>
    <div class="card" style="padding:10px 12px">
      <table class="table">
        <thead><tr><th>الأسبوع</th><th>المرحلة</th><th>المجموعات</th><th>RPE</th></tr></thead>
        <tbody>${ML.PHASES.map(ph => `<tr><td><b>${ph.w}</b></td><td>${ph.phase}</td><td class="num">${ph.sets}</td><td class="num">${ph.rpe}</td></tr>`).join('')}</tbody>
      </table>
      <div class="stack" style="margin-top:10px;gap:6px">
        ${ML.PHASES.map(ph => `<p class="tiny muted" style="margin:0"><b style="color:var(--text)">${ph.w}:</b> ${ph.note}</p>`).join('')}
      </div>
    </div>

    <div class="section-title">الكارديو والخطوات</div>
    <div class="card"><p class="small" style="margin:0">${goal.cardio}</p></div>

    <div class="section-title">نموذج يوم أكل</div>
    <div class="card">
      ${p.meals.meals.map(m => `
        <div class="meal">
          <div class="meal-head"><b>${m.name}</b><small>${fmt(m.k)} سعرة · ${m.p} بروتين</small></div>
          <div class="meal-items">${m.items.map(i => `<span>${i.name} — ${i.label}</span>`).join('')}</div>
        </div>`).join('')}
      <div class="kv" style="margin-top:10px"><span>إجمالي اليوم</span><b>${fmt(p.meals.tot.k)} سعرة · ${p.meals.tot.p}P / ${p.meals.tot.c}C / ${p.meals.tot.f}F</b></div>
      <p class="tiny muted" style="margin-top:8px">الأرقام تقريبية للوزن المطبوخ/الخام زي ما هو مكتوب. الفرق عن هدفك ${diff >= 0 ? '+' : ''}${fmt(diff)} سعرة — عدّل الكميات 5–10% لو محتاج.</p>
    </div>

    <div class="note" style="margin-top:12px">${IC.info}<span>${goal.note}</span></div>

    <div class="row" style="margin-top:14px;gap:9px">
      <button class="btn" id="copyPlan" style="flex:1">${IC.copy} انسخ الخطة</button>
      <button class="btn ghost" id="printPlan" style="flex:0 0 auto">${IC.print} طباعة</button>
    </div>
    <p class="tiny muted center" style="margin-top:10px">الحساب بمعادلة Mifflin-St Jeor. النتايج بتتظبط كل أسبوعين على حسب الوزن الحقيقي.</p>`;
  }

  /* ---------- الراوتر ---------- */
  let lastPlan = null;
  let suppFilter = 'الكل';

  function route() {
    const h = (location.hash || '#/home').replace(/^#\/?/, '');
    const [page, arg] = h.split('/');
    let html = '', tab = page;

    switch (page) {
      case 'plan': html = pagePlan(); break;
      case 'supplements': html = pageSupplements(suppFilter); break;
      case 'steroids': html = pageSteroids(); break;
      case 'courses': html = pageCourses(); break;
      case 'lesson': html = pageLesson(arg); tab = 'courses'; break;
      case 'privacy': html = pagePrivacy(); tab = 'home'; break;
      case 'terms': html = pageTerms(); tab = 'home'; break;
      default: html = pageHome(); tab = 'home';
    }

    app.innerHTML = html;
    app.style.animation = 'none'; void app.offsetWidth; app.style.animation = '';
    $$('.tab').forEach(t => t.classList.toggle('on', t.dataset.tab === tab));
    window.scrollTo({ top: 0, behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' });

    if (page === 'plan') initPlanForm();
    if (page === 'supplements') initSuppChips();
    if (page === 'lesson') initLesson();
  }

  /* ---------- أحداث الصفحات ---------- */
  function initPlanForm() {
    const form = $('#planForm');
    if (!form) return;
    let sex = 'male', goal = 'cut', place = 'gym';

    $('#segSex').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      sex = b.dataset.v;
      $$('#segSex button').forEach(x => x.classList.toggle('on', x === b));
    });
    $('#segPlace').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      place = b.dataset.v;
      $$('#segPlace button').forEach(x => x.classList.toggle('on', x === b));
    });
    $('#goalGrid').addEventListener('click', e => {
      const b = e.target.closest('.goal'); if (!b) return;
      goal = b.dataset.v;
      $$('#goalGrid .goal').forEach(x => x.classList.toggle('on', x === b));
    });

    form.addEventListener('submit', ev => {
      ev.preventDefault();
      const weight = parseFloat($('#pweight').value);
      const height = parseFloat($('#pheight').value);
      const age = parseFloat($('#page').value);
      if (!weight || weight < 30 || weight > 250) return toast('اكتب وزن صحيح (30–250 كجم)');
      if (!height || height < 120 || height > 230) return toast('اكتب طول صحيح (120–230 سم)');
      if (!age || age < 14 || age > 90) return toast('اكتب عمر صحيح (14–90 سنة)');

      lastPlan = calcPlan({
        name: ($('#pname').value || '').trim().slice(0, 40),
        sex, weight, height, age,
        activity: parseFloat($('#pact').value),
        goal, place, days: parseInt($('#pdays').value, 10)
      });
      $('#planOut').innerHTML = planHTML(lastPlan);
      $('#planOut').scrollIntoView({ behavior: 'smooth', block: 'start' });

      $('#copyPlan').addEventListener('click', copyPlan);
      $('#printPlan').addEventListener('click', () => window.print());
    });
  }

  function copyPlan() {
    if (!lastPlan) return;
    const text = planText(lastPlan);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => toast('الخطة اتنسخت — ابعتاها للعميل'), () => fallbackCopy(text));
    } else fallbackCopy(text);
  }
  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast('الخطة اتنسخت'); } catch (e) { toast('مش قادر أنسخ — استخدم الطباعة'); }
    ta.remove();
  }

  function initSuppChips() {
    const box = $('#suppChips');
    if (!box) return;
    box.addEventListener('click', e => {
      const b = e.target.closest('.chip'); if (!b) return;
      suppFilter = b.dataset.cat;
      app.innerHTML = pageSupplements(suppFilter);
      initSuppChips();
    });
  }

  function initLesson() {
    const btn = $('#markDone');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const done = store.get('courses', {});
      const id = btn.dataset.id;
      if (done[id]) delete done[id]; else done[id] = true;
      store.set('courses', done);
      app.innerHTML = pageLesson(id);
      initLesson();
      toast(done[id] ? 'الدرس اتسجل خلص' : 'الدرس اتشال من المكتمل');
    });
  }

  /* ---------- رسومات الحركة (SVG مرسومة من Everkinetic) ---------- */
  let artP = null;
  function loadArt(cb) {
    if (window.ML_ART && window.ML_ART.squat && window.ML_ART.calf) return cb(window.ML_ART);
    if (artP) { artP.then(cb); return; }
    const one = n => new Promise(res => {
      const s = document.createElement('script');
      s.src = 'anim/fig-' + n + '.js?v=8';
      s.onload = res; s.onerror = res;
      document.head.appendChild(s);
    });
    artP = Promise.all([one(1), one(2), one(3)]).then(() => window.ML_ART || {});
    artP.then(cb);
  }

  /* ---------- شيت الحركة ---------- */
  const EQ = { squat:'بار', hinge:'بار', bench:'بار', incline:'دمبل', row:'بار', pulldown:'كابل',
    press:'بار', lateral:'كابل', lunge:'ماشين', legpress:'ماشين', legcurl:'ماشين', curl:'بار',
    tri:'كابل', facepull:'كابل', calf:'بار', core:'وزن الجسم' };
  const NEAR = {
    row:      'Reverse Grips Bent Over Barbell Rows',
    press:    'Seated Military Press',
    pulldown: 'Pull Down: Underhand',
    lateral:  'Lateral Dumbbell Raises',
    lunge:    'Lunges: Barbell'
  };

  function openMoveSheet(mk) {
    const info = ML.MOVE_CUES && ML.MOVE_CUES[mk];
    if (!info) return;
    const m = ML.MOVES[mk];
    const el = document.createElement('div');
    el.className = 'sheet-wrap';
    el.innerHTML = `
      <div class="sheet">
        <div class="sheet-head">
          <b>${m.gym}</b>
          <button class="icon-btn" data-close aria-label="إغلاق">✕</button>
        </div>
        <div class="sheet-art"></div>
        <p class="tiny muted" style="margin:0 0 8px">الأداة في الجيم: ${EQ[mk] || 'وزن الجسم'}. في نسخة البيت: ${m.home}.</p>
        <ul class="clean">${info.cues.map(c => `<li>${c}</li>`).join('')}</ul>
      </div>`;
    document.body.appendChild(el);
    document.body.style.overflow = 'hidden';
    const close = () => { el.remove(); document.body.style.overflow = ''; };
    el.addEventListener('click', e => { if (e.target === el || e.target.closest('[data-close]')) close(); });
    loadArt(all => {
      const a = all && all[mk];
      const box = el.querySelector('.sheet-art');
      if (!a) { if (box) box.remove(); return; }
      const one = d => '<svg viewBox="0 0 ' + a.w + ' ' + a.h + '" aria-hidden="true"><path d="' + d + '" fill="currentColor" fill-rule="evenodd"/></svg>';
      const near = NEAR[mk];
      box.innerHTML = (near ? '<p class="near-tag">حركة قريبة: ' + near + ' — مش نفس التمرين</p>' : '')
        + '<div class="sheet-move" role="img" aria-label="' + m.gym + '">'
        + '<span class="fr fr-a">' + one(a.r) + '</span><span class="fr fr-b">' + one(a.t) + '</span></div>'
        + '<p class="credit">رسومات التمارين من <a href="https://github.com/everkinetic/data" target="_blank" rel="noopener">Everkinetic</a> — '
        + 'بترخيص <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. '
        + 'التعديل: تلوين الرسومات بباليت التطبيق فقط.</p>';
    });

  }

  document.addEventListener('click', e => {
    const b = e.target.closest('.play');
    if (b) { e.preventDefault(); openMoveSheet(b.dataset.move); }
  });

  /* ---------- تشغيل ---------- */
  window.addEventListener('hashchange', route);
  document.addEventListener('DOMContentLoaded', route);
  if (document.readyState !== 'loading') route();

  $('#shareBtn') && $('#shareBtn').addEventListener('click', () => {
    const url = location.origin + location.pathname;
    if (navigator.share) { navigator.share({ title: 'معمل العضلات', url }).catch(() => {}); }
    else { fallbackCopy(url); }
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();
