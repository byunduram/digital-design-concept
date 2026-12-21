// 뒤로 가기: 앞 화면이 있으면 그리로, 없으면 정해 둔 화면으로
document.querySelectorAll("[data-back]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    if (history.length > 1 && document.referrer) history.back();
    else location.href = btn.getAttribute("data-back");
  });
});
// 오늘의 별 이야기 모으기: 누르면 모음 표시
var collect = document.querySelector('.collect');
collect.addEventListener('click', function () {
  var on = collect.getAttribute('aria-pressed') !== 'true';
  collect.setAttribute('aria-pressed', on ? 'true' : 'false');
  collect.textContent = on ? '已收藏今日星语' : '收藏今日星语 (+12 成长值)';
});
