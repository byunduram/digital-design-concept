// 분류 탭: 누른 탭만 선택 표시
var tabs = document.querySelectorAll('.p-tabs button');
tabs.forEach(function (btn) {
  btn.addEventListener('click', function () {
    tabs.forEach(function (b) { b.setAttribute('aria-selected', 'false'); });
    btn.setAttribute('aria-selected', 'true');
  });
});
// 목적지가 없는 링크는 제자리에 둠
document.querySelectorAll('a[href="#"]').forEach(function (a) {
  a.addEventListener('click', function (e) { e.preventDefault(); });
});
