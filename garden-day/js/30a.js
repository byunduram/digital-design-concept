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
