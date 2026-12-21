// 뒤로 가기: 들어온 기록이 있으면 이전 화면으로
document.querySelectorAll('[data-back]').forEach(a=>a.addEventListener('click',e=>{
  if(history.length>1&&document.referrer){e.preventDefault();history.back()}
}));
// 요일을 누르면 체크. 토요일(오늘)=첫 계획 +400, 수요일(빠진 날)=여행 계획 보충 +50
const $=id=>document.getElementById(id);
const btns=[...document.querySelectorAll('[data-day]')];
const base=btns.map(b=>({cls:b.className==='on'?'':b.className,icon:b.className==='on'?'assets/c2a3a86a8943a94a.svg':b.querySelector('img').getAttribute('src')}));
const on=btns.map(b=>b.className==='on'),start=on.filter(Boolean).length;
const TODAY=5,MISSED=2,fmt=n=>n.toLocaleString('en-US');
function render(){
  btns.forEach((b,i)=>{
    b.className=on[i]?(i===TODAY?'today on':'on'):base[i].cls;
    b.setAttribute('aria-pressed',on[i]);
    b.querySelector('img').src=on[i]?'assets/07eb90527edfe0a2.svg':base[i].icon;
  });
  const a=on[TODAY]?400:0,c=on[MISSED]?50:0,p=Math.round((13600+a)/200);
  $('total').textContent=`¥ ${fmt(34600+a+c)}.00`;
  $('days').textContent=42+on.filter(Boolean).length-start;
  $('saved1').textContent=fmt(13600+a);
  $('pct').textContent=p+'%';
  document.querySelector('.ring-arc').style.setProperty('--p',p);
  $('weeks').textContent=a?35:34;
  $('check').textContent=a?'今日已打卡':'打卡 +¥400';
  $('check').classList.toggle('is-done',!!a);
  $('saved2').textContent=fmt(5400+c);
  $('late').textContent=c?'本周少存的 ¥50 已补上':'本周少存了 ¥50，下周补上即可';
  $('makeup').textContent=c?'已补卡':'补卡';
}
const flip=i=>{on[i]=!on[i];render()};
btns.forEach((b,i)=>b.addEventListener('click',()=>flip(i)));
$('check').addEventListener('click',()=>flip(TODAY));
$('makeup').addEventListener('click',()=>flip(MISSED));
