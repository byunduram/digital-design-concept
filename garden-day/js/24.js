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
