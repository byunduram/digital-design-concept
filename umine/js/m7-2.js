// 앞 화면이 있으면 그리로, 없으면 링크 주소로
document.querySelectorAll('[data-back]').forEach(a => a.addEventListener('click', e => {
  if (history.length > 1 && document.referrer) { e.preventDefault(); history.back(); }
}));

document.querySelectorAll('.switch').forEach(s => s.addEventListener('click', () =>
  s.setAttribute('aria-checked', s.getAttribute('aria-checked') !== 'true')));

// 형식·버전은 하나만 고른다 (좌우 화살표로도 이동)
document.querySelectorAll('[role=radiogroup]').forEach(group => {
  const items = [...group.querySelectorAll('[role=radio]')];
  const pick = target => items.forEach(el => {
    el.setAttribute('aria-checked', el === target);
    el.tabIndex = el === target ? 0 : -1;
  });
  pick(items.find(el => el.getAttribute('aria-checked') === 'true'));
  group.addEventListener('click', e => { const el = e.target.closest('[role=radio]'); if (el) pick(el); });
  group.addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = items[(items.indexOf(document.activeElement) + step + items.length) % items.length];
    pick(next); next.focus();
  });
});
