// 뒤로: 앞 화면이 있으면 돌아가고, 없으면 링크대로 감
document.querySelectorAll('[data-back]').forEach(function (a) {
  a.addEventListener('click', function (e) {
    if (history.length > 1) { e.preventDefault(); history.back(); }
  });
});
// 켜고 끄기
document.querySelectorAll('.s-toggle').forEach(function (btn) {
  btn.addEventListener('click', function () {
    btn.setAttribute('aria-checked', btn.getAttribute('aria-checked') === 'true' ? 'false' : 'true');
  });
});
// 저장: 잠깐 저장됨 표시
var save = document.getElementById('save');
save.addEventListener('click', function () {
  save.textContent = '已保存';
  setTimeout(function () { save.textContent = '保存'; }, 1200);
});
// 목적지가 없는 링크는 제자리에 둠
document.querySelectorAll('a[href="#"]').forEach(function (a) {
  a.addEventListener('click', function (e) { e.preventDefault(); });
});
