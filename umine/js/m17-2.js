// 스위치 (다시 와도 남게 저장)
document.querySelectorAll('.switch').forEach(b => {
  try { const v = localStorage.getItem(b.dataset.k); if (v !== null) b.setAttribute('aria-checked', v === '1'); } catch {}
  b.onclick = () => {
    const v = b.getAttribute('aria-checked') !== 'true';
    b.setAttribute('aria-checked', v);
    try { localStorage.setItem(b.dataset.k, v ? '1' : '0'); } catch {}
  };
});
// 설정 찾기
document.getElementById('q').oninput = e => {
  const q = e.target.value.trim().toLowerCase();
  let any = false;
  document.querySelectorAll('.sec').forEach(s => {
    let n = 0;
    s.querySelectorAll('li').forEach(li => { li.hidden = !!q && !li.textContent.toLowerCase().includes(q); if (!li.hidden) n++; });
    s.hidden = !n || (!q && 'extra' in s.dataset);
    any = any || !s.hidden;
  });
  document.getElementById('none').hidden = any;
};
