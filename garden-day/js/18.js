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

// 글자 수 세기 (빈칸과 줄바꿈은 빼고 셈)
var body = document.querySelector('.paper-body');
var count = document.getElementById('count');
var max = Number(body.dataset.max);
body.addEventListener('input', function () {
  var n = body.innerText.replace(/\s/g, '').length;
  count.textContent = n;
  count.parentNode.classList.toggle('is-over', n > max);
});
// 꼬리표 직접 넣기: 입력 칸을 띄우고 Enter 로 꼬리표를 더함
var addBtn = document.querySelector('.chip-add');
addBtn.addEventListener('click', function () {
  if (addBtn.querySelector('input')) { return; }
  var label = addBtn.textContent;
  var input = document.createElement('input');
  input.className = 'tag-input';
  input.maxLength = 8;
  input.setAttribute('aria-label', '自定义标签');
  addBtn.textContent = '#';
  addBtn.appendChild(input);
  input.focus();
  var finished = false;
  function done() {
    if (finished) { return; }
    finished = true;
    var text = input.value.trim().replace(/^#/, '');
    addBtn.textContent = label;
    if (!text) { return; }
    var chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip js-toggle';
    chip.setAttribute('aria-pressed', 'true');
    chip.textContent = '#' + text;
    chip.addEventListener('click', function () {
      chip.setAttribute('aria-pressed', chip.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    });
    addBtn.parentNode.insertBefore(chip, addBtn);
  }
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); done(); }
    if (e.key === ' ') { e.stopPropagation(); }
  });
  input.addEventListener('click', function (e) { e.stopPropagation(); });
  input.addEventListener('blur', done);
});
