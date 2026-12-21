// 뒤로: 들어온 화면이 있으면 그리로, 없으면 링크의 대체 화면으로
document.querySelectorAll('[data-back]').forEach(a => a.addEventListener('click', e => {
  if (history.length > 1 && document.referrer) { e.preventDefault(); history.back(); }
}));

// 바뀐 금액 확인
document.querySelectorAll('[data-do]').forEach(b => b.addEventListener('click', () => {
  const yes = b.dataset.do === 'yes';
  document.getElementById('state').textContent = yes ? '已确认' : '已暂停';
  document.getElementById('msg').textContent = yes
    ? 'Apple One 已按新价格 ¥88.00 入账，自动入账已恢复。'
    : 'Apple One 本期暂不记账，自动入账保持暂停。';
  document.getElementById('acts').hidden = true;
}));
