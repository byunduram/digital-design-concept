// 뒤로 가기: 들어온 기록이 있으면 이전 화면으로
document.querySelectorAll('[data-back]').forEach(a=>a.addEventListener('click',e=>{
  if(history.length>1&&document.referrer){e.preventDefault();history.back()}
}));
