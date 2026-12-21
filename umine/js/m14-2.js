// 뒤로: 앞 화면이 있으면 그리로, 없으면 링크의 대체 화면으로
document.querySelector('[data-back]').addEventListener('click', e => {
  if (history.length > 1 && document.referrer) { e.preventDefault(); history.back(); }
});

const $ = id => document.getElementById(id);
const TODAY = new Date(2026, 10, 30);   // 앱 속 오늘
const DAY = 86400000;
const UNIT = { day: '天', week: '周', month: '个月' };
const PER = { day: '天', week: '周', month: '月' };
const EVERY = { day: '每天', week: '每周', month: '每月' };
const state = { amount: 16000, cycle: 'week', mode: 'date', date: new Date(2027, 10, 15), per: 320, count: 50 };

const num = s => { const n = parseFloat(s.replace(/[^\d.]/g, '')); return isFinite(n) ? Math.min(n, 99999999) : 0; };
const money = n => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const short = n => n.toLocaleString('en-US', { maximumFractionDigits: 2 });
const cnDate = d => `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

// 오늘에서 n 번째 저축일
function after(n) {
  const d = new Date(TODAY);
  if (state.cycle === 'month') {
    d.setDate(1); d.setMonth(d.getMonth() + n);
    d.setDate(Math.min(TODAY.getDate(), new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()));
  } else d.setDate(d.getDate() + n * (state.cycle === 'week' ? 7 : 1));
  return d;
}
// 마감일까지 몇 번 넣는지
function countTo(date) {
  const days = Math.round((date - TODAY) / DAY);
  if (state.cycle === 'day') return Math.max(1, days);
  if (state.cycle === 'week') return Math.max(1, Math.ceil(days / 7));
  let n = 1; while (after(n) < date) n++;
  return n;
}
const perFromDate = () => { state.count = countTo(state.date); state.per = Math.ceil(state.amount / state.count * 100 - 1e-6) / 100; };

function calc() {
  if (state.mode === 'date') perFromDate();
  else if (state.per > 0) {
    state.count = Math.max(1, Math.ceil(state.amount / state.per - 1e-9));
    if (state.count <= 36500) state.date = after(state.count);
  }
  draw();
}
function draw() {
  const byDate = state.mode === 'date';
  $('dateField').hidden = !byDate; $('per').hidden = byDate;
  $('inLabel').textContent = byDate ? '目标截止日' : '每期存入';
  $('outLabel').textContent = byDate ? '自动折算每期存入' : '自动推算截止日';
  $('dateText').textContent = cnDate(state.date); $('date').value = iso(state.date);
  const ok = state.amount > 0 && state.per > 0 && state.count <= 36500;
  $('out').textContent = !ok ? '—' : byDate ? `¥ ${money(state.per)} / ${PER[state.cycle]}` : cnDate(state.date);
  $('tip').textContent = ok
    ? `${EVERY[state.cycle]}存 ¥${money(state.per)} · 坚持 ${state.count} ${UNIT[state.cycle]}即可达成 ¥${short(state.amount)} 目标`
    : state.amount > 0 ? '请输入合适的每期存入金额' : '请输入目标金额';
}
function pick(id, fn) {
  const all = [...$(id).children];
  const set = b => { all.forEach(x => { x.setAttribute('aria-checked', x === b); x.tabIndex = x === b ? 0 : -1; }); fn(b.dataset.v); };
  all.forEach((b, i) => {
    b.tabIndex = b.getAttribute('aria-checked') === 'true' ? 0 : -1;
    b.onclick = () => set(b);
    b.onkeydown = e => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (step) { const n = all[(i + step + all.length) % all.length]; n.focus(); set(n); }
    };
  });
}
// 주기를 바꾸면 마감일은 그대로 두고 회당 금액을 다시 나눈다
pick('cycle', v => { state.cycle = v; if (state.amount > 0) perFromDate(); $('per').value = '¥ ' + money(state.per); calc(); });
pick('mode', v => { state.mode = v; $('per').value = '¥ ' + money(state.per); calc(); });

$('amount').oninput = e => { state.amount = num(e.target.value); calc(); };
$('amount').onblur = e => { e.target.value = '¥ ' + money(state.amount); };
$('per').oninput = e => { state.per = num(e.target.value); calc(); };
$('per').onblur = e => { e.target.value = '¥ ' + money(state.per); };
$('date').onclick = e => { try { e.target.showPicker(); } catch {} };
$('date').onchange = e => {
  const [y, m, d] = e.target.value.split('-').map(Number);
  const next = new Date(y, m - 1, d);
  if (y && next > TODAY && y < 2100) state.date = next;
  calc();
};
document.querySelector('.switch').onclick = e => {
  const b = e.currentTarget; b.setAttribute('aria-checked', b.getAttribute('aria-checked') !== 'true');
};
// 금액이 비어 있으면 저장하지 않고 입력 칸으로
document.querySelectorAll('[data-save]').forEach(a => a.addEventListener('click', e => {
  if (!(state.amount > 0)) { e.preventDefault(); $('amount').focus(); }
  else if (!(state.per > 0)) { e.preventDefault(); $('per').focus(); }
}));
