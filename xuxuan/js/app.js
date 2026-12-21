// 화면 안 동작: 탭·필터·스위치·장바구니·검색·읽어 주기. 화면 이동은 HTML 링크로 한다.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const app = $('.app'), page = location.pathname.split('/').pop().replace('.html', '');

  // 휴대폰에서는 390 폭 디자인을 화면 폭에 맞춘다
  const fit = () => document.documentElement.style.setProperty('--z', innerWidth <= 480 ? innerWidth / 390 : 1);
  fit(); addEventListener('resize', fit);

  // 뒤로 가기: 이 사이트에서 온 기록이 있으면 그 화면, 없으면 링크에 적힌 첫 화면
  $$('[data-back]').forEach(a => a.addEventListener('click', e => {
    if (history.length > 1 && document.referrer.startsWith(location.origin)) { e.preventDefault(); history.back(); }
  }));

  const toast = text => {
    $('.toast')?.remove();
    const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = text;
    app.append(t); setTimeout(() => t.remove(), 1800);
  };

  // 목록 거르기: 화면별로 [탭 순서] → 보일 항목 번호 (없으면 전부)
  const SHOW = {
    's02-2-orders': [null, [1], [0], []],
    's02-3-favorites': [null, [0, 1], [0, 1, 2], []],
    's16-messages': [null, [1]],
    's08-reviews': [null, null, [1], [0]],
    's08-reviews-2': [null, null, [1], [0]],
  };
  const items = () => page === 's16-messages' ? $$('main > section').slice(0, 2) : $$('main article');
  const filter = i => {
    const list = items(), pick = SHOW[page]?.[i];
    if (!SHOW[page]) return;
    list.forEach((el, n) => { el.hidden = !!pick && !pick.includes(n); });
    $('.empty')?.remove();
    if (pick && !pick.length) list[0].insertAdjacentHTML('beforebegin', '<p class="empty">暂无相关内容</p>');
  };

  // 탭: 고른 것과 원래 켜져 있던 것의 모양을 맞바꾼다
  const looks = el => [el, ...$$('*', el)].map(x => [x, x.className, x.getAttribute('src')]);
  const swap = (a, b) => {
    for (const el of [a, b]) { // 자리가 정해진 단추는 제자리에 둔다
      const c = getComputedStyle(el);
      if (c.position === 'absolute') Object.assign(el.style, { left: c.left, top: c.top, width: c.width });
    }
    let A = looks(a), B = looks(b);
    if (A.length !== B.length) { // 안쪽 구성이 다른 카드(환불 방식)는 테두리와 동그라미만 바꾼다
      const ends = l => [l[0], l.filter(x => x[2]).pop()];
      A = ends(A); B = ends(B);
    }
    A.forEach(([x, c, s], i) => {
      if (!B[i]) return;
      const [y, d, t] = B[i];
      x.className = d; y.className = c;
      if (s && t) { x.src = t; y.src = s; }
    });
  };
  const priceOf = el => +((el.textContent.match(/到手 ?¥([\d,]+)/) ?? el.textContent.match(/¥([\d,]+)/))?.[1].replace(',', '') ?? 0);
  const tab = el => {
    const all = $$(':scope > [data-act=tab]', el.parentElement), on = all.find(x => x.getAttribute('aria-pressed') === 'true');
    if (on === el) return;
    swap(el, on);
    on.setAttribute('aria-pressed', 'false'); el.setAttribute('aria-pressed', 'true');
    if (page === 'f02-product') {
      const a = $('span', on), b = $('span', el);
      a.textContent = a.textContent.replace('（已选）', ''); b.textContent += '（已选）';
    }
    if (page === 's03-3-photo-search') {
      const cards = $$('main a[href="f02-product.html"]'), box = cards[0].parentElement;
      cards.forEach((c, i) => { c.dataset.n ??= i; });
      const byPrice = el.textContent.includes('价格');
      cards.sort((a, b) => byPrice ? priceOf(a) - priceOf(b) : a.dataset.n - b.dataset.n).forEach(c => box.append(c));
    }
    filter(all.indexOf(el));
  };
  const press = el => {
    const was = el.getAttribute('aria-pressed') === 'true', all = $$(':scope > [data-act=press]', el.parentElement);
    all.forEach(x => x.setAttribute('aria-pressed', 'false'));
    el.setAttribute('aria-pressed', String(!was));
    filter(was ? 0 : all.indexOf(el));
  };

  // 장바구니: 가게 체크는 그 가게 상품 전부, 합계는 체크한 상품만
  const checked = el => el.getAttribute('aria-checked') === 'true';
  const setCheck = (el, v) => el.setAttribute('aria-checked', String(v));
  const check = el => {
    const shop = el.closest('section'), [head, ...goods] = $$('[data-act=check]', shop), v = !checked(el);
    setCheck(el, v);
    if (el === head) goods.forEach(g => setCheck(g, v)); else setCheck(head, goods.every(checked));
    let sum = 0;
    $$('main section').forEach(s => $$('[data-act=check]', s).slice(1).forEach(c => {
      let row = c; while (!row.textContent.includes('到手')) row = row.parentElement;
      if (checked(c)) sum += priceOf(row);
    }));
    const total = $$('p', app).filter(p => /^¥[\d.]+$/.test(p.textContent)).pop();
    total.textContent = '¥' + sum.toFixed(2);
  };

  // 어르신 화면: 상품·후기·결제 결과를 소리로 읽는다
  const speak = el => {
    if (!('speechSynthesis' in window)) return;
    const text = page === 'e02-product' ? $$('main p').map(p => p.textContent).find(t => t.includes('“'))
      : page === 'e04-paid' ? $$('.page *').filter(x => !x.children.length).map(p => p.textContent).filter(t => /买好|实付/.test(t)).join('，')
      : (() => { let c = el; while (!/¥/.test(c.textContent)) c = c.parentElement; return $$('p,span[class^=t],h2,h3', c).filter(p => !el.contains(p)).map(p => p.textContent).join('，'); })();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/¥(\d+)/g, '$1元')); u.lang = 'zh-CN'; u.rate = .9;
    speechSynthesis.speak(u);
  };

  // 첫 화면 바로가기 관리: 빼기·넣기 (모두 8칸)
  const grid = () => $('[data-act=remove]')?.parentElement.parentElement ?? $('[data-slots]');
  const count = g => { const h = $$('main h2, main p').find(x => x.textContent.includes('首页快捷槽位')); h.textContent = `首页快捷槽位 (${g.children.length}/8)`; };
  const remove = el => {
    const g = grid(), tile = el.parentElement, name = tile.textContent.replace('−', '').trim();
    g.dataset.slots = ''; g._sample ??= tile.cloneNode(true); tile.remove(); count(g);
    const back = $$('[data-act=add]').find(b => b.dataset.name === name);
    if (back) $('span', back).textContent = '+ 添加到首页';
  };
  const add = el => {
    const g = grid(), row = el.parentElement, label = $('span', el);
    if (label.textContent === '已添加') return;
    if (g.children.length >= 8) return toast('首页快捷位已满，请先移除一个');
    const tile = (g._sample ?? $('[data-act=remove]').parentElement).cloneNode(true), name = $$('p', row)[0].textContent;
    $('img', tile).src = $('img', row).src; $('p', tile).textContent = name;
    g.lastElementChild.before(tile); count(g); el.dataset.name = name; label.textContent = '已添加';
  };

  const ACT = {
    tab, press, check, speak, remove, add,
    switch: el => setCheck(el, !checked(el)),
    claim: el => { $$('span', el).filter(s => s.textContent === '全部领取').forEach(s => { s.textContent = '已领取'; }); },
    clear: el => { el.closest('section').hidden = true; },
  };
  app.addEventListener('click', e => { const el = e.target.closest('[data-act]'); if (el) ACT[el.dataset.act](el); });

  const input = $('input');
  input?.addEventListener('keydown', e => { if (e.key === 'Enter' && input.value.trim()) location.href = 'f01-results.html'; });
})();
