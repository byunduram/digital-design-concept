// 호흡 타이머: 들숨 4초 → 멈춤 2초 → 날숨 6초 를 되풀이
var PHASES = [
  { key: 'in',   label: '吸气', ms: 4000, to: 1.045 },
  { key: 'hold', label: '停留', ms: 2000, to: 1.045 },
  { key: 'out',  label: '呼气', ms: 6000, to: 0.86 }
];
var START_LEFT = 102000;   // 처음 화면의 남은 시간 01:42
var FULL = 180000;         // 3분
var orb = document.getElementById('orb');
var orbBtn = document.getElementById('orbBtn');
var phaseEl = document.getElementById('phase');
var clockEl = document.getElementById('clock');
var stateEl = document.getElementById('clockState');
var chips = document.querySelectorAll('.phase-chips li');

var left = START_LEFT, idx = 0, inPhase = 0, from = 1, scale = 1;
var running = false, last = 0, raf = 0;

function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
function pad(n) { return (n < 10 ? '0' : '') + n; }
function draw() {
  var p = PHASES[idx];
  scale = from + (p.to - from) * ease(Math.min(inPhase / p.ms, 1));
  orb.style.transform = 'scale(' + scale.toFixed(4) + ')';
  phaseEl.textContent = p.label;
  var s = Math.ceil(left / 1000);
  clockEl.textContent = pad(Math.floor(s / 60)) + ':' + pad(s % 60);
  chips.forEach(function (c) { c.classList.toggle('is-on', c.dataset.phase === p.key); });
}
function tick(now) {
  if (!running) return;
  var dt = now - last; last = now;
  left -= dt; inPhase += dt;
  while (inPhase >= PHASES[idx].ms) {
    inPhase -= PHASES[idx].ms;
    from = PHASES[idx].to;
    idx = (idx + 1) % PHASES.length;
  }
  if (left <= 0) { finish('已完成'); return; }
  draw();
  raf = requestAnimationFrame(tick);
}
function setRunning(on) {
  running = on;
  orbBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
  orbBtn.setAttribute('aria-label', on ? '暂停呼吸' : '开始呼吸');
  stateEl.textContent = on ? '' : ' · 已暂停';
  cancelAnimationFrame(raf);
  if (on) { last = performance.now(); raf = requestAnimationFrame(tick); }
}
// 끝내기: 처음(3분)으로 되돌림
function finish(msg) {
  setRunning(false);
  left = FULL; idx = 0; inPhase = 0; from = 1;
  draw();
  stateEl.textContent = ' · ' + msg;
}
// 멈춘 자리(단계·크기)를 그대로 두었다가 이어서 감
orbBtn.addEventListener('click', function () { setRunning(!running); });
document.getElementById('endBtn').addEventListener('click', function () { finish('已记录 +12'); });
// 소리 켜고 끄기
var soundBtn = document.getElementById('soundBtn');
soundBtn.addEventListener('click', function () {
  var on = soundBtn.getAttribute('aria-pressed') !== 'true';
  soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
  soundBtn.textContent = on ? '🔊 声音开' : '🔇 声音关';
});
// 책갈피 켜고 끄기
var mark = document.querySelector('.dbar button.icon-btn');
mark.addEventListener('click', function () {
  mark.setAttribute('aria-pressed', mark.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
});
// 뒤로: 온 화면이 있으면 그리로, 없으면 링크대로
document.querySelectorAll("[data-back]").forEach(function (a) {
  a.addEventListener("click", function (e) {
    if (history.length > 1 && document.referrer) { e.preventDefault(); history.back(); }
  });
});
// 목적지가 없는 링크는 제자리에 둠
document.querySelectorAll("a[href=\"#\"]").forEach(function (a) {
  a.addEventListener("click", function (e) { e.preventDefault(); });
});
