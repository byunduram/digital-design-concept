// 검색창: 엔터로 화면이 넘어가지 않게
document.querySelector('.search').addEventListener('submit', function (e) { e.preventDefault(); });
// 더 많은 채널 띄움창: 여닫기
var pop = document.getElementById('more-pop');
var moreBtn = document.querySelector('.more-btn');
function setPop(open) {
  pop.hidden = !open;
  moreBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
}
moreBtn.addEventListener('click', function () { setPop(pop.hidden); });
pop.querySelector('.pop-close').addEventListener('click', function () { setPop(false); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setPop(false); });
// 목적지가 없는 링크는 제자리에 둠
document.querySelectorAll('a[href="#"]').forEach(function (a) {
  a.addEventListener('click', function (e) { e.preventDefault(); });
});
