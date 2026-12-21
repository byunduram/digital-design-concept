// 날짜 고르기: 고른 표시를 옮기고 아래 카드 내용을 바꿈
var days = document.querySelectorAll('.day');
var face = document.getElementById('pickedFace');
var dateEl = document.getElementById('pickedDate');
var moodEl = document.getElementById('pickedMood');
days.forEach(function (btn) {
  btn.addEventListener('click', function () {
    days.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    btn.setAttribute('aria-pressed', 'true');
    var mood = btn.dataset.mood;
    face.className = 'face face-' + (mood || 'none');
    dateEl.textContent = '5月' + btn.dataset.day + '日';
    moodEl.textContent = mood ? btn.dataset.name : '还没有记录';
  });
});
// 뒤로: 온 화면이 있으면 그리로, 없으면 링크대로
document.querySelectorAll("[data-back]").forEach(function (a) {
  a.addEventListener("click", function (e) {
    if (history.length > 1 && document.referrer) { e.preventDefault(); history.back(); }
  });
});
// 목적지가 없는 링크는 제자리에 둠
document.querySelectorAll("a[href=\"#\"]").forEach(function (a) {
  a.addEventListener("click", function (e) { e.preventDefault(); });
});
