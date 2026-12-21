// 뒤로: 앞 화면이 있으면 그리로, 없으면 링크의 대체 화면으로
document.querySelectorAll('[data-back]').forEach(a => a.addEventListener('click', e => {
  if (history.length > 1 && document.referrer) { e.preventDefault(); history.back(); }
}));
// 지출 / 수입 / 이체
const seg = document.querySelector('.seg');
const types = [...seg.querySelectorAll('button')];
types.forEach((b, i) => b.addEventListener('click', () => {
  seg.style.setProperty('--at', i);
  types.forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); });
}));

// 분류 하나 고르기
const cats = [...document.querySelectorAll('button.cat')];
cats.forEach(b => b.addEventListener('click', () => {
  cats.forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); });
}));

// 계산기: 누른 순서대로(왼쪽부터) 계산한다
const exprEl = document.getElementById('expr');
const totalEl = document.getElementById('total');
let expr = '32 + 16';
let fresh = true; // 계산이 끝난 상태: 숫자는 새로 시작, 연산자는 결과에서 이어감
const fmt = n => String(Math.round(n * 1e6) / 1e6);

function result() {
  const parts = expr.trim().split(' ');
  let sum = Number(parts[0]);
  for (let i = 1; i + 1 < parts.length; i += 2) {
    const n = Number(parts[i + 1]);
    sum = parts[i] === '+' ? sum + n : parts[i] === '−' ? sum - n : sum * n;
  }
  return sum;
}
function show() {
  exprEl.textContent = expr;
  totalEl.textContent = '¥ ' + fmt(result());
  totalEl.classList.toggle('is-long', totalEl.textContent.length > 12);
}
function press(key) {
  const last = expr.split(' ').pop(); // 지금 치고 있는 수 (연산자 바로 뒤면 빈 값)
  if (/^\d$/.test(key)) {
    if (fresh) expr = key;
    else if (last === '0') expr = expr.slice(0, -1) + key;
    else if (last.length < 9) expr += key;
  } else if (key === '.') {
    if (fresh) expr = '0.';
    else if (last === '') expr += '0.';
    else if (!last.includes('.')) expr += '.';
  } else if ('+−×'.includes(key)) {
    if (fresh) expr = fmt(result());
    expr = (last === '' ? expr.slice(0, -3) : expr.replace(/\.$/, '')) + ` ${key} `;
  } else if (key === 'back') {
    expr = (last === '' ? expr.slice(0, -3) : expr.slice(0, -1)).replace(/^-$/, '') || '0';
  } else if (key === 'next') {
    expr = '0';
  } else if (key === 'save') {
    document.querySelector('.close').click();
    return;
  }
  fresh = false;
  show();
}
document.querySelector('.keys').addEventListener('click', e => {
  const b = e.target.closest('[data-key]');
  if (b) press(b.dataset.key);
});
