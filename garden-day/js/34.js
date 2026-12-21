// 공방에서 꽃다발을 저장했으면(저장 표시 또는 ?saved=1) 빈 상태 대신 작품 카드를 보여 줌
(function () {
  var saved = false, name = null;
  try {
    saved = localStorage.getItem('gd-bouquet-saved') === '1';
    name = localStorage.getItem('gd-bouquet-name');
  } catch (e) {}
  if (/[?&]saved=1/.test(location.search)) saved = true;
  if (saved) {
    document.querySelector('.empty').hidden = true;
    document.querySelector('.work').hidden = false;
  }
  if (name) document.querySelector('.work-name').textContent = name;
})();
