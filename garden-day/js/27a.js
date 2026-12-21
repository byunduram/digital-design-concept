// 앞 화면에서 쓴 글이 있으면 쪽지에 보여 줌
var text = '';
try { text = sessionStorage.getItem('gd-worry') || ''; sessionStorage.removeItem('gd-worry'); } catch (e) {}
if (text) {
  var p = document.getElementById('worry-text');
  p.textContent = text;
  p.classList.remove('is-empty');
  document.getElementById('worry-count').textContent = text.length;
}
// 움직임이 끝나면 꽃다발 화면으로. 주소에 ?hold=1 이 있으면 멈춘 채로 둠 (&t=0.5 처럼 초를 주면 그 순간에서 멈춤)
var q = new URLSearchParams(location.search);
if (q.get('hold') === '1') {
  var app = document.querySelector('.app');
  app.classList.add('is-hold');
  app.style.setProperty('--at', '-' + (parseFloat(q.get('t')) || 0) + 's');
} else {
  // 움직임 줄이기 설정이면 기다리지 않고 바로 넘어감
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(function () { location.replace('28-healing-bouquet.html'); }, calm ? 0 : 1020);
}
