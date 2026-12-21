// 뒤로 가기: 들어온 기록이 있으면 이전 화면으로
document.querySelectorAll('[data-back]').forEach(a=>a.addEventListener('click',e=>{
  if(history.length>1&&document.referrer){e.preventDefault();history.back()}
}));
// 손잡이를 끌거나 위·아래 화살표 키로 순서 바꾸기
const list=document.querySelector('.list ul');
list.querySelectorAll('.grip').forEach(grip=>{
  const row=grip.closest('.cur');
  let startY=null;
  grip.addEventListener('pointerdown',e=>{startY=e.clientY;grip.setPointerCapture(e.pointerId);row.classList.add('is-drag')});
  grip.addEventListener('pointermove',e=>{
    if(startY===null)return;
    const dy=e.clientY-startY,h=row.offsetHeight,next=row.nextElementSibling,prev=row.previousElementSibling;
    if(dy>h/2&&next){list.insertBefore(next,row);startY+=h}
    else if(dy<-h/2&&prev){list.insertBefore(prev,row.nextSibling);startY-=h}
    row.style.transform=`translateY(${e.clientY-startY}px)`;
  });
  const end=()=>{startY=null;row.style.transform='';row.classList.remove('is-drag')};
  grip.addEventListener('pointerup',end);grip.addEventListener('pointercancel',end);
  grip.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'&&row.nextElementSibling)row.nextElementSibling.after(row);
    else if(e.key==='ArrowUp'&&row.previousElementSibling)row.previousElementSibling.before(row);
    else return;
    e.preventDefault();grip.focus();
  });
});
