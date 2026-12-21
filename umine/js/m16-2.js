const $ = id => document.getElementById(id);
const app = document.querySelector('.app'), bills = () => [...document.querySelectorAll('.bill')];
const FILTERS = {
  month:   { all: '2026年11月', options: ['2026年11月', '2026年10月'] },
  amount:  { all: '金额区间', options: ['不限', '¥0–100', '¥100–500', '¥500 以上'] },
  account: { all: '账户', options: ['全部账户', '招商银行信用卡', '招商银行储蓄卡', '微信余额'], more: ['管理账户', 'm5-1.html'] },
  tag:     { all: '标签', options: ['全部标签', '#家庭采购', '待报销'], more: ['管理标签', 'm15-1.html'] }
};
const RANGE = { '¥0–100': [0, 100], '¥100–500': [100, 500], '¥500 以上': [500, Infinity] };
const now = {};                       // 지금 고른 값. 없으면 '전체'
const cash = n => '¥' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function match(b) {
  const amt = Math.abs(+b.dataset.amt), q = $('q').value.trim().toLowerCase();
  if (now.month) return false;        // 10월 기록은 없음
  if (now.amount) { const [lo, hi] = RANGE[now.amount]; if (amt < lo || amt >= hi) return false; }
  if (now.account && b.dataset.account !== now.account) return false;
  if (now.tag && !(now.tag === '待报销' ? 'claim' in b.dataset : b.dataset.tag === now.tag)) return false;
  if (!q) return true;
  const range = q.match(/^¥?\s*(\d+(?:\.\d+)?)\s*[-–~到]\s*¥?\s*(\d+(?:\.\d+)?)$/);   // "100-300" 처럼 쓰면 금액 구간
  if (range) return amt >= +range[1] && amt <= +range[2];
  return b.querySelector('.face').textContent.toLowerCase().replace(/[,\s]/g, '').includes(q.replace(/[,\s]/g, ''));
}
function apply() {
  let any = false;
  document.querySelectorAll('.group').forEach(g => {
    let out = 0, inc = 0, n = 0;
    g.querySelectorAll('.bill').forEach(b => {
      b.hidden = !match(b);
      if (b.hidden) { b.classList.remove('is-picked'); return; }
      n++; const a = +b.dataset.amt; a < 0 ? out -= a : inc += a;
    });
    g.hidden = !n; any = any || n > 0;
    g.querySelector('.total').textContent = [out && '支 ' + cash(out), inc && '收 ' + cash(inc)].filter(Boolean).join(' · ');
  });
  $('none').hidden = any; $('hint').hidden = !any;
  bulk();
}

// 거르기 칩
let openKey = null;
function drawOptions() {
  document.querySelectorAll('.chip').forEach(c => {
    const k = c.dataset.k;
    c.setAttribute('aria-expanded', k === openKey);
    c.firstElementChild.textContent = now[k] || FILTERS[k].all;
    const on = k === 'month' || !!now[k];
    c.classList.toggle('is-on', on);
    c.querySelector('img').src = `assets/${on ? '2a9d5446a8f1d17a' : '8a1e6423e7f2918a'}.svg`;
  });
  $('options').hidden = !openKey;
  if (!openKey) return;
  const f = FILTERS[openKey];
  $('options').innerHTML = f.options.map((o, i) => `<button type="button" data-i="${i}" aria-pressed="${(now[openKey] || f.options[0]) === o}">${o}</button>`).join('')
    + (f.more ? `<a href="${f.more[1]}">${f.more[0]}</a>` : '');
}
$('chips').onclick = e => {
  const c = e.target.closest('.chip'); if (!c) return;
  openKey = openKey === c.dataset.k ? null : c.dataset.k; drawOptions();
};
$('options').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  now[openKey] = +b.dataset.i ? FILTERS[openKey].options[b.dataset.i] : null;
  openKey = null; drawOptions(); apply();
};
$('q').oninput = apply;
$('clear').onclick = () => { for (const k in now) now[k] = null; $('q').value = ''; openKey = null; drawOptions(); apply(); };

// 여러 개 고르기
const multi = () => app.classList.contains('is-multi');
function bulk() {
  const p = bills().filter(b => b.classList.contains('is-picked'));
  $('bulk').hidden = !multi();
  $('bulkText').textContent = `已选 ${p.length} 笔`;
  $('bulkDel').disabled = !p.length;
}
$('multi').onclick = () => {
  const v = app.classList.toggle('is-multi');
  $('multi').setAttribute('aria-pressed', v);
  $('multi').querySelector('span').textContent = v ? '完成' : '多选';
  bills().forEach(b => { shut(b); b.classList.remove('is-picked'); });
  bulk();
};
$('bulkDel').onclick = () => { document.querySelectorAll('.is-picked').forEach(b => b.remove()); apply(); };

// 밀기
const shut = b => { b.classList.remove('is-open', 'to-left'); b.querySelector('.face').style.transform = ''; };
function toggleClaim(b) {
  const had = 'claim' in b.dataset;
  if (had) { delete b.dataset.claim; b.querySelector('.claim').remove(); }
  else { b.dataset.claim = ''; b.querySelector('.name').insertAdjacentHTML('beforeend', '<em class="claim">待报销</em>'); }
}
bills().forEach(b => {
  const face = b.querySelector('.face');
  let x0 = null, base = 0, dx = 0, moved = false;
  face.ondragstart = () => false;
  face.onpointerdown = e => {
    if (multi() || e.button) return;
    bills().forEach(o => o !== b && shut(o));
    x0 = e.clientX; base = b.classList.contains('to-left') ? -112 : 0; dx = base; moved = false;
  };
  face.onpointermove = e => {
    if (x0 === null) return;
    const d = e.clientX - x0;
    if (!moved && Math.abs(d) < 8) return;
    if (!moved) { moved = true; face.setPointerCapture(e.pointerId); face.classList.add('is-drag'); b.classList.add('is-open'); }
    // 수입은 정산 대상이 아니라 오른쪽으로 밀리지 않는다
    dx = Math.max(-112, Math.min(+b.dataset.amt < 0 ? 84 : 0, base + d));
    b.classList.toggle('to-left', dx < 0);
    face.style.transform = `translateX(${dx}px)`;
  };
  face.onpointerup = face.onpointercancel = e => {
    if (x0 === null) return;
    x0 = null; face.classList.remove('is-drag');
    if (!moved) return;
    if (dx < -50) { face.style.transform = 'translateX(-112px)'; return; }
    const hit = dx > 60 && e.type === 'pointerup';
    shut(b);
    if (hit) { toggleClaim(b); apply(); }
  };
  face.addEventListener('click', e => {
    if (multi()) { e.preventDefault(); b.classList.toggle('is-picked'); bulk(); }
    else if (moved) { e.preventDefault(); moved = false; }
    else if (b.classList.contains('is-open')) { e.preventDefault(); shut(b); }
  });
  b.querySelector('.acts button').onclick = () => { b.remove(); apply(); };
});
