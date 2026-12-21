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
play($('.ring-on'), 'strokeDasharray', '0 100', '68 100', .05, .35);
document.querySelectorAll('.week i').forEach((bar, i) => {
  const s = .04 + i * .025;
  play(bar, 'opacity', 0, 1, s, s + .06);
  play(bar, 'transform', 'scaleY(.05)', 'scaleY(1)', s, s + .19);
});
play($('.bar i'), 'opacity', 0, 1, .075, .15);
play($('.bar i'), 'transform', 'scaleX(.02)', 'scaleX(1)', .075, .36);

// 순자산 가리기 (금액은 자산 화면 M5.1 과 같은 값)
$('.eye').addEventListener('click', e => {
  const on = e.currentTarget.getAttribute('aria-pressed') !== 'true';
  e.currentTarget.setAttribute('aria-pressed', on);
  $('#worth').textContent = on ? '¥ ****' : '¥ 128,450.80';
  $('#mask').textContent = on ? '隐私遮罩已开启' : '隐私遮罩已关闭';
});
