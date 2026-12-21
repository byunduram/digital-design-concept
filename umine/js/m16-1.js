const on = document.getElementById('on'), off = document.getElementById('off');
const KEY = 'umine.homeCards';
const DEFAULT = { on: ['budget', 'hero', 'quick', 'todo', 'recent'], off: ['saving'] };
const mods = Object.fromEntries([...document.querySelectorAll('.mod')].map(m => [m.dataset.id, m]));
const ids = ul => [...ul.children].map(m => m.dataset.id);

function sync() {
  document.getElementById('onCount').textContent = on.children.length;
  document.getElementById('offCount').textContent = off.children.length;
}
function place(layout) {
  for (const [ul, list, v] of [[on, layout.on, true], [off, layout.off, false]])
    list.forEach(id => { ul.append(mods[id]); mods[id].querySelector('.switch').setAttribute('aria-checked', v); });
  sync();
}
// 저장해 둔 배치가 온전할 때만 되살린다
try {
  const s = JSON.parse(localStorage.getItem(KEY));
  if (s && [...s.on, ...s.off].sort().join() === Object.keys(mods).sort().join()) place(s);
} catch {}

// 켜고 끄면 보이는 목록 ↔ 숨긴 목록으로 옮긴다
Object.values(mods).forEach(m => {
  const sw = m.querySelector('.switch'), grip = m.querySelector('.grip');
  sw.onclick = () => {
    const v = sw.getAttribute('aria-checked') !== 'true';
    sw.setAttribute('aria-checked', v);
    clearTimeout(m.t);
    m.t = setTimeout(() => {
      const ul = v ? on : off;
      if (m.parentNode !== ul) { ul.append(m); sync(); sw.focus({ preventScroll: true }); }
    }, 220);
  };
  // 손잡이로 끌어 순서 바꾸기
  grip.onpointerdown = e => {
    e.preventDefault(); grip.setPointerCapture(e.pointerId);
    let y = e.clientY;
    m.classList.add('is-drag');
    grip.onpointermove = ev => {
      // 끄는 줄은 그대로 두고 이웃 줄을 넘긴다 (줄 자체를 옮기면 끌기가 끊긴다)
      for (;;) {
        const dy = ev.clientY - y, p = m.previousElementSibling, n = m.nextElementSibling, t = m.offsetTop;
        if (p && dy < -p.offsetHeight / 2) m.after(p);
        else if (n && dy > n.offsetHeight / 2) m.before(n);
        else break;
        y += m.offsetTop - t;
      }
      m.style.transform = `translateY(${ev.clientY - y}px)`;
    };
    grip.onpointerup = grip.onpointercancel = () => {
      grip.onpointermove = grip.onpointerup = grip.onpointercancel = null;
      m.classList.remove('is-drag'); m.style.transform = '';
    };
  };
  grip.onkeydown = e => {
    if (e.key === 'ArrowUp' && m.previousElementSibling) m.previousElementSibling.before(m);
    else if (e.key === 'ArrowDown' && m.nextElementSibling) m.nextElementSibling.after(m);
    else return;
    e.preventDefault(); grip.focus();
  };
});
document.getElementById('reset').onclick = () => { Object.values(mods).forEach(m => clearTimeout(m.t)); place(DEFAULT); };
document.getElementById('save').onclick = () => {
  // 방금 누른 스위치까지 반영
  const all = [...ids(on), ...ids(off)], isOn = id => mods[id].querySelector('.switch').getAttribute('aria-checked') === 'true';
  try { localStorage.setItem(KEY, JSON.stringify({ on: all.filter(isOn), off: all.filter(id => !isOn(id)) })); } catch {}
};
