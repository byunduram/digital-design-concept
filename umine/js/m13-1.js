// 상태별로 걸러 보기 (밀린 건 알림은 전체에서만)
const items=[...document.querySelectorAll('[data-status]')],tabs=document.querySelectorAll('[data-filter]');
tabs.forEach(t=>t.addEventListener('click',()=>{
  const f=t.dataset.filter;
  tabs.forEach(x=>{x.classList.toggle('is-on',x===t);x.setAttribute('aria-pressed',x===t)});
  let shown=0;
  items.forEach(i=>{i.hidden=!!f&&i.dataset.status!==f;if(!i.hidden)shown++});
  document.getElementById('overdue').hidden=!!f;
  document.getElementById('empty').hidden=shown>0;
}));
document.getElementById('remind').addEventListener('click',e=>{
  const b=e.currentTarget;b.disabled=true;b.querySelector('span').textContent='已发送提醒';
});
