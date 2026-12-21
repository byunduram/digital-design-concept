// 재생 / 멈춤: 버튼 모양이 바뀌고, 재생 중에는 진행 막대가 흐름 (실제 소리는 없음)
var TOTAL = 24 * 60;
var now = 12 * 60 + 30;
var app = document.querySelector('.app');
var playBtn = document.getElementById('playBtn');
var fill = document.getElementById('progFill');
var timeNow = document.getElementById('timeNow');
var loopBtn = document.getElementById('loopBtn');
var timer = 0;
function pad(n) { return (n < 10 ? '0' : '') + n; }
function draw() {
  fill.style.width = (now / TOTAL * 100).toFixed(2) + '%';
  timeNow.textContent = pad(Math.floor(now / 60)) + ':' + pad(now % 60);
}
function setPlaying(on) {
  playBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
  playBtn.setAttribute('aria-label', on ? '暂停' : '播放');
  app.classList.toggle('is-playing', on);
  clearInterval(timer);
  if (on) timer = setInterval(function () {
    now += 1;
    if (now >= TOTAL) {
      now = 0;
      if (loopBtn.getAttribute('aria-pressed') !== 'true') { draw(); setPlaying(false); return; }
    }
    draw();
  }, 1000);
}
playBtn.addEventListener('click', function () { setPlaying(playBtn.getAttribute('aria-pressed') !== 'true'); });
document.getElementById('prevBtn').addEventListener('click', function () { now = 0; draw(); });
setPlaying(true);

// 잠들기 시간 고르기
var radios = document.querySelectorAll('.sleep [role="radio"]');
radios.forEach(function (btn) {
  btn.addEventListener('click', function () {
    radios.forEach(function (b) { b.setAttribute('aria-checked', 'false'); b.textContent = b.dataset.min + 'm'; });
    btn.setAttribute('aria-checked', 'true');
    btn.textContent = btn.dataset.min + 'm 定时';
    document.getElementById('timerTag').textContent = '定时 ' + btn.dataset.min + 'm';
  });
});
// 되풀이 재생, 모아 두기 켜고 끄기
loopBtn.addEventListener('click', function () {
  loopBtn.setAttribute('aria-pressed', loopBtn.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
});
var favBtn = document.getElementById('favBtn');
favBtn.addEventListener('click', function () {
  var on = favBtn.getAttribute('aria-pressed') !== 'true';
  favBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
  favBtn.textContent = on ? '★ 已收藏' : '★ 收藏混音';
});
// 소리 섞기: 막대를 누른 자리로 크기 바꿈
document.querySelectorAll('.track').forEach(function (track) {
  var bar = track.querySelector('.track-bar');
  bar.addEventListener('click', function (e) {
    var r = bar.getBoundingClientRect();
    var pct = Math.max(0, Math.min(100, Math.round((e.clientX - r.left) / r.width * 100)));
    bar.querySelector('i').style.width = pct + '%';
    track.querySelector('b').textContent = pct + '%';
  });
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
