// 쪽지에 쓴 글자 수 세기 + 글이 있으면 버튼 색 바꾸기
var input = document.getElementById('worry');
var count = document.getElementById('worry-count');
var send = document.getElementById('send');
function refresh() {
  count.textContent = input.value.length;
  send.classList.toggle('is-ready', input.value.trim().length > 0);
}
input.addEventListener('input', refresh);
refresh();
// 목적지가 없는 링크는 제자리에 둠
document.querySelectorAll('a[href="#"]').forEach(function (a) {
  a.addEventListener('click', function (e) { e.preventDefault(); });
});
