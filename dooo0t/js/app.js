// dooo0t: 사진 한 장으로 배치·바탕·물방울을 바꾸는 편집기. 미리보기는 상태를 보고 SVG 로 그린다.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const KEY = 'dooo0t', W = 340, H = 302, PHOTO = 'assets/photo.jpg';
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  // 저장되는 것: 사진을 골랐는지, 편집 내용, 되돌리기 목록
  const FIRST = {
    split: 'side', pos: 'left', ratio: 'full', percent: 50, note: '照片已就绪',
    bgType: 'solid', bg: 0, shape: 'circle', dist: 'random', size: 28, diff: 0, count: 18,
    before: DOTS.rand, after: null, gen: 'after', erased: [0, 0, 0], live: { dots: true, original: false },
  };
  let s = structuredClone(FIRST), photo = false, undo = [], redo = [], saved = false;
  try { const o = JSON.parse(sessionStorage.getItem(KEY)); if (o) { ({ photo, undo, redo, saved } = o); s = o.s ?? s; } } catch {}
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify({ s, photo, undo: undo.slice(-30), redo, saved })); } catch {} };
  const mark = () => { undo.push(structuredClone(s)); redo = []; saved = false; };

  // 화면에만 있는 상태
  let view = 'upload', picked = false, erasing = false, playing = false, plain = false, effect = null, tuned = false;

  // 바탕
  const SOLID = [['#b8f1f5', '水蓝'], ['#cbe7d9', '薄荷绿'], ['#f1dcd0', '暖珊瑚粉'], ['#e3def2', '薰衣草'], ['#f7edca', '奶油黄'], ['#ffffff', '纯白']];
  const GRAD = [[['#bef4eb', '#fce7cf', '#e8e3f5'], '薄荷晨曦'], [['#fcd5c4', '#fdefd0'], '蜜桃'], [['#ded8f6', '#c9ebf1'], '紫霞湖蓝'], [['#fcf2c8', '#d5f2df'], '柠檬薄荷'], [['#bfe5f7', '#e0f6ef'], '晴空'], [['#f0ede5', '#d8dcd7'], '石灰']];
  const grid = (u, c) => k => `<path d="M${u * k} 0V${u * k}M0 ${u * k}H${u * k}" stroke="${c}" stroke-opacity=".6" stroke-width="2"/>`;
  const dots = (u, c) => k => `<circle cx="${u * k / 2}" cy="${u * k / 2}" r="${1.5 * k}" fill="${c}" fill-opacity=".65"/>`;
  const TEX = [
    ['#ecf3ee', 9, grid(9, '#a6c9ba'), '浅绿格纹', '格纹纹理'], ['#f5f0e8', 8, dots(8, '#949e94'), '灰色小圆点', '圆点纹理'],
    ['#f2e5de', 8, k => `<path d="M0 0H${4 * k}V${8 * k}H0z" fill="#dbbdb0" fill-opacity=".65"/>`, '珊瑚条纹', '条纹纹理'],
    ['#f9f6ee', 22, k => `<path d="M0 0H${11 * k}V${22 * k}H${22 * k}V${11 * k}H0z" fill="#c8eee5"/>`, '薄荷棋盘格', '棋盘格纹理'],
    ['#e8e5f5', 11, grid(11, '#b5add9'), '薰衣草格纹', '格纹纹理'], ['#f7f2d6', 10, dots(10, '#bfb073'), '奶黄圆点', '圆点纹理'],
  ];
  // 바탕 칠: [정의, 칠 이름]. w·h 는 칠할 넓이, k 는 무늬 배율
  const paint = (type, i, w, h, k) => {
    if (type === 'solid') return ['', SOLID[i][0]];
    if (type === 'gradient') {
      const c = GRAD[i][0], n = c.length - 1;
      return [`<linearGradient id="bg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${w * .71}" y2="${h * .71}">${c.map((x, j) => `<stop offset="${n === 2 ? [0, .52, 1][j] : j}" stop-color="${x}"/>`).join('')}</linearGradient>`, 'url(#bg)'];
    }
    const [base, u, draw] = TEX[i];
    return [`<pattern id="bg" patternUnits="userSpaceOnUse" width="${u * k}" height="${u * k}"><path d="M0 0H${u * k}V${u * k}H0z" fill="${base}"/>${draw(k)}</pattern>`, 'url(#bg)'];
  };
  const swatch = (type, i) => {
    const [def, fill] = paint(type, i, 47, 44, 1);
    return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="47" height="44"><defs>${def}</defs><path d="M0 0H47V44H0z" fill="${fill}"/></svg>`)}")`;
  };

  // 사진·바탕 칸
  const boxes = () => {
    const w = { full: W, '1:1': 302, '4:5': 241.6 }[s.ratio], x = (W - w) / 2, p = s.percent / 100;
    if (s.split === 'single') return { x, w, a: [x, 0, w, H], b: null };
    if (s.split === 'side') {
      const a = w * p;
      return { x, w, a: [s.pos === 'right' ? x + w - a : x, 0, a, H], b: [s.pos === 'right' ? x : x + a, 0, w - a, H] };
    }
    const a = H * p;
    return { x, w, a: [x, s.pos === 'bottom' ? H - a : 0, w, a], b: [x, s.pos === 'bottom' ? 0 : a, w, H - a] };
  };
  const points = () => {
    const all = s.dist === 'grid' ? DOTS.grid : s.gen === 'after' && s.after ? s.after : s.before;
    return all.slice(0, s.count).map((p, i) => [...p, i]).filter(p => !s.erased[Math.min(2, Math.floor(p[1] * 3))]);
  };
  const shape = d => ({
    circle: `<circle r="${d / 2}"`, square: `<rect x="${-d / 2}" y="${-d / 2}" width="${d}" height="${d}"`,
    diamond: `<rect x="${-d / 2}" y="${-d / 2}" width="${d}" height="${d}" transform="rotate(45)"`,
  }[s.shape]);

  const rect = ([x, y, w, h], more) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${more}/>`;
  const image = ([x, y, w, h], more = '') => `<image href="${PHOTO}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" ${more}/>`;
  let moving = [];
  const canvas = withDots => {
    const { x, w, a, b } = boxes(), [def, fill] = paint(s.bgType, s.bg, W, H, 1.85), full = [x, 0, w, H];
    if (plain) return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="编辑前的照片"><defs><clipPath id="edge">${rect(full, 'rx="4"')}</clipPath></defs><g clip-path="url(#edge)">${image(full)}</g></svg>`;
    let on = '', cut = '';
    if (withDots) for (const [u, v, small, i] of points()) {
      const d = 12 * s.size / 28 * (small ? 1 - s.diff / 100 : 1);
      on += `<g data-i="${i}" transform="translate(${a[0] + u * a[2]} ${a[1] + v * a[3]})">${shape(d)}/></g>`;
      if (b) cut += shape(d).replace(/transform="(.*?)"|$/, (_, t) => `data-i="${i}" transform="translate(${b[0] + u * b[2]} ${b[1] + v * b[3]}) ${t ?? ''}"`) + '/>';
    }
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="作品预览"><defs>${def}<clipPath id="edge">${rect(full, 'rx="4"')}</clipPath><clipPath id="pa">${rect(a, '')}</clipPath><clipPath id="holes">${cut}</clipPath></defs>
<g clip-path="url(#edge)">${rect(full, `fill="${fill}"`)}<g clip-path="url(#pa)">${image(a, 'class="shot"')}<g fill="${fill}">${on}</g></g>${b && cut ? `<g clip-path="url(#holes)">${image(b, 'class="shot"')}</g>` : ''}</g></svg>`;
  };

  // 실황 미리보기: 점이 천천히 떠다니고, 원본 실황이면 사진이 조금씩 움직인다
  let timer = 0;
  const animate = () => {
    cancelAnimationFrame(timer);
    if (!playing) return;
    const c = $(`#${view} .canvas svg`), els = $$('[data-i]', c).map(el => [el, el.getAttribute('transform'), +el.dataset.i]), shots = $$('.shot', c).map(el => [el, +el.getAttribute('x') + el.getAttribute('width') / 2, +el.getAttribute('y') + el.getAttribute('height') / 2]), t0 = performance.now();
    const step = now => {
      const t = (now - t0) / 1000;
      if (s.live.dots) els.forEach(([el, base, i]) => el.setAttribute('transform', `translate(${5 * Math.sin(t * 1.3 + i * 1.7)} ${6 * Math.sin(t * 1.1 + i * 2.3)}) ${base}`));
      if (s.live.original) shots.forEach(([el, x, y]) => { const k = 1.05 + .05 * Math.sin(t * .9 - 1.5); el.setAttribute('transform', `translate(${x} ${y}) scale(${k}) rotate(${.8 * Math.sin(t * .7)}) translate(${-x} ${-y})`); });
      timer = requestAnimationFrame(step);
    };
    timer = requestAnimationFrame(step);
  };

  const SPLIT = { side: '▥  左右拼接', stack: '▤  上下拼接', single: '▣  单图' }, POS = { left: '主图在左', right: '主图在右', top: '主图在上', bottom: '主图在下' };
  const draw = () => {
    const list = { solid: SOLID, gradient: GRAD, texture: TEX }[s.bgType], name = s.bgType === 'texture' ? TEX[s.bg][3] : list[s.bg][1], type = { solid: '纯色', gradient: '渐变', texture: '纹理' }[s.bgType];
    const ratio = { full: '原始', '1:1': '1 : 1', '4:5': '4 : 5' }[s.ratio];
    const badge = { layout: s.note, background: s.bgType === 'texture' ? TEX[s.bg][4] : type + '底图', dots: tuned ? '调整参数' : '实时预览', live: playing ? '实况预览' : '即时预览' }[view] ?? '即时预览';
    const text = {
      splitLabel: SPLIT[s.split], positionLabel: POS[s.pos] + ' ⌄', ratioLabel: '比例 ' + ratio, proportionLabel: s.percent + '%',
      editorContext: ['布局', SPLIT[s.split].slice(3), s.split !== 'single' && !['left'].includes(s.pos) && POS[s.pos], s.split !== 'single' && s.percent !== 50 && `主图占比 ${s.percent}%`, s.ratio !== 'full' && '比例 ' + ratio].filter(Boolean).join(' · '),
      sizeLabel: s.size, differenceLabel: s.diff, countLabel: s.count, artStatus: saved ? '●  演示完成' : '●  待导出',
      albumSelectionLabel: picked ? '已选择 1 张照片' : '尚未选择照片', badge: '●  ' + badge, bgNote: `底图 · ${type} · ${name}`, playLabel: playing ? 'Ⅱ  停止预览' : '▷  预览动态效果',
    };
    $$('[data-text]').forEach(el => { el.textContent = text[el.dataset.text]; });
    const e = effect ?? s, eff = (a, b) => e.shape === a && e.dist === b, random = s.dist === 'random';
    const show = {
      beforeSelected: plain, afterSelected: !plain, albumSelected: picked, erasing, circle: s.shape === 'circle', square: s.shape === 'square', diamond: s.shape === 'diamond', grid: !random, random,
      randomTouched: random && !!s.after, showRandomBefore: s.gen === 'before', showRandomAfter: s.gen === 'after', liveDots: s.live.dots, liveOriginal: s.live.original,
      'Six Effects/Circle-Random': eff('circle', 'random'), 'Six Effects/Square-Random': eff('square', 'random'), 'Six Effects/Diamond-Random': eff('diamond', 'random'),
      'Six Effects/Circle-Uniform': eff('circle', 'grid'), 'Six Effects/Square-Uniform': eff('square', 'grid'), 'Six Effects/Diamond-Uniform': eff('diamond', 'grid'),
    };
    for (const p in POS) show['photo' + p[0].toUpperCase() + p.slice(1)] = s.split !== 'single' && s.pos === p;
    for (let i = 0; i < 6; i++) show['bg' + i] = s.bg === i;
    $$('[data-show]').forEach(el => { el.hidden = !show[el.dataset.show]; });

    const fill = { size: 1.9 * s.size, difference: 1 + 3.7 * s.diff, count: s.count * 19 / 3, percent: 1.93 * s.percent };
    $$('[data-fill]').forEach(el => { el.style.width = fill[el.dataset.fill] + 'px'; });
    $$('[data-thumb]').forEach(el => { el.style.left = Math.max(0, fill[el.dataset.thumb] - 8) + 'px'; });
    const now = { size: [s.size, 12, 56], difference: [s.diff, 0, 50], count: [s.count, 18, 30], percent: [s.percent, 35, 65] };
    $$('.slider').forEach(el => { const [v, a, b] = now[el.dataset.act.slice(6)]; el.setAttribute('aria-valuenow', v); el.setAttribute('aria-valuemin', a); el.setAttribute('aria-valuemax', b); });
    $$('[data-act^="bgtype:"]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.act.endsWith(s.bgType))));
    $$('[data-act^="swatch:"]').forEach(el => { const i = +el.dataset.act.slice(7); el.style.background = swatch(s.bgType, i); el.setAttribute('aria-label', s.bgType === 'texture' ? TEX[i][3] : list[i][1]); });
    $$('[data-act^="live:"]').forEach(el => { el.setAttribute('role', 'switch'); el.setAttribute('aria-checked', String(s.live[el.dataset.act.slice(5)])); });

    // 바꾼 설정은 단추를 밝히고, 화면 비율이 좁으면 표지와 단추를 그림 안쪽으로 모은다
    $$('[data-act="open:position"]').forEach(el => el.classList.toggle('set', s.split !== 'single' && !['left', 'top'].includes(s.pos)));
    $$('[data-act="open:ratio"]').forEach(el => el.classList.toggle('set', s.ratio !== 'full'));
    const inset = boxes().x;
    $$('[data-part=badge]').forEach(el => { el.style.transform = `translateX(${inset}px)`; });
    $$('[data-act=undo], [data-act=redo]').forEach(el => { el.style.transform = `translateX(${-inset}px)`; });

    $$('.canvas').forEach(el => { el.innerHTML = el.closest('.view').id === view ? canvas(!['layout', 'background'].includes(view)) : ''; });
    animate();
  };

  const VIEWS = $$('.view').map(v => v.id);
  const route = () => {
    const to = location.hash.slice(1);
    view = VIEWS.includes(to) && (photo || to === 'upload') ? to : photo && to !== 'upload' ? 'layout' : 'upload';
    playing = plain = erasing = tuned = false; effect = null; close();
    $$('.view').forEach(v => { v.hidden = v.id !== view; });
    $(`#${view} .scroll`).scrollTop = 0;
    document.title = $('#' + view).dataset.title + ' · dooo0t';
    draw();
  };
  const go = to => { if (location.hash.slice(1) === to) route(); else location.hash = to; };
  const close = () => { $$('.sheet, .dim').forEach(el => { el.hidden = true; }); };
  const open = id => { close(); if (id === 'picker') picked = false; $('.dim').hidden = false; $('#sheet-' + id).hidden = false; };
  const edit = (change, note) => { mark(); Object.assign(s, change); if (note) s.note = note; };
  const step = (key, v, a, b) => { const n = clamp(v, a, b); if (n !== s[key]) { edit({ [key]: n }, key === 'percent' ? `占比 ${n}%` : ''); tuned = true; } };

  // 새 무작위 배치: 서로 너무 붙지 않게 30개
  const scatter = () => Array.from({ length: 30 }).reduce(list => {
    let best = null, far = -1;
    for (let i = 0; i < 12; i++) {
      const p = [.07 + Math.random() * .86, .05 + Math.random() * .9], d = Math.min(9, ...list.map(q => Math.hypot((p[0] - q[0]) * .56, p[1] - q[1])));
      if (d > far) { far = d; best = p; }
    }
    list.push([...best, list.length % 3 ? 0 : 1]); return list;
  }, []);

  const ACT = {
    close, open, go,
    pickPhoto: () => { picked = !picked; },
    usePhoto: () => { photo = true; s = structuredClone(FIRST); undo = []; redo = []; saved = false; save(); go('layout'); },
    undo: () => { if (undo.length) { redo.push(s); s = undo.pop(); } },
    redo: () => { if (redo.length) { undo.push(s); s = redo.pop(); } },
    split: v => { edit({ split: v, pos: v === 'stack' ? 'top' : 'left' }, SPLIT[v].slice(3)); close(); },
    pos: v => { edit({ pos: v, split: v === 'top' || v === 'bottom' ? 'stack' : 'side' }, POS[v]); close(); },
    ratio: v => { edit({ ratio: v === '原始' ? 'full' : v }, v === '原始' ? '比例 原始' : '比例 ' + v); close(); },
    crop: () => { edit({ ratio: '1:1' }, '裁切 1:1'); close(); },
    setPercent: v => { step('percent', +v, 35, 65); close(); },
    percent: d => step('percent', s.percent + +d, 35, 65),
    bgtype: v => edit({ bgType: v, bg: v === s.bgType ? s.bg : 0 }),
    swatch: v => edit({ bg: +v }),
    shape: v => edit({ shape: v }), dist: v => edit({ dist: v }),
    size: d => step('size', s.size + +d, 12, 56), difference: d => step('diff', s.diff + +d, 0, 50), count: d => step('count', s.count + +d, 18, 30),
    random: () => { const cur = s.gen === 'after' && s.after ? s.after : s.before; edit({ dist: 'random', before: cur, after: s.after ? scatter() : DOTS.rand2, gen: 'after', erased: [0, 0, 0] }); },
    gen: v => { s.gen = v; },
    eraser: () => { erasing = !erasing; },
    erase: i => { const e = [...s.erased]; e[i] = 1; edit({ erased: e }); },
    restore: () => edit({ erased: [0, 0, 0] }),
    live: v => { edit({ live: { ...s.live, [v]: !s.live[v] } }); if (!s.live.dots && !s.live.original) playing = false; },
    play: () => { if (playing) playing = false; else if (s.live.dots || s.live.original) playing = true; else open('off'); },
    apply: () => go('export'),
    compare: v => { plain = v === 'before'; },
    done: () => { plain = false; saved = true; open('done'); },
    effects: () => go('effects'),
    effect: v => { const [a, b] = v.split(':'); effect = { shape: a, dist: b }; },
    useEffect: () => { if (effect) edit({ ...effect }); save(); go('dots'); },
  };
  $('.app').addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el || el.matches('.slider')) return;
    const i = el.dataset.act.indexOf(':'), k = i < 0 ? el.dataset.act : el.dataset.act.slice(0, i);
    ACT[k](i < 0 ? '' : el.dataset.act.slice(i + 1)); save(); draw();
  });

  // 막대를 끌거나 화살표 키로 값 바꾸기
  const VALUE = {
    size: x => ['size', Math.round(x / 1.9 / 4) * 4, 12, 56, 4], difference: x => ['diff', Math.round((x - 1) / 37) * 10, 0, 50, 10],
    count: x => ['count', Math.round(x / 38) * 6, 18, 30, 6], percent: x => ['percent', Math.round((x - 8) / 1.93 / 5) * 5, 35, 65, 5],
  };
  $$('.slider').forEach(el => {
    const kind = el.dataset.act.slice(6);
    const move = e => {
      const b = el.getBoundingClientRect(), [key, v, lo, hi] = VALUE[kind]((e.clientX - b.left) * el.offsetWidth / b.width), n = clamp(v, lo, hi);
      if (n !== s[key]) { s[key] = n; tuned = true; if (key === 'percent') s.note = `占比 ${n}%`; draw(); }
    };
    el.addEventListener('pointerdown', e => { mark(); el.setPointerCapture(e.pointerId); move(e); el.addEventListener('pointermove', move); });
    for (const t of ['pointerup', 'pointercancel']) el.addEventListener(t, () => { el.removeEventListener('pointermove', move); if (JSON.stringify(undo.at(-1)) === JSON.stringify(s)) undo.pop(); save(); });
    el.addEventListener('keydown', e => {
      const d = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key], [key, , lo, hi, by] = VALUE[kind](0);
      if (d) { e.preventDefault(); step(key, s[key] + d * by, lo, hi); save(); draw(); }
    });
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  // 휴대폰에서는 390 폭 디자인을 화면 폭에 맞춘다
  const fit = () => document.documentElement.style.setProperty('--z', innerWidth <= 480 ? innerWidth / 390 : 1);
  fit(); addEventListener('resize', fit);
  addEventListener('hashchange', route);
  route();
})();
