// 책갈피 단추: 켜고 끄기
document.querySelectorAll('.js-mark').forEach(function (btn) {
  btn.addEventListener('click', function () {
    btn.setAttribute('aria-pressed', btn.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
  });
});
// 뒤로 가기: 지나온 화면이 있으면 그리로, 없으면 기록 바로가기로
document.querySelectorAll('.js-back').forEach(function (a) {
  a.addEventListener('click', function (e) {
    if (history.length > 1 && document.referrer) { e.preventDefault(); history.back(); }
  });
});
// 목적지가 없는 링크는 제자리에 둠
document.querySelectorAll('a[href="#"]').forEach(function (a) {
  a.addEventListener('click', function (e) { e.preventDefault(); });
});
// 여러 개 고를 수 있는 꼬리표
document.querySelectorAll('.js-toggle').forEach(function (btn) {
  btn.addEventListener('click', function () {
    btn.setAttribute('aria-pressed', btn.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
  });
});
// 하나만 고르는 묶음
document.querySelectorAll('[role="radiogroup"]').forEach(function (group) {
  var items = group.querySelectorAll('[role="radio"]');
  items.forEach(function (btn) {
    btn.addEventListener('click', function () {
      items.forEach(function (b) { b.setAttribute('aria-checked', 'false'); });
      btn.setAttribute('aria-checked', 'true');
      group.dispatchEvent(new CustomEvent('pick', { detail: btn }));
    });
  });
});
// 사진 넣기: 고른 사진을 칸에 미리 보여 줌
document.querySelectorAll('.js-photo input').forEach(function (input) {
  input.addEventListener('change', function () {
    var file = input.files && input.files[0];
    if (!file) { return; }
    var slot = input.closest('.js-photo');
    slot.style.backgroundImage = 'url(' + URL.createObjectURL(file) + ')';
    slot.classList.add('has-photo');
  });
});

// 기분 고르기: 고른 칸의 해 아이콘을 진한 것으로 바꿈
document.querySelector('.moods').addEventListener('pick', function (e) {
  e.currentTarget.querySelectorAll('img[data-on]').forEach(function (img) {
    img.src = img.closest('.mood') === e.detail ? img.dataset.on : img.dataset.off;
  });
});
// 감정 농도: 막대를 움직이면 채움과 글자가 같이 바뀜
var names = ['轻柔细微', '淡淡浮现', '舒缓平稳', '比较明显', '十分强烈'];
var range = document.getElementById('range');
var level = document.getElementById('level');
range.addEventListener('input', function () {
  var n = Math.round(range.value / 25) + 1;
  range.style.setProperty('--p', range.value);
  level.textContent = n + ' / 5 · ' + names[n - 1];
});
