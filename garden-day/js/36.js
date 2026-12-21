// 이름 짓기 화면에서 정한 이름이 있으면 제목에 보여 줌
(function () {
  var name = null;
  try { name = localStorage.getItem('gd-bouquet-name'); } catch (e) {}
  if (name) document.querySelector('.work-name').textContent = name;
})();
