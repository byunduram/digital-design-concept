// 꽃병 고르기: 하나만 고르고, 위 미리보기의 꽃병도 같이 바꿈
(function () {
  var stage = document.querySelector('.stage');
  var opts = document.querySelectorAll('.vase-opt');
  function pick(key) {
    opts.forEach(function (b) { b.setAttribute('aria-checked', b.dataset.vase === key ? 'true' : 'false'); });
    stage.dataset.vase = key;
  }
  opts.forEach(function (btn) {
    btn.addEventListener('click', function () {
      pick(btn.dataset.vase);
      try { localStorage.setItem('gd-vase', btn.dataset.vase); } catch (e) {}
    });
  });
  try {
    var saved = localStorage.getItem('gd-vase');
    if (saved && document.querySelector('.vase-opt[data-vase="' + saved + '"]')) pick(saved);
  } catch (e) {}
})();
