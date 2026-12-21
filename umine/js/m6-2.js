// 뒤로: 들어온 화면이 있으면 그리로, 없으면 링크의 대체 화면으로
document.querySelectorAll('[data-back]').forEach(a => a.addEventListener('click', e => {
  if (history.length > 1 && document.referrer) { e.preventDefault(); history.back(); }
}));

const $ = id => document.getElementById(id);
const date = v => v.split('-');

// 아래 안내 문장은 날짜·분류·금액·자동 기록을 따라간다
function preview() {
  const [, m, d] = date($('first').value), on = $('auto').getAttribute('aria-checked') === 'true';
  const price = (parseFloat($('price').value) || 0).toFixed(2);
  $('next').textContent = on ? `下次将于 ${m}月${d}日 自动记入「${$('tag').textContent} -¥${price}」` : `${m}月${d}日 仅推送提醒，不自动记账`;
}

const SERVICES = {
  icloud: ['iCloud+ 200GB', '21.00', '软件服务', '2e34ddfb53c4d3ae'],
  apple: ['Apple One', '88.00', '软件服务', 'afe14bdcb0f86e2c'],
  music: ['网易云黑胶 VIP', '15.00', '影音娱乐', '81cdea481ba18e2e']
};
document.querySelectorAll('[data-svc]').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('[data-svc]').forEach(o => o.setAttribute('aria-pressed', o === b));
  const [n, p, t, i] = SERVICES[b.dataset.svc];
  $('name').value = n; $('price').value = p; $('tag').textContent = t; $('icon').src = `assets/${i}.svg`;
  preview();
}));
$('price').addEventListener('input', preview);
$('price').addEventListener('change', e => { e.target.value = (parseFloat(e.target.value) || 0).toFixed(2); preview(); });

// 날짜 칸은 줄 어디를 눌러도 달력이 열린다
document.querySelectorAll('input[type=date]').forEach(i => i.addEventListener('click', () => { try { i.showPicker(); } catch (e) {} }));
const full = v => { const [y, m, d] = date(v); return `${y}年${m}月${d}日`; };
$('first').addEventListener('change', e => { if (!e.target.value) e.target.value = '2026-12-05'; $('firstText').textContent = full(e.target.value); preview(); });
$('trial').addEventListener('change', e => { $('trialText').textContent = e.target.value ? full(e.target.value) : '未设置'; });
$('acct').addEventListener('change', e => { $('acctText').textContent = e.target.value; });
$('remind').addEventListener('change', e => { $('remindText').textContent = e.target.value; });
$('auto').addEventListener('click', e => { e.target.setAttribute('aria-checked', e.target.getAttribute('aria-checked') !== 'true'); preview(); });
