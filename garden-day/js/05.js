// 뒤로: 앞 화면이 있으면 돌아가고, 없으면 링크대로 감
document.querySelectorAll('[data-back]').forEach(function (a) {
  a.addEventListener('click', function (e) {
    if (history.length > 1) { e.preventDefault(); history.back(); }
  });
});
var cards = document.querySelectorAll('.n-card');
// 분류 칩: 고른 분류의 알림만 보이기
var chips = document.querySelectorAll('.n-chips button');
chips.forEach(function (chip) {
  chip.addEventListener('click', function () {
    chips.forEach(function (c) { c.setAttribute('aria-selected', 'false'); });
    chip.setAttribute('aria-selected', 'true');
    var f = chip.dataset.filter;
    cards.forEach(function (card) { card.hidden = f !== 'all' && card.dataset.cat !== f; });
  });
});
// 안 읽은 알림을 누르면 읽음으로
cards.forEach(function (card) {
  card.addEventListener('click', function () { card.classList.remove('is-unread'); });
});
// 모두 읽음
document.getElementById('readAll').addEventListener('click', function () {
  cards.forEach(function (card) { card.classList.remove('is-unread'); });
});
// 목적지가 없는 링크는 제자리에 둠
document.querySelectorAll('a[href="#"]').forEach(function (a) {
  a.addEventListener('click', function (e) { e.preventDefault(); });
});
