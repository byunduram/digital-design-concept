// 앞 화면이 있으면 그리로, 없으면 링크 주소로
document.querySelectorAll('[data-back]').forEach(a => a.addEventListener('click', e => {
  if (history.length > 1 && document.referrer) { e.preventDefault(); history.back(); }
}));

// 플래시 켜고 끄기
const flash = document.getElementById('flash');
flash.addEventListener('click', () => flash.setAttribute('aria-pressed', flash.getAttribute('aria-pressed') !== 'true'));

// 한 장 / 여러 장. 한 장일 때는 연속 촬영 표시를 숨긴다
const modes = document.querySelectorAll('.mode button');
modes.forEach(btn => btn.addEventListener('click', () => {
  modes.forEach(b => b.setAttribute('aria-checked', b === btn));
  document.getElementById('burst').hidden = !('burst' in btn.dataset);
}));
