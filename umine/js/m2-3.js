// 뒤로: 앞 화면이 있으면 그리로, 없으면 링크의 대체 화면으로
document.querySelectorAll('[data-back]').forEach(a => a.addEventListener('click', e => {
  if (history.length > 1 && document.referrer) { e.preventDefault(); history.back(); }
}));
document.querySelectorAll('.switch').forEach(b => b.addEventListener('click', () => {
  b.setAttribute('aria-checked', b.getAttribute('aria-checked') !== 'true');
}));

// 총예산: 숫자와 소수점만 받고, 칸을 벗어나면 1,234.00 꼴로 맞춘다
const total = document.getElementById('total');
const money = n => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
let kept = total.value;
total.addEventListener('focus', () => { kept = total.value; total.select(); });
total.addEventListener('input', () => { total.value = total.value.replace(/[^\d.,]/g, '').slice(0, 12); });
total.addEventListener('blur', () => {
  const n = parseFloat(total.value.replace(/,/g, ''));
  total.value = n > 0 ? money(n) : kept;
});
document.querySelector('.fill').addEventListener('click', () => { total.value = money(5180); });

// 예산 시작일 고르기
document.querySelector('.day select').addEventListener('change', e => {
  document.getElementById('day').textContent = `每月 ${e.target.value} 日`;
});
