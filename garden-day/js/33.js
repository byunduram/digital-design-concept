// 33 插花工坊
(function () {
  var preview = document.querySelector('.preview');
  var flowers = document.querySelectorAll('.opt[data-flower]');
  var vases = document.querySelectorAll('.opt[data-vase]');
  var note = document.querySelector('[data-note]');
  var NOTE = '保存当前搭配，不消耗花材。';

  function setNote(text, warn) {
    note.textContent = text;
    note.parentNode.classList.toggle('is-warn', !!warn);
  }
  function setFlower(btn, on) {
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    var stems = preview.querySelector('.stems[data-flower="' + btn.dataset.flower + '"]');
    if (on && stems.hidden) stems.classList.add('is-new'); // 새로 넣은 꽃만 떠오르듯 나타남
    stems.hidden = !on;
  }
  function setVase(name) {
    vases.forEach(function (b) { b.setAttribute('aria-checked', b.dataset.vase === name ? 'true' : 'false'); });
    preview.dataset.vase = name;
  }
  // 꽃병 값은 35 화면과 같은 이름으로 나눠 씀
  function store(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }
  try {
    var saved = localStorage.getItem('gd-vase');
    if (saved && document.querySelector('.opt[data-vase="' + saved + '"]')) setVase(saved);
  } catch (e) {}

  // 꽃: 여러 개 고르기 (누르면 꽃다발에 넣거나 뺌)
  flowers.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setFlower(btn, btn.getAttribute('aria-pressed') !== 'true');
      setNote(NOTE);
    });
  });
  // 꽃병: 하나만 고르기 (고른 꽃은 그대로)
  vases.forEach(function (btn) {
    btn.addEventListener('click', function () { setVase(btn.dataset.vase); store('gd-vase', btn.dataset.vase); });
  });
  // 重置: 처음 조합으로 (雏菊·郁金香·鸢尾 + 雾粉圆瓶)
  document.querySelector('[data-reset]').addEventListener('click', function () {
    flowers.forEach(function (btn) { setFlower(btn, btn.dataset.flower !== 'rose'); });
    setVase('pink');
    store('gd-vase', 'pink');
    setNote(NOTE);
  });
  // 保存作品: 꽃이 하나도 없으면 안내만 바꾸고 머무름. 있으면 저장 표시를 남기고 34 화면으로 (새 작품은 이름 없음에서 시작)
  document.querySelector('[data-save]').addEventListener('click', function (e) {
    if (!document.querySelector('.opt[data-flower][aria-pressed="true"]')) {
      e.preventDefault();
      setNote('先选至少一枝花，再保存作品。', true);
      return;
    }
    store('gd-bouquet-saved', '1');
    try { localStorage.removeItem('gd-bouquet-name'); } catch (err) {}
  });
  // 뒤로: 온 곳이 있으면 그곳으로, 없으면 링크대로
  document.querySelector('[data-back]').addEventListener('click', function (e) {
    if (document.referrer && history.length > 1) { e.preventDefault(); history.back(); }
  });
})();
