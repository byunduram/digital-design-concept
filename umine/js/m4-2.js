const $ = id => document.getElementById(id);
// 14칸 × 4줄, 숫자는 색 단계
const HEAT = '01123102351201' + '23104521320132' + '10231253102341' + '21352012312013';
$('heat').innerHTML = [...HEAT].map((h, i) => `<i class="h${h}" style="--i:${i % 14}"></i>`).join('');

/* 자료는 2026년 지출만 있어 다른 해·수입은 빈 상태로 보인다 */
let year = 2026, kind = 'out';
const values = [...document.querySelectorAll('[data-v]')], original = values.map(v => v.textContent);
const kinds = [...document.querySelectorAll('[data-kind]')];
$('period').innerHTML = [2027, 2026, 2025, 2024, 2023].map(y => `<option value="${y}">${y}年</option>`).join('');
function draw() {
  const has = year === 2026, chart = has && kind === 'out';
  $('label').textContent = year + '年'; $('period').value = year;
  values.forEach((v, i) => v.textContent = has ? original[i] : '¥ --');
  document.querySelectorAll('[data-chart]').forEach(c => c.hidden = !chart);
  $('empty').hidden = chart; $('empty').textContent = `${year}年 暂无${kind === 'in' && has ? '收入明细' : '统计数据'}`;
}
document.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => { year = Math.max(2023, Math.min(2027, year + +b.dataset.step)); draw(); }));
$('period').addEventListener('change', e => { year = +e.target.value; draw(); });
kinds.forEach(b => b.addEventListener('click', () => {
  kind = b.dataset.kind;
  kinds.forEach(o => { o.classList.toggle('is-on', o === b); o.setAttribute('aria-pressed', o === b); });
  draw();
}));
draw();
