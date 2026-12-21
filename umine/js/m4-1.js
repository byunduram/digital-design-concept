const $ = id => document.getElementById(id);
const yen = n => '¥ ' + n.toLocaleString('en-US', { minimumFractionDigits: 2 });

// 2026년 11월 자료 (각도는 12시부터 시계 방향)
const DATA = {
  out: {
    title: '分类支出构成', trend: '每日消费趋势',
    cats: [
      { n: '餐饮美食', p: '41.2%', v: 1582, c: '#b0385e', a: [0, 148.5], count: 18 },
      { n: '居住物业', p: '31.3%', v: 1200, c: '#c93b5b', a: [150, 262.2] },
      { n: '交通出行', p: '12.5%', v: 480, c: '#d48b1c', a: [264.9, 309.1] },
      { n: '休闲购物', p: '12.1%', v: 464, c: '#6d54b5', a: [311.7, 354.9] },
      { n: '其他（3 项合并）', s: '其他', p: '2.9%', v: 114, c: '#ffb7c5', a: [357.4, 360], rest: true }
    ],
    now: [85.5, 73.3, 65.2, 77.4, 44.8, 26.5, 69.2, 52.9, 59], prev: [79.4, 69.2, 75.3, 59.1, 65.2, 48.9, 67.2, 56, 61.1],
    top: 264, start: 5
  },
  in: {
    title: '分类收入构成', trend: '每日收入趋势',
    cats: [{ n: '工资薪金', p: '100%', v: 8120.5, c: '#4c358f', a: [0, 359.99], count: 1 }],
    now: [91.6, 91.6, 91.6, 91.6, 91.6, 91.6, 91.6, 91.6, 26.5], prev: null, top: 8120.5, start: 8
  }
};
const DAYS = [1, 5, 8, 12, 15, 18, 22, 26, 30], STEP = 40.73, BASE = 91.6;
let kind = 'out', unit = 'month', offset = 0, picked = 0, chart = 'line', compare = true, at = 5;

const press = (btns, on) => btns.forEach(b => { b.setAttribute('aria-pressed', b === on); b.classList.toggle('is-on', b === on); });
const xy = deg => { const r = deg * Math.PI / 180; return (72 + 52.8 * Math.sin(r)).toFixed(2) + ' ' + (72 - 52.8 * Math.cos(r)).toFixed(2); };

/* 원형 차트와 순위 */
function drawCats() {
  const d = DATA[kind];
  $('catTitle').textContent = d.title;
  $('note').hidden = kind === 'in';
  $('arcs').innerHTML = d.cats.map((c, i) => `<path pathLength="1" style="--i:${i}" data-i="${i}" tabindex="0" role="button" aria-label="${c.n} ${c.p}" stroke="${c.c}" d="M${xy(c.a[0])}A52.8 52.8 0 ${c.a[1] - c.a[0] > 180 ? 1 : 0} 1 ${xy(c.a[1])}"/>`).join('');
  $('ranks').innerHTML = d.cats.map(c => `<li><a class="row${c.rest ? ' rest' : ''}" href="m16-2.html"><span><i style="background:${c.c}"></i>${c.n}<small>${c.p}</small></span>${yen(c.v)}</a></li>`).join('');
  pick(0);
}
function pick(i) {
  const c = DATA[kind].cats[picked = i];
  $('cName').textContent = c.s || c.n; $('cPct').textContent = c.p;
  $('pName').textContent = (c.s || c.n) + ' · ' + (c.count ? c.count + ' 笔' : c.p); $('pAmt').textContent = yen(c.v);
  [...$('arcs').children].forEach((p, k) => p.classList.toggle('is-on', k === i));
  [...$('ranks').children].forEach((l, k) => l.firstChild.classList.toggle('is-on', k === i));
}
$('arcs').addEventListener('click', e => e.target.dataset.i && pick(+e.target.dataset.i));
$('arcs').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(+e.target.dataset.i); } });
$('table').addEventListener('click', e => {
  const on = $('donutRow').hidden = !$('donutRow').hidden;
  $('table').setAttribute('aria-pressed', on); $('table').lastChild.textContent = on ? '环形图' : '数据表';
});

