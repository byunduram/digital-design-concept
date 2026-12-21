// 09·10 大花圃 공통 동작
(function () {
  var MAX = 48, BASE = 24, KEY = 'gd-big-garden';
  var slots = Array.prototype.slice.call(document.querySelectorAll('.slot'))
    .sort(function (a, b) { return a.dataset.n - b.dataset.n; });
  var seeds = document.querySelectorAll('.seed');
  var hint = document.querySelector('[data-hint]');
  var planted = [];           // 이번에 옮겨 심은 꽃 그림 주소 (순서대로)
  try { planted = JSON.parse(sessionStorage.getItem(KEY)) || []; } catch (e) {}

  function put(slot, src) {
    var img = document.createElement('img');
    img.src = src; img.alt = '';
    slot.appendChild(img);
    slot.classList.add('is-on');
  }
  function count() {
    var n = BASE + planted.length;
    document.querySelectorAll('[data-count="planted"]').forEach(function (el) { el.textContent = n; });
    document.querySelectorAll('[data-count="free"]').forEach(function (el) { el.textContent = MAX - n; });
    document.querySelector('[data-bar]').style.width = (n / MAX * 100) + '%';
  }
  // 낮/밤을 오가도 심은 꽃이 남도록 되살림
  planted.forEach(function (src, i) { if (slots[i]) put(slots[i], src); });
  count();

  // 꽃 카드: 고르고, 빈자리에 한 송이 옮겨 심기
  seeds.forEach(function (btn) {
    btn.addEventListener('click', function () {
      seeds.forEach(function (b) { b.setAttribute('aria-checked', 'false'); });
      btn.setAttribute('aria-checked', 'true');
      document.querySelector('[data-pick]').src = btn.dataset.img;
      if (planted.length >= slots.length) { hint.textContent = '花圃已经种满啦'; return; }
      slots[planted.length].classList.add('is-new'); // 방금 심은 꽃만 톡 튀어나옴
      put(slots[planted.length], btn.dataset.img);
      planted.push(btn.dataset.img);
      try { sessionStorage.setItem(KEY, JSON.stringify(planted)); } catch (e) {}
      count();
    });
  });

  // 去插花: 공방은 늘 처음 꽃병(雾粉圆瓶)으로 열림
  document.querySelector('.go-studio').addEventListener('click', function () {
    try { localStorage.setItem('gd-vase', 'pink'); } catch (e) {}
  });

  // 뒤로: 온 곳이 있으면 그곳으로, 없으면 링크대로
  document.querySelectorAll('[data-back]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (document.referrer && history.length > 1) { e.preventDefault(); history.back(); }
    });
  });
})();
