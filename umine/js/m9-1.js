// 실제 마이크는 쓰지 않고, 정해진 문장을 받아쓰는 모습만 보여 준다
const TEXT = '“早餐 12 块，午饭 35 用微信，打车 28”';
const DONE_AT = 4000; // 4초(00:04) 동안 받아쓰기
const hold = new URLSearchParams(location.search).get('hold') === '1'; // 다음 화면으로 넘어가지 않기
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = id => document.getElementById(id);

// 디자인의 Wave1~4 막대 높이·진하기
const WAVES = [
  [[26,.68],[40,.84],[56,1],[44,.88],[26,.68],[42,.86],[58,1],[46,.9],[26,.68],[38,.82],[50,.94],[30,.72]],
  [[40,.84],[56,1],[44,.88],[24,.65],[44,.88],[62,1],[46,.9],[26,.68],[42,.86],[56,1],[38,.82],[22,.62]],
  [[54,.98],[40,.84],[24,.65],[44,.88],[60,1],[42,.86],[24,.65],[46,.9],[58,1],[38,.82],[22,.62],[40,.84]],
  [[36,.8],[22,.62],[40,.84],[58,1],[42,.86],[24,.65],[46,.9],[62,1],[44,.88],[24,.65],[42,.86],[52,.96]]
];
const bars = document.querySelectorAll('.wave i');
let phase = 0;
function wave() {
  WAVES[phase].forEach(([h, o], i) => { bars[i].style.height = h + 'px'; bars[i].style.opacity = o; });
  phase = (phase + 1) % WAVES.length;
}

// 글자 수에 맞춰 시간·건수·계좌를 함께 갱신
let timer;
function show(ratio) {
  const text = TEXT.slice(0, Math.round(TEXT.length * ratio));
  const count = ['12', '35', '28'].filter(n => text.includes(n)).length;
  $('said').textContent = text;
  $('said').classList.toggle('typing', ratio < 1);
  $('time').textContent = '00:0' + Math.floor(ratio * DONE_AT / 1000);
  $('count').textContent = `已识别 ${count} 笔消费`;
  $('count').classList.toggle('wait', !count);
  $('account').classList.toggle('wait', !text.includes('微信'));
}
function listen() {
  clearInterval(timer);
  const start = performance.now();
  show(0);
  timer = setInterval(() => {
    const ratio = Math.min((performance.now() - start) / DONE_AT, 1);
    show(ratio);
    if (ratio === 1) clearInterval(timer);
  }, 80);
}
if (!still) { wave(); setInterval(wave, 340); listen(); }

// 버튼을 떼면 결과로, 위로 60px 넘게 밀었다 떼면 취소하고 처음부터
const mic = document.querySelector('.mic');
let startY = null;
const isCancel = e => startY - e.clientY > 60;
function release() {
  startY = null;
  mic.classList.remove('is-down', 'is-cancel');
  $('guide').textContent = '松开发送识别 · 上滑取消';
}
function send() {
  clearInterval(timer);
  show(1);
  if (!hold) location.href = 'm9-2.html';
}
mic.addEventListener('pointerdown', e => {
  startY = e.clientY;
  mic.setPointerCapture(e.pointerId);
  mic.classList.add('is-down');
});
mic.addEventListener('pointermove', e => {
  if (startY === null) return;
  mic.classList.toggle('is-cancel', isCancel(e));
  $('guide').textContent = isCancel(e) ? '松开手指，取消发送' : '松开发送识别 · 上滑取消';
});
mic.addEventListener('pointerup', e => {
  if (startY === null) return;
  const cancel = isCancel(e);
  release();
  if (cancel) listen(); else send();
});
mic.addEventListener('pointercancel', release);
mic.addEventListener('click', e => { if (e.detail === 0) send(); }); // 키보드로 누른 경우
['contextmenu', 'dragstart'].forEach(t => mic.addEventListener(t, e => e.preventDefault())); // 길게 누르기 메뉴·그림 끌기 막기
