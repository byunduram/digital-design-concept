// 뒤로: 앞 화면이 있으면 그리로, 없으면 링크의 대체 화면으로
document.querySelectorAll('[data-back]').forEach(a => a.addEventListener('click', e => {
  if (history.length > 1 && document.referrer) { e.preventDefault(); history.back(); }
}));
const preview = document.querySelector('.preview');
const privacy = document.querySelector('.switch');
// 다른 화면에 나온 값을 그대로 쓴다
const items = {
  today: ['今日剩余预算', '¥ 86.00', '本月已用 68%'],
  month: ['本月结余', '¥ 4,280.50', '2026年11月'],
  quick: ['快捷模板', '¥ 15.00', '早餐'],
  worth: ['净资产', '¥ 128,450.80', ''],
};
let item = 'today';
function show() {
  const [label, amount, foot] = items[item];
  document.getElementById('label').textContent = label;
  document.getElementById('amount').textContent = privacy.getAttribute('aria-checked') === 'true' ? '¥ ****' : amount;
  document.getElementById('foot').textContent = foot;
}

// 네 묶음 모두 하나만 고르기
['mode', 'size', 'item', 'theme'].forEach(name => {
  const group = [...document.querySelectorAll(`button[data-${name}]`)];
  group.forEach(b => b.addEventListener('click', () => {
    group.forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); });
    if (name === 'item') { item = b.dataset.item; show(); }
    else preview.dataset[name] = b.dataset[name];
  }));
});
privacy.addEventListener('click', () => {
  privacy.setAttribute('aria-checked', privacy.getAttribute('aria-checked') !== 'true');
  show();
});
