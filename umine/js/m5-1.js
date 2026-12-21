// 뒤로: 들어온 화면이 있으면 그리로, 없으면 링크의 대체 화면으로
document.querySelectorAll('[data-back]').forEach(a => a.addEventListener('click', e => {
  if (history.length > 1 && document.referrer) { e.preventDefault(); history.back(); }
}));

const $ = id => document.getElementById(id);
const yen = n => '¥ ' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* 금액 가리기: 「同步与备份」의 전체 가림 설정이 켜져 있으면 가린 채로 시작 */
const amounts = [...document.querySelectorAll('[data-m]')];
let hidden = false;
function mask(on) {
  hidden = on;
  amounts.forEach(a => {
    if (on) { a.dataset.m = a.textContent; a.textContent = '••••••'; }
    else if (a.dataset.m) { a.textContent = a.dataset.m; }
  });
  $('eye').setAttribute('aria-pressed', on);
  $('eye').setAttribute('aria-label', on ? '显示资产金额' : '隐藏资产金额');
}
$('eye').addEventListener('click', () => mask(!hidden));
try { if (localStorage.getItem('umine.mask') === '1') mask(true); } catch (e) {}

/* 펀드 시세 고치기: 합계와 누적 수익도 같이 바뀐다 */
const COST = 43380, OTHER = 20000, CASH = 68690.8, DEBT = 8440;
let fund = 48200;
$('value').addEventListener('submit', e => {
  e.preventDefault();
  const input = $('fundInput'), btn = e.target.querySelector('button');
  if (input.hidden) {
    if (hidden) mask(false);
    input.value = fund; input.hidden = false; $('fund').hidden = true; btn.textContent = '保存'; input.focus(); input.select();
    return;
  }
  const n = parseFloat(input.value.replace(/[^0-9.]/g, ''));
  if (n >= 0) {
    fund = n;
    const gain = fund - COST, sign = gain < 0 ? '-' : '+';
    $('fund').textContent = yen(fund);
    $('gain').textContent = `累计收益 ${sign}¥${Math.abs(gain).toLocaleString('en-US')} (${sign}${Math.abs(gain / COST * 100).toFixed(1)}%)`;
    $('invest').textContent = yen(fund + OTHER);
    $('assets').textContent = yen(fund + OTHER + CASH);
    $('net').textContent = yen(fund + OTHER + CASH - DEBT);
  }
  input.hidden = true; $('fund').hidden = false; btn.textContent = '更新市值';
});
