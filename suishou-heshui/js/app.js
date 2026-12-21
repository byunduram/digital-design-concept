// 随手喝水: 상태는 이 브라우저에 저장된다. 화면마다 상태를 읽어 글자·막대·선택을 그린다.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const page = location.pathname.split('/').pop().replace('.html', '') || 'home', KEY = 'suishou-heshui';

  const FIRST = {
    total: 1200, count: 6, week: 4600, goal: 1800, rest: 800,
    last: { drink: '清茶', ml: 200, from: '手动记录', time: '14:20' },
    prev: { drink: '白水', ml: 200, from: '常用玻璃杯', time: '11:40' },
    caps: [200, 350, 250], cup: 0, drink: '白水', ml: 200, custom: false,
    pick: 0, pickMl: 200, goalNew: 1800,
    plan: { time: [9, 18], gap: 60, days: [1, 1, 1, 1, 1, 1, 1] }, edit: null, off: { 'reminders-1': true },
  };
  let s = structuredClone(FIRST);
  try { s = Object.assign(s, JSON.parse(localStorage.getItem(KEY))); } catch {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };

  const CUPS = ['常用玻璃杯', '随行杯', '马克杯'], WEEK = '一二三四五六日';
  const num = n => n.toLocaleString('en-US'), hh = h => String((h + 24) % 24).padStart(2, '0') + ':00';
  const daysText = d => d.every(Boolean) ? '每天' : d.some(Boolean) ? '周' + [...WEEK].filter((_, i) => d[i]).join('、') : '未选择';

  const draw = () => {
    const left = s.goal - s.total, pct = Math.min(100, Math.round(s.total / s.goal * 100)), after = s.total + s.ml, p = s.edit ?? s.plan;
    const text = {
      total: num(s.total), done: `已完成 ${pct}%`, doneShort: left > 0 ? `今日 ${pct}%` : '已达成目标',
      left: left > 0 ? `还差 ${num(left)} mL` : '今天的目标已完成', week: num(s.week), count: `共 ${s.count} 次`,
      lastDrink: s.last.drink, lastMl: s.last.ml + ' mL', lastFrom: s.last.from, lastTime: s.last.time,
      prevDrink: s.prev.drink, prevMl: s.prev.ml + ' mL', prevFrom: s.prev.from, prevTime: s.prev.time,
      rest: `查看另外 ${s.count - 2} 次记录 · ${num(s.rest)} mL ›`,
      cap0ml: s.caps[0] + ' mL', cap1ml: s.caps[1] + ' mL', cap2ml: s.caps[2] + ' mL', quick: `记一杯 +${s.caps[0]} mL`,
      cupName: CUPS[s.cup], ml: String(s.ml), after: num(after) + ' mL', confirm: `确认记录 · ${s.ml} mL`,
      afterLeft: s.goal > after ? `距自定目标还有 ${num(s.goal - after)} mL` : '今天的自定目标已达成',
      pickName: CUPS[s.pick], pickNo: '杯型 0' + (s.pick + 1), pickMl: String(s.pickMl),
      goalText: `自定目标 ${num(s.goal)} mL`, goalDay: `${num(s.goal)} mL / 天`, goalNew: num(s.goalNew),
      goalCups: `约 ${Math.ceil(s.goalNew / 200)} 杯 × 200 mL`, goalBtn: `保存目标 · ${num(s.goalNew)} mL`,
      't-up0': hh(p.time[0] - 1), 't-now0': hh(p.time[0]), 't-dn0': hh(p.time[0] + 1),
      't-up1': hh(p.time[1] - 1), 't-now1': hh(p.time[1]), 't-dn1': hh(p.time[1] + 1),
      cover: `覆盖 ${p.time[1] - p.time[0]} 小时 · 仅在此时段内提醒`, plan: `${daysText(p.days)} ${hh(p.time[0])}—${hh(p.time[1])}`,
      planGap: `每 ${p.gap} 分钟提醒一次`, daysText: daysText(p.days), planTime: `${hh(p.time[0])}—${hh(p.time[1])}`, planEvery: `日间 · 每 ${p.gap} 分钟`,
    };
    $$('[data-text]').forEach(el => { el.textContent = text[el.dataset.text]; });

    // 고른 것만 보이기: drink-白水, ml-200, cup-0, pick-0
    const on = { drink: s.drink, ml: s.custom ? '0' : String([100, 200, 350].includes(s.ml) ? s.ml : 0), cup: String(s.cup), pick: String(s.pick) };
    $$('[data-show]').forEach(el => { const [k, v] = el.dataset.show.split('-'); el.hidden = on[k] !== v; });

    // 막대·눈금 자리
    const part = (n, style) => $$(`[data-part=${n}]`).forEach(el => Object.assign(el.style, style));
    const w = Math.max(7, Math.min(145, 145 * s.total / s.goal)), tall = 77 * Math.min(1, s.total / s.goal);
    part('bar', { width: w + 'px', height: '7px' });
    part('bar-dot', { left: 34 + w - 7 + 'px' });
    part('today-bar', { height: tall + 'px', width: '20px', top: 382 - tall + 'px' });
    part('today-shine', { top: 385.5 - tall + 'px' });
    part('mark', { left: 34 + (s.ml - 50) * 310 / 450 + 'px' });
    const cup = 35 + (s.pickMl - 50) / 450 * 318, goal = 41 + (s.goalNew - 1000) / 100 * 19.27;
    part('cap-dot', { left: cup - 8 + 'px' });
    part('cap-line', { width: Math.max(4, cup - 32) + 'px' });
    part('goal-line', { left: goal - 1.5 + 'px' });
    part('goal-dot', { left: goal - 4 + 'px' });
    if (page === 'goal') $$('[data-text=goalNew]')[1].style.left = goal + 'px';

    // 알림 시간: 간격 단추와 요일
    const gaps = $$('[data-part=gap-bg]');
    if (gaps.length) {
      const no = gaps[3].getAttribute('src'), yes = gaps[1].dataset.on ??= gaps[1].getAttribute('src');
      [30, 60, 90].forEach((g, i) => { gaps[i].src = p.gap === g ? yes : no; });
      $$('[data-gap]').forEach(t => { const y = +t.dataset.gap === p.gap; t.style.color = y ? '#347dcc' : '#657f95'; t.style.fontWeight = y ? 700 : 400; });
      $$('[data-part=day-bg]').forEach((el, i) => el.classList.toggle('off', !p.days[i]));
      $$('[data-day]').forEach((el, i) => el.classList.toggle('off', !p.days[i]));
    }

    // 스위치
    $$('[data-act=sw]').forEach((b, i) => {
      const off = !!s.off[page + '-' + i];
      b.setAttribute('role', 'switch'); b.setAttribute('aria-checked', String(!off));
      b.classList.toggle('sw-off', off);
    });
  };

  const go = p => { location.href = p + '.html'; };
  const fromHere = () => history.length > 1 && document.referrer.startsWith(location.origin);
  const back = () => { if (fromHere()) history.back(); else go('home'); };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const useCup = i => { s.cup = i; s.ml = s.caps[i]; s.drink = '白水'; s.custom = false; };
  const ACT = {
    cup: i => { useCup(+i); s.pick = +i; s.pickMl = s.caps[i]; save(); go('add'); },
    drink: d => { s.drink = d; },
    ml: v => { if (+v) { s.ml = +v; s.custom = false; } else s.custom = true; },
    step: d => { s.ml = clamp(s.ml + +d, 50, 500); s.custom = false; },
    confirm: () => {
      s.rest += s.prev.ml; s.prev = s.last;
      s.last = { drink: s.drink, ml: s.ml, from: CUPS[s.cup], time: new Date().toTimeString().slice(0, 5) };
      s.total += s.ml; s.week += s.ml; s.count += 1; save(); go('records');
    },
    pick: i => { s.pick = +i; s.pickMl = s.caps[i]; },
    cap: d => { s.pickMl = clamp(s.pickMl + +d, 50, 500); },
    saveCup: () => { s.caps[s.pick] = s.pickMl; useCup(s.pick); save(); back(); },
    goal: v => { s.goalNew = +v; },
    saveGoal: () => { s.goal = s.goalNew; save(); back(); },
    time: a => { const [i, d] = a.split(':').map(Number), t = s.edit.time, v = t[i] + d; if (v >= 0 && v <= 23 && (i ? v > t[0] : v < t[1])) t[i] = v; },
    gap: g => { s.edit.gap = +g; },
    day: i => { s.edit.days[i] = s.edit.days[i] ? 0 : 1; },
    savePlan: () => { s.plan = s.edit; s.edit = null; save(); go('reminders'); },
    sw: (_, el) => { const k = page + '-' + $$('[data-act=sw]').indexOf(el); s.off[k] = !s.off[k]; },
  };
  $('.app').addEventListener('click', e => {
    const a = e.target.closest('[data-act], [data-back]');
    if (!a) return;
    if (!a.dataset.act) { if (fromHere()) { e.preventDefault(); history.back(); } return; }
    e.preventDefault();
    const [k, ...v] = a.dataset.act.split(':');
    ACT[k](v.join(':'), a); save(); draw();
  });

  // 휴대폰에서는 390 폭 디자인을 화면 폭에 맞춘다
  const fit = () => document.documentElement.style.setProperty('--z', innerWidth <= 480 ? innerWidth / 390 : 1);
  fit(); addEventListener('resize', fit);

  // 저장하지 않고 나간 편집은 화면을 새로 열 때 되돌린다
  s.edit = page === 'period' ? structuredClone(s.plan) : null;
  if (page === 'goal') s.goalNew = s.goal;
  draw();
  addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
})();
