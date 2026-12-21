// 검색창: 엔터로 화면이 넘어가지 않게
document.querySelector('.search').addEventListener('submit', function (e) { e.preventDefault(); });
// 목적지가 없는 링크는 제자리에 둠
document.querySelectorAll('a[href="#"]').forEach(function (a) {
  a.addEventListener('click', function (e) { e.preventDefault(); });
});
