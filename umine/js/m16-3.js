// 뒤로: 앞 화면이 있으면 그리로, 없으면 링크의 대체 화면으로
document.querySelector('[data-back]').addEventListener('click', e => {
  if (history.length > 1 && document.referrer) { e.preventDefault(); history.back(); }
});

// 영수증 크게 보기 (어디를 눌러도 닫힘)
const view = document.getElementById('view');
document.getElementById('open').onclick = () => view.showModal();
view.onclick = () => view.close();
