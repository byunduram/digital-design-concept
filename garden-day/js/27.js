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
// 버릴 때 쓴 글을 다음 화면(움직임 화면)으로 넘겨 줌
send.addEventListener('click', function () {
  try { sessionStorage.setItem('gd-worry', input.value); } catch (e) {}
});