/* 추세 */
function drawTrend() {
  const d = DATA[kind], pts = a => a.map((y, i) => (i * STEP).toFixed(1) + ' ' + y).join('L');
  const showPrev = compare && d.prev;
  $('trendTitle').textContent = d.trend;
  $('compare').hidden = !d.prev;
  let s = '';
  if (chart === 'line') {
    if (showPrev) s += `<path class="prev" d="M${pts(d.prev)}"/>`;
    s += `<path class="now" pathLength="1" d="M${pts(d.now)}"/>`;
  } else {
    d.now.forEach((y, i) => {
      const x = i * 38.4;
      if (showPrev) s += `<rect class="bar-prev" x="${x}" y="${d.prev[i]}" width="5" height="${BASE - d.prev[i]}" rx="2"/>`;
      s += `<rect class="bar-now" style="--i:${i}" x="${x + (showPrev ? 6 : 1)}" y="${y}" width="${showPrev ? 5 : 9}" height="${BASE - y}" rx="2"/>`;
    });
  }
  $('plot').innerHTML = s + '<path class="guide"/><circle class="dot" r="4.58"/>';
  move(at);
}
function move(i) {
  at = i;
  const d = DATA[kind], line = chart === 'line', design = line && kind === 'out' && i === 5; // 처음 자리는 원본 좌표
  const x = design ? 199.4 : line ? i * STEP : i * 38.4 + (compare && d.prev ? 8.5 : 5.5), y = design ? 30.6 : d.now[i];
  $('plot').querySelector('.guide').setAttribute('d', `M${x} 10.2V${BASE}`);
  const dot = $('plot').querySelector('.dot'); dot.setAttribute('cx', x); dot.setAttribute('cy', y);
  const v = Math.round((BASE - d.now[i]) / (BASE - 26.5) * d.top * 100) / 100, tip = $('tip');
  tip.children[0].textContent = `11月${DAYS[i]}日`; tip.children[1].textContent = yen(v).replace(' ', '');
  tip.style.left = Math.max(0, Math.min(319 - tip.offsetWidth, x - 67.4)) + 'px';
}
const scrub = e => {
  const box = $('trend').getBoundingClientRect();
  const i = Math.round((e.clientX - box.left) / (chart === 'line' ? STEP : 38.4));
  const n = Math.max(0, Math.min(8, i)); if (n !== at) move(n);
};
$('trend').addEventListener('pointerdown', scrub);
$('trend').addEventListener('pointermove', e => (e.buttons || e.pointerType === 'mouse') && scrub(e));
$('compare').addEventListener('click', () => { compare = !compare; $('compare').setAttribute('aria-pressed', compare); drawTrend(); });
document.querySelectorAll('[data-chart]').forEach(b => b.addEventListener('click', () => {
  chart = b.dataset.chart;
  document.querySelectorAll('[data-chart]').forEach(o => o.setAttribute('aria-pressed', o === b));
  drawTrend();
}));

/* 기간: 자료는 2026년 11월만 있어 다른 기간은 빈 상태로 보인다 */
function name(o) {
  if (unit === 'month') { const d = new Date(2026, 10 + o, 1); return `${d.getFullYear()}年${d.getMonth() + 1}月`; }
  const md = d => `${d.getMonth() + 1}月${d.getDate()}日`;
  if (unit === 'day') return md(new Date(2026, 10, 30 + o));
  const a = new Date(2026, 10, 30 + o * 7), b = new Date(2026, 10, 36 + o * 7), s = d => `${d.getMonth() + 1}/${d.getDate()}`;
  return s(a) + '–' + s(b);
}
const values = [...document.querySelectorAll('[data-v]')], original = values.map(v => v.textContent);
function drawPeriod() {
  const has = unit === 'month' && offset === 0;
  $('label').textContent = name(offset);
  $('period').innerHTML = Array.from({ length: 13 }, (_, i) => 1 - i).concat(offset < -11 ? [offset] : []).map(o => `<option value="${o}">${name(o)}</option>`).join('');
  $('period').value = offset;
  values.forEach((v, i) => v.textContent = has ? original[i] : '¥ --');
  $('cats').hidden = $('trendCard').hidden = !has;
  $('empty').hidden = has; $('empty').textContent = name(offset) + ' 暂无统计数据';
}
document.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => { offset = Math.min(1, offset + +b.dataset.step); drawPeriod(); }));
$('period').addEventListener('change', e => { offset = +e.target.value; drawPeriod(); });
const units = [...document.querySelectorAll('[data-unit]')], kinds = [...document.querySelectorAll('[data-kind]')];
const setUnit = b => { press(units, b); unit = b.dataset.unit; offset = 0; drawPeriod(); };
units.forEach(b => b.addEventListener('click', () => setUnit(b)));
kinds.forEach(b => b.addEventListener('click', () => { press(kinds, b); kind = b.dataset.kind; at = DATA[kind].start; drawCats(); drawTrend(); }));

drawCats(); drawTrend();
const first = units.find(b => '#' + b.dataset.unit === location.hash);
first ? setUnit(first) : drawPeriod();

// 추세 차트는 화면에 들어올 때 그려진다
new IntersectionObserver((es, ob) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('play'); ob.disconnect(); } }), { rootMargin: '0px 0px -74px' }).observe($('trend'));
