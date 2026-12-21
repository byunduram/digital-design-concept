// 닫기: 온 화면이 있으면 그리로 돌아가고, 없으면 링크(홈)로
document.querySelectorAll('[data-back]').forEach(function (a) {
  a.addEventListener('click', function (e) {
    if (history.length > 1) { e.preventDefault(); history.back(); }
  });
});
