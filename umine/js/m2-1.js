// 뒤로: 앞 화면이 있으면 그리로, 없으면 링크의 대체 화면으로
document.querySelectorAll('[data-back]').forEach(a => a.addEventListener('click', e => {
  if (history.length > 1 && document.referrer) { e.preventDefault(); history.back(); }
}));
// 차트 움직임: 2초 한 바퀴, s~e 구간에서 from → to
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
function play(el, prop, from, to, s, e, easing = 'ease-out') {
  if (still) return;
  const frames = [{ [prop]: from, offset: s, easing }, { [prop]: to, offset: e }, { [prop]: to, offset: 1 }];
  if (s > 0) frames.unshift({ [prop]: from, offset: 0 });
  el.animate(frames, { duration: 2000, iterations: Infinity });
}
const $ = q => document.querySelector(q);

play($('.ring-bg'), 'opacity', 0, 1, 0, .125);
play($('.ring-on'), 'opacity', 0, 1, .05, .12);
play($('.ring-on'), 'strokeDasharray', '0 100', '68 100', .05, .375);
if (!still) document.querySelectorAll('.axis, .real').forEach(p => { p.style.strokeDasharray = '1.02'; });
play($('.axis'), 'strokeDashoffset', 1.02, 0, 0, .175);
play($('.ideal'), 'opacity', 0, 1, .05, .12);
$('.ideal').style.transformOrigin = '8px 0';
play($('.ideal'), 'transform', 'scaleX(.02)', 'scaleX(1)', .05, .325);
play($('.real'), 'opacity', 0, 1, .1, .17);
play($('.real'), 'strokeDashoffset', 1.02, 0, .1, .425);
play($('.dot'), 'opacity', 0, 1, .36, .42);
play($('.dot'), 'transform', 'scale(.01)', 'scale(1)', .36, .48, 'cubic-bezier(.45,1.45,.8,1)');

// 이번 주 예산을 ¥10 씩 손으로 조절 (이미 쓴 ¥340 아래로는 안 내려감)
let week = 820;
document.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => {
  week = Math.min(1760, Math.max(340, week + Number(b.dataset.step)));
  $('#week').textContent = '¥ ' + week.toLocaleString('en-US', { minimumFractionDigits: 2 });
}));
