// 뒤로: 들어온 화면이 있으면 그리로, 없으면 링크의 대체 화면으로
document.querySelectorAll('[data-back]').forEach(a => a.addEventListener('click', e => {
  if (history.length > 1 && document.referrer) { e.preventDefault(); history.back(); }
}));

const $ = id => document.getElementById(id);
const isOn = s => s.getAttribute('aria-checked') === 'true';
document.querySelectorAll('.switch').forEach(s => s.addEventListener('click', () => s.setAttribute('aria-checked', !isOn(s))));

// 동기화를 끄면 상태 글도 바뀐다
$('sync').addEventListener('click', () => {
  const on = isOn($('sync'));
  $('statusText').textContent = on ? '已同步' : '同步已关闭';
  $('status').classList.toggle('off', !on);
});

// 금액 가림은 저장해 두고 자산 화면(m5-1)이 읽는다
try { $('mask').setAttribute('aria-checked', localStorage.getItem('umine.mask') === '1'); } catch (e) {}
$('mask').addEventListener('click', () => { try { isOn($('mask')) ? localStorage.setItem('umine.mask', '1') : localStorage.removeItem('umine.mask'); } catch (e) {} });
