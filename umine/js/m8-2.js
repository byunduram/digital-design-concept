// 고른 내역에 맞춰 건수와 합계를 다시 계산
const boxes = [...document.querySelectorAll('.check')];
const dup = document.querySelector('.dup .check');
const isOn = b => b.getAttribute('aria-checked') === 'true';

function update() {
  const on = boxes.filter(isOn);
  const sum = on.reduce((s, b) => s + Number(b.dataset.amount), 0);
  document.getElementById('count').textContent = `已选 ${on.length} 笔` + (isOn(dup) ? '' : '（跳过 1 笔重复）');
  document.getElementById('total').textContent = `-¥ ${sum.toFixed(2)}`;
  const save = document.querySelector('.save');
  save.setAttribute('aria-disabled', !on.length);
  save.tabIndex = on.length ? 0 : -1;
}
boxes.forEach(b => b.addEventListener('click', () => { b.setAttribute('aria-checked', !isOn(b)); update(); }));

// 전부 켜져 있으면 전부 끈다
document.querySelector('.all').addEventListener('click', () => {
  const next = !boxes.every(isOn);
  boxes.forEach(b => b.setAttribute('aria-checked', next));
  update();
});
