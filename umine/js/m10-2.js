document.querySelectorAll('.switch').forEach(s => s.addEventListener('click', () =>
  s.setAttribute('aria-checked', s.getAttribute('aria-checked') !== 'true')));
