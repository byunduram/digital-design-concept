// 뒤로: 앞 화면이 있으면 돌아가고, 없으면 링크대로 감
document.querySelectorAll('[data-back]').forEach(function (a) {
  a.addEventListener('click', function (e) {
    if (history.length > 1) { e.preventDefault(); history.back(); }
  });
});
// 팔로우 켜고 끄기
var follow = document.getElementById('follow');
follow.addEventListener('click', function () {
  var on = follow.getAttribute('aria-pressed') !== 'true';
  follow.setAttribute('aria-pressed', on ? 'true' : 'false');
  follow.textContent = on ? '已关注 ⌄' : '+ 关注';
});
