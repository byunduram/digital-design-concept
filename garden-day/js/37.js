// 이름 짓기: 고르거나 직접 써서 저장하고 작품 화면으로 돌아감
(function () {
  var KEY = 'gd-bouquet-name';
  var form = document.querySelector('.dialog');
  var input = document.querySelector('.name-input');
  var back = '36-bouquet-detail.html';

  try {
    var now = localStorage.getItem(KEY);
    if (now) input.value = now;
  } catch (e) {}

  function save(name) {
    name = name.trim();
    if (name) { try { localStorage.setItem(KEY, name); } catch (e) {} }
    location.href = back;
  }
  // 이름 여섯 개 가운데 하나를 누르면 바로 저장
  document.querySelectorAll('.name-opt').forEach(function (btn) {
    btn.addEventListener('click', function () { save(btn.dataset.name); });
  });
  // 직접 쓴 이름은 자판의 완료(Enter)로 저장
  form.addEventListener('submit', function (e) { e.preventDefault(); save(input.value); });
  input.addEventListener('focus', function () { input.select(); });
})();
