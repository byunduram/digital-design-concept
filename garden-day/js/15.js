// 뒤로: 들어온 화면이 있으면 그리로, 없으면 링크의 기본 목적지로
document.querySelectorAll("[data-back]").forEach(function (a) {
  a.addEventListener("click", function (e) {
    if (document.referrer && history.length > 1) { e.preventDefault(); history.back(); }
  });
});
// 좋아요·모아두기: 누르면 켜지고 숫자가 1 오르내림
document.querySelectorAll("button.chip[data-kind]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var on = btn.getAttribute("aria-pressed") !== "true";
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    var num = btn.querySelector("span");
    num.textContent = Number(num.textContent) + (on ? 1 : -1);
  });
});
// 팔로우: 켜고 끄기
var follow = document.querySelector('.follow-btn');
follow.addEventListener('click', function () {
  var on = follow.getAttribute('aria-pressed') !== 'true';
  follow.setAttribute('aria-pressed', on ? 'true' : 'false');
  follow.textContent = on ? '已关注' : '关注';
});
// 공유: 기기의 공유 창을 띄우고, 없으면 주소를 복사함
var share = document.querySelector('.share-btn');
share.addEventListener('click', function () {
  if (navigator.share) {
    navigator.share({ title: document.title, url: location.href }).catch(function () {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(location.href).then(function () {
      share.textContent = '已复制';
      setTimeout(function () { share.textContent = '分享'; }, 1500);
    }).catch(function () {});
  }
});
// 댓글 쓰기: 보내면 목록 끝에 붙고 개수가 오름
var form = document.querySelector('.comment-form');
form.addEventListener('submit', function (e) {
  e.preventDefault();
  var input = form.querySelector('input');
  var text = input.value.trim();
  if (!text) return;
  var item = document.createElement('div');
  item.className = 'comment';
  var head = document.createElement('div');
  head.className = 'comment-head';
  var name = document.createElement('b');
  name.textContent = '我';
  var time = document.createElement('span');
  time.textContent = '刚刚';
  head.append(name, time);
  var body = document.createElement('p');
  body.textContent = text;
  item.append(head, body);
  document.querySelector('.comment-list').append(item);
  var count = document.querySelector('.comment-count');
  count.textContent = Number(count.textContent) + 1;
  input.value = '';
  item.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
});
