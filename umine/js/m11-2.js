// 뒤로 가기: 들어온 기록이 있으면 이전 화면으로
document.querySelectorAll('[data-back]').forEach(a=>a.addEventListener('click',e=>{
  if(history.length>1&&document.referrer){e.preventDefault();history.back()}
}));
document.querySelectorAll('.switch').forEach(s=>s.addEventListener('click',()=>
  s.setAttribute('aria-checked',s.getAttribute('aria-checked')!=='true')));
// 忽略: 목록에서 빼고 남은 건수와 합계를 다시 계산
const list=document.querySelector('.bills'),all=document.getElementById('all');
list.addEventListener('click',e=>{
  if(!e.target.closest('.ignore'))return;
  e.target.closest('.bill').remove();
  const left=[...list.children],sum=left.reduce((n,b)=>n+Number(b.dataset.amount),0);
  document.getElementById('count').textContent=left.length;
  all.textContent=left.length?`批量确认全部（${left.length} 笔 · -¥${sum.toFixed(2)}）`:'暂无待确认账单';
  all.classList.toggle('is-off',!left.length);
  if(left.length)all.removeAttribute('aria-disabled');else{all.setAttribute('aria-disabled','true');all.tabIndex=-1}
});
