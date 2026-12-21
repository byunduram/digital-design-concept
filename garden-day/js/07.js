// 오늘의 기분: 하나만 고르기
document.querySelectorAll('.mood-item').forEach(function (btn) {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.mood-item').forEach(function (b) { b.setAttribute('aria-checked', 'false'); });
    btn.setAttribute('aria-checked', 'true');
  });
});
// 오늘의 작은 목표: 누르면 완료 표시
document.querySelectorAll('.goal-item').forEach(function (btn) {
  btn.addEventListener('click', function () {
    btn.setAttribute('aria-pressed', btn.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
  });
});
// 아직 옮기지 않은 화면으로 가는 링크는 제자리에 둠
document.querySelectorAll('a[href="#"]').forEach(function (a) {
  a.addEventListener('click', function (e) { e.preventDefault(); });
});
