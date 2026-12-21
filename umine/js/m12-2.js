// 뒤로 가기: 들어온 기록이 있으면 이전 화면으로
document.querySelectorAll('[data-back]').forEach(a=>a.addEventListener('click',e=>{
  if(history.length>1&&document.referrer){e.preventDefault();history.back()}
}));
document.querySelectorAll('.switch').forEach(s=>s.addEventListener('click',()=>
  s.setAttribute('aria-checked',s.getAttribute('aria-checked')!=='true')));
// 환율: 다통화 화면에 적힌 값 (엔화는 100엔 기준)
const CUR={CNY:{sign:'¥',unit:1,rate:1},USD:{sign:'$',unit:1,rate:7.24},JPY:{sign:'¥',unit:100,rate:4.78},HKD:{sign:'HK$',unit:1,rate:.93}};
const $=id=>document.getElementById(id);
const amount=$('amount'),rateInput=$('rate-input');
let cur='USD',manual=null;
const num=s=>Number(String(s).replace(/,/g,''))||0;
const money=n=>n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
// 숫자와 소수점 하나만, 정수 자릿수·소수 자릿수 제한
const clean=(s,int,dec)=>{const [a,...b]=s.replace(/[^\d.]/g,'').split('.');return a.slice(0,int)+(b.length?'.'+b.join('').slice(0,dec):'')};

function render(){
  const c=CUR[cur],rate=manual??c.rate,cny=money(Math.round(num(amount.value)*rate/c.unit*100+1e-6)/100);
  $('pill').textContent=`${cur} ${c.sign}`;
  $('sign').textContent=c.sign;
  $('cur').value=cur;
  $('unit').textContent=`${c.unit} ${cur}`;
  $('rate').textContent=rate.toFixed(2);
  $('rate-from').textContent=manual===null?'今日汇率':'手动汇率';
  $('cny').textContent=`≈ ¥ ${cny}`;
  $('ok').textContent=`确认记入（折合 ¥${cny}）`;
  amount.parentNode.dataset.value=amount.value||'0';
  document.querySelector('.amount').classList.toggle('is-long',(c.sign+amount.value).length>9);
  document.querySelectorAll('[data-cur]').forEach(b=>{const on=b.dataset.cur===cur;b.classList.toggle('is-on',on);b.setAttribute('aria-pressed',on)});
}
function setCur(v){closeRate();cur=v;manual=null;$('adjust').disabled=cur==='CNY';render()}
document.querySelectorAll('[data-cur]').forEach(b=>b.addEventListener('click',()=>setCur(b.dataset.cur)));
$('cur').addEventListener('change',e=>setCur(e.target.value));

amount.addEventListener('focus',()=>{amount.value=amount.value.replace(/,/g,'');render();amount.select()});
amount.addEventListener('input',()=>{amount.value=clean(amount.value,7,2);render()});
amount.addEventListener('blur',()=>{amount.value=money(num(amount.value));render()});
amount.addEventListener('keydown',e=>{if(e.key==='Enter')amount.blur()});

// 手动调整: 환율 숫자를 직접 고친다
function closeRate(){rateInput.hidden=true;$('rate').hidden=false;$('adjust').textContent='手动调整'}
$('adjust').addEventListener('pointerdown',e=>e.preventDefault());
$('adjust').addEventListener('click',()=>{
  if(!rateInput.hidden){closeRate();return}
  rateInput.value=(manual??CUR[cur].rate).toFixed(2);
  rateInput.hidden=false;$('rate').hidden=true;$('adjust').textContent='完成调整';
  rateInput.focus();rateInput.select();
});
rateInput.addEventListener('input',()=>{rateInput.value=clean(rateInput.value,3,2);manual=num(rateInput.value)||null;render()});
rateInput.addEventListener('keydown',e=>{if(e.key==='Enter')closeRate()});

const from=new URLSearchParams(location.search).get('cur');
if(CUR[from])setCur(from);
