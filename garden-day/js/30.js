// 뒤로 가기: 앞 화면이 있으면 그리로, 없으면 정해 둔 화면으로
document.querySelectorAll("[data-back]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    if (history.length > 1 && document.referrer) history.back();
    else location.href = btn.getAttribute("data-back");
  });
});
// 제비 글 저장: 누르면 저장됨 표시
var save = document.querySelector(".save-chip");
save.addEventListener("click", function (e) {
  e.stopPropagation();
  var on = save.getAttribute("aria-pressed") !== "true";
  save.setAttribute("aria-pressed", on ? "true" : "false");
  save.textContent = on ? "已保存" : "保存签文";
});
// 흔들기 움직임(2초)이 끝나면 결과 화면으로. 덮개를 누르면 바로 넘어감.
// 주소에 ?hold=1 이 있으면 멈춘 채로 둠 (&t=0.5 처럼 초를 주면 그 순간에서 멈춤)
var q = new URLSearchParams(location.search);
var hold = q.get('hold') === '1';
function goResult() { location.replace('30a-lucky-sign.html'); }
if (hold) {
  var app = document.querySelector('.app');
  app.classList.add('is-hold');
  app.style.setProperty('--at', '-' + (parseFloat(q.get('t')) || 0) + 's');
} else {
  // 움직임 줄이기 설정이면 기다리지 않고 바로 넘어감
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(goResult, calm ? 0 : 2000);
  document.getElementById('intro').addEventListener('click', goResult);
}
