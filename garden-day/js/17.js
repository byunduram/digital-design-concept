// Esc 키로 시트 닫기 (닫기 단추와 같은 곳으로 감)
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') { location.href = document.querySelector('.sheet-close').getAttribute('href'); }
});
