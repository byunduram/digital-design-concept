// 경험치 말풍선: 누르면 받는 움직임이 한 번 돌고 성장값이 오름
var hero = document.querySelector('.g-hero');
var expBtn = document.getElementById('expBtn');
var exp = 860, max = 1200;
function showExp() {
  document.getElementById('expNum').textContent = exp + ' / ' + max;
  document.getElementById('expBar').style.width = Math.min(100, exp / max * 100) + '%';
}
expBtn.addEventListener('click', function () {
  expBtn.disabled = true;
  hero.classList.add('is-collect');
  exp += 20;
  showExp();
  expBtn.querySelector('small').textContent = '已收取';
});
// 키울 꽃: 하나만 고르기
var flowers = document.querySelectorAll('.g-flower');
flowers.forEach(function (btn) {
  btn.addEventListener('click', function () {
    flowers.forEach(function (b) { b.setAttribute('aria-checked', 'false'); });
    btn.setAttribute('aria-checked', 'true');
  });
});
// 오늘 할 일: 누르면 완료 표시, 성장값도 같이 바뀜
document.querySelectorAll('.g-task:not(:disabled)').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var done = btn.getAttribute('aria-pressed') !== 'true';
    btn.setAttribute('aria-pressed', done ? 'true' : 'false');
    exp += (done ? 1 : -1) * Number(btn.dataset.point);
    showExp();
  });
});
// 목적지가 없는 링크는 제자리에 둠
document.querySelectorAll('a[href="#"]').forEach(function (a) {
  a.addEventListener('click', function (e) { e.preventDefault(); });
});
