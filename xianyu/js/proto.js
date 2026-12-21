// 화면 상태(변수)와 버튼 규칙을 실행한다. 상태는 이 탭을 닫을 때까지 유지된다.
(() => {
  const KEY = 'xianyu-state', { vars, rules } = window.PROTO;
  const framed = window !== window.parent && new URLSearchParams(location.search).has('ov');
  let mem = {};
  const load = () => { try { return JSON.parse(sessionStorage.getItem(KEY)) || {} } catch { return mem } };
  const save = s => { mem = s; try { sessionStorage.setItem(KEY, JSON.stringify(s)) } catch {} };
  const get = name => { const s = load(); return name in s ? s[name] : vars[name] };
  const set = (name, value) => { const s = load(); s[name] = value; save(s) };

  // 값 계산: 글자·숫자 그대로, {v:변수}, {f:함수, a:[값…]}
  const val = x => {
    if (x === null || typeof x !== 'object') return x;
    if ('v' in x) return get(x.v);
    const a = x.a.map(val);
    switch (x.f) {
      case 'ADDITION': return a[0] + a[1];
      case 'EQUALS': return a[0] === a[1];
      case 'NOT_EQUAL': return a[0] !== a[1];
      case 'NOT': return !a[0];
      case 'AND': return a[0] && a[1];
      case 'OR': return a[0] || a[1];
    }
  };

  // 검색: 낱말에 맞는 상품(0 아이패드, 1 헤드폰, 2 카메라, 3 재킷)을 고른다
  const GOODS = [['ipad', 'apple', 'tablet'], ['headphone', 'audio', 'sony'], ['camera', 'canon', 'film'], ['jacket', 'fashion']];
  const HELP = [['trade', 'condition', 'item', 'order', 'payment'], ['shipping', 'delivery', 'track', 'logistics'], ['account', 'password', 'device', 'login', 'privacy']];
  const find = (sets, q) => { q = q.trim().toLowerCase(); return sets.map(ws => !!q && ws.some(w => q.includes(w) || (q.length > 1 && w.startsWith(q)))) };
  const ROWS = { 'matches/row43-1651': [0, 2], 'matches/row43-1664': [1, 3], 'matches/row43-1679': [3, 0], 'matches/row43-1692': [2, 1], 'matches/row43-1707': [3, 1], 'matches/row43-1720': [2, 0], 'matches/row43-1735': [1, 0], 'matches/row43-1748': [3, 2] };
  const search = word => {
    if (word) set('searchKeyword', word);
    let hit = find(GOODS, get('searchKeyword'));
    if (!hit.some(Boolean)) hit = [true, false, false, false]; // 원본과 같이 모르는 낱말이면 아이패드를 보여 준다
    hit.forEach((h, i) => set('matches/' + i, h));
    for (const [row, pair] of Object.entries(ROWS)) set(row, pair.some(i => hit[i]));
    set('keyboard', false);
    go('p10-results');
  };
  const help = word => {
    if (word) set('help/query', word);
    const q = get('help/query'), blank = !q.trim() || q === vars['help/query'], hit = find(HELP, q);
    hit.forEach((h, i) => { set('help/show' + i, blank || h); set('help/expand' + i, false) });
    set('help/none', !blank && !hit.some(Boolean));
    set('help/input', false);
  };

  const go = page => { (framed ? window.top : window).location.href = page + '.html' };
  const back = () => {
    if (framed) return close();
    if (history.length > 1 && document.referrer.startsWith(location.origin)) history.back(); else go('p07-home');
  };
  const open = page => {
    const f = document.createElement('iframe');
    f.className = 'overlay'; f.title = page; f.src = page + '.html?ov=1';
    document.querySelector('.app').append(f);
    f.addEventListener('load', () => f.contentWindow.focus());
  };
  const close = () => framed ? window.parent.postMessage('xianyu-close', location.origin) : back();
  addEventListener('message', e => {
    if (e.origin !== location.origin || e.data !== 'xianyu-close') return;
    [...document.querySelectorAll('iframe.overlay')].find(f => f.contentWindow === e.source)?.remove();
    render(); window.focus();
  });

  const run = list => {
    for (const [kind, a, b] of list) {
      if (kind === 'set') set(a, val(b));
      else if (kind === 'if') { const hit = a.find(([cond]) => cond === null || val(cond)); if (hit) run(hit[1]) }
      else if (kind === 'go') go(a);
      else if (kind === 'open') open(a);
      else if (kind === 'back') back();
      else if (kind === 'close') close();
      else if (kind === 'search') search(a);
      else if (kind === 'help') help(a);
    }
  };

  const render = () => {
    document.querySelectorAll('[data-show]').forEach(el => { el.hidden = !get(el.dataset.show) });
    document.querySelectorAll('[data-text]').forEach(el => { el.textContent = get(el.dataset.text) });
  };

  // 휴대폰에서는 390 폭 설계를 화면 폭에 맞춰 키우거나 줄인다
  const fit = () => document.documentElement.style.setProperty('--z', Math.min(innerWidth, 480) / 390);
  fit(); addEventListener('resize', fit);
  if (framed) document.documentElement.classList.add('framed');
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-n]');
    if (!el || e.ctrlKey || e.metaKey) return;
    const rule = rules[el.dataset.n];
    if (!rule) return;
    e.preventDefault(); run(rule); render();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && framed) return close();
    const on = document.activeElement;
    if ((e.key === 'Enter' || e.key === ' ') && on?.getAttribute('role') === 'button') { e.preventDefault(); return on.click() }
    // 화면 자판이 떠 있으면 진짜 자판으로도 칠 수 있게 한다
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const name = { Backspace: 'backspace', ' ': 'space' }[e.key] || e.key.toLowerCase();
    const key = [...document.querySelectorAll('[data-key]')].find(k => k.dataset.key === name && k.offsetParent);
    if (key) { e.preventDefault(); key.click() }
  });
  addEventListener('pageshow', render);
  render();
})();
