// 주제 카드: 누를 때마다 고르기/빼기, 고른 수를 위 배지와 아래 버튼에 반영
var topics = document.querySelectorAll('.topic');
function refresh() {
  var n = document.querySelectorAll('.topic[aria-pressed="true"]').length;
  document.getElementById('count').textContent = '已选 ' + n + ' / ' + topics.length + ' 项';
  document.getElementById('done').textContent = '完成设置并进入花园 (已选 ' + n + ' 项)';
}
topics.forEach(function (btn) {
  btn.addEventListener('click', function () {
    btn.setAttribute('aria-pressed', btn.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    refresh();
  });
});
// 뒤로: 온 화면이 있으면 그리로, 없으면 링크대로
document.querySelectorAll('[data-back]').forEach(function (a) {
  a.addEventListener('click', function (e) {
    if (history.length > 1) { e.preventDefault(); history.back(); }
  });
});
