// 뒤로: 앞 화면이 있으면 그리로, 없으면 링크의 대체 화면으로
document.querySelectorAll('[data-back]').forEach(a => a.addEventListener('click', e => {
  if (history.length > 1 && document.referrer) { e.preventDefault(); history.back(); }
}));
// 지출 / 수입 분류 전환
const tabs = [...document.querySelectorAll('.switcher button')];
tabs.forEach(b => b.addEventListener('click', () => {
  tabs.forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); });
}));

// 오른쪽 손잡이를 끌어 순서 바꾸기
document.querySelectorAll('.grab').forEach(grab => {
  const li = grab.closest('li');
  let from = null;
  grab.addEventListener('pointerdown', e => {
    from = e.clientY;
    grab.setPointerCapture(e.pointerId);
    li.classList.add('is-drag');
  });
  grab.addEventListener('pointermove', e => {
    if (from === null) return;
    const move = e.clientY - from;
    const next = li.nextElementSibling, prev = li.previousElementSibling;
    const top = li.offsetTop;
    if (next && move > next.offsetHeight / 2) next.after(li);
    else if (prev && move < -prev.offsetHeight / 2) prev.before(li);
    from += li.offsetTop - top; // 자리가 바뀐 만큼 기준도 옮긴다
    if (!grab.hasPointerCapture(e.pointerId)) grab.setPointerCapture(e.pointerId);
    li.style.transform = `translateY(${e.clientY - from}px)`;
  });
  const drop = () => { from = null; li.style.transform = ''; li.classList.remove('is-drag'); };
  grab.addEventListener('pointerup', drop);
  grab.addEventListener('pointercancel', drop);
});
