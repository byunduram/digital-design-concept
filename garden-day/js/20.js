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

// 참고 가격: 숫자만 받고 칸 너비를 글자 수에 맞춤
var price = document.querySelector('.price input');
price.addEventListener('input', function () {
  price.value = price.value.replace(/[^\d.]/g, '');
  price.style.width = Math.max(price.value.length, 1) + 'ch';
});
// 별점: 누를 때마다 5.0 → 4.8 → 4.0 → 3.0 → 2.0 → 1.0 순으로 바뀜
var steps = [5, 4.8, 4, 3, 2, 1];
var rating = document.querySelector('.rating');
rating.addEventListener('click', function () {
  var score = rating.querySelector('.score');
  var next = steps[(steps.indexOf(Number(score.textContent)) + 1) % steps.length];
  var full = Math.round(next);
  score.textContent = next.toFixed(1);
  rating.querySelector('.stars').textContent = '★★★★★'.slice(0, full) + '☆☆☆☆☆'.slice(0, 5 - full);
  rating.setAttribute('aria-label', '评分 ' + next.toFixed(1) + '，点按调整');
});
