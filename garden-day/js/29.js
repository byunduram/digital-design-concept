// 별자리 고르기: 하나만 고르고, 아래 제목의 별자리 이름도 바꿈
var chips = document.querySelectorAll('.sign-chip');
chips.forEach(function (chip) {
  chip.addEventListener('click', function () {
    chips.forEach(function (c) { c.setAttribute('aria-checked', 'false'); });
    chip.setAttribute('aria-checked', 'true');
    document.getElementById('sign-name').textContent = chip.textContent.trim() + '座';
  });
});
