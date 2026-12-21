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
// 책갈피: 켜고 끄기
var save = document.querySelector('.save-btn');
save.addEventListener('click', function () {
  save.setAttribute('aria-pressed', save.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
});
