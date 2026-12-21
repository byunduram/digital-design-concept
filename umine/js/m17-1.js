// 금액 가리기. 설정 화면의 「默认隐藏金额」 와 같은 값을 쓴다
const eye = document.getElementById('eye'), KEY = 'umine.mask';
const money = [...document.querySelectorAll('[data-money]')].map(el => [el, el.textContent]);
function mask(v) {
  eye.setAttribute('aria-pressed', v);
  money.forEach(([el, t]) => { el.textContent = v ? '****' : t; });
}
let hidden = false;
try { hidden = localStorage.getItem(KEY) === '1'; } catch {}
mask(hidden);
eye.onclick = () => { hidden = !hidden; mask(hidden); };   // 여기서는 잠깐만 바꾼다
