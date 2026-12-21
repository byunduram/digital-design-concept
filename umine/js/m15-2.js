// 날짜별 기록 (달력 칸 숫자 + 아래 내역)
const DATA = {
  '2026-11-23': { out: 64 }, '2026-11-24': { out: 553 }, '2026-11-25': { out: 32 }, '2026-11-26': { out: 120 },
  '2026-11-27': { out: 0 },
  '2026-11-28': { out: 267, items: [['9c4398c9fcd70f29', 'pink', '客户招待咖啡', '15:30 · 招商银行信用卡', -267]] },
  '2026-11-29': { out: 89 },
  '2026-11-30': { out: 48, in: 8120.5, label: '+8.1k', items: [
    ['3448e92f6d128978', '', '餐饮美食', '午间日式定食 · 微信余额', -48],
    ['c79ed4446ed8260f', 'violet', '工资薪金', '11月薪资入账 · 招商银行', 8120.5]] },
  '2026-12-01': { mark: 'dot' },
  '2026-12-04': { due: true, note: '信用卡还款日' },
  '2026-12-05': { mark: 'ring', note: '订阅扣款 · iCloud+ ¥21' }
};
const $ = id => document.getElementById(id);
const key = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const HOME = new Date(2026, 10, 1);
let month = new Date(HOME), picked = '2026-11-30';

function drawDays() {
  $('month').textContent = `${month.getFullYear()}年${month.getMonth() + 1}月`;
  const isHome = +month === +HOME;
  // 11월은 원본대로 마지막 두 주(23일~12/6), 다른 달은 한 달 전체
  const start = isHome ? new Date(2026, 10, 23) : new Date(month.getFullYear(), month.getMonth(), 1 - (month.getDay() + 6) % 7);
  const last = isHome ? new Date(2026, 11, 6) : new Date(month.getFullYear(), month.getMonth() + 1, 0);
  $('days').replaceChildren();
  for (let d = new Date(start); d <= last || (d.getDay() + 6) % 7; d.setDate(d.getDate() + 1)) {
    const k = key(d), v = DATA[k] || {}, b = document.createElement('button');
    b.type = 'button';
    b.className = 'day' + (d.getMonth() !== month.getMonth() ? ' other' : '') + (v.due ? ' payday' : '');
    b.dataset.k = k;
    b.setAttribute('aria-pressed', k === picked);
    b.setAttribute('aria-label', `${d.getMonth() + 1}月${d.getDate()}日` + (v.note ? ' ' + v.note : v.out ? ` 支出 ${v.out}` : ''));
    b.innerHTML = d.getDate() + (v.due ? '<small>还款</small>' : v.mark ? `<i class="${v.mark}"></i>`
      : v.out === undefined ? '' : `<small${v.out ? '' : ' class="zero"'}>${v.label || (v.out ? '-' + v.out : '0')}</small>`);
    $('days').append(b);
  }
}
function drawDetail() {
  const v = DATA[picked] || {}, [, m, d] = picked.split('-').map(Number);
  $('title').textContent = `${m}月${d}日 明细`;
  $('sum').innerHTML = (v.out ? `<span class="out">支 ¥${v.out}</span>` : '') + (v.in ? `<span class="in">收 ¥${v.in.toLocaleString('en-US')}</span>` : '');
  $('list').innerHTML = v.items ? v.items.map(([icon, tone, name, memo, n]) =>
    `<li><span class="ico ${tone}"><img src="assets/${icon}.svg" alt="" width="18" height="18"></span><span class="what"><span class="t14">${name}</span><span class="t12">${memo}</span></span><span class="amount ${n < 0 ? 'out' : 'in'}">${n < 0 ? '-' : '+'}¥ ${Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span></li>`).join('')
    : `<li class="empty">${v.note || (v.out ? '当日仅有合计，暂无逐笔明细' : '当日暂无账单')}</li>`;
}
$('days').onclick = e => {
  const b = e.target.closest('.day'); if (!b) return;
  picked = b.dataset.k;
  $('days').querySelectorAll('.day').forEach(x => x.setAttribute('aria-pressed', x === b));
  drawDetail();
};
const move = n => { month = new Date(month.getFullYear(), month.getMonth() + n, 1); drawDays(); };
$('prev').onclick = () => move(-1);
$('next').onclick = () => move(1);
$('month').onclick = () => { month = new Date(HOME); picked = '2026-11-30'; drawDays(); drawDetail(); };
drawDays(); drawDetail();
