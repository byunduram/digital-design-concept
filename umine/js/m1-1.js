// 「首页卡片设置」(m16-1) 에서 저장한 배치를 홈에 반영
(() => {
  const scroll = document.querySelector('.scroll');
  const part = {
    budget: document.querySelector('.metrics'), hero: document.querySelector('.balance'),
    quick: document.querySelector('.quick'), recent: document.querySelector('.recent')
  };
  const BASE = ['budget', 'hero', 'quick', 'recent'];
  try {
    const s = JSON.parse(localStorage.getItem('umine.homeCards'));
    if (s) {
      s.off.forEach(id => { if (part[id]) part[id].hidden = true; });
      const on = s.on.filter(id => part[id]);
      // 순서를 바꾼 적이 있을 때만 다시 줄 세운다
      if (on.join() !== BASE.filter(id => on.includes(id)).join()) on.forEach(id => scroll.append(part[id]));
    }
  } catch (e) {}
  // 금액 가리기를 켜 두었으면 숫자를 가린다
  try {
    if (localStorage.getItem('umine.mask') === '1')
      document.querySelectorAll('.balance strong, .flow, .metrics b, .amount').forEach(el => {
        const t = [...el.childNodes].find(n => n.nodeType === 3 && n.data.trim());
        if (t) t.data = t.data.replace(/[\d,.]+/, '****');
      });
  } catch (e) {}
})();
