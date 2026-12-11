(() => {
  const DURATION_MS = 1200;
  const targets = Array.from(document.querySelectorAll('.skeleton'));
  if (!targets.length) return;

  const statusEl = document.querySelector('.loading-status');
  const stage = document.querySelector('.stage');
  const params = new URLSearchParams(window.location.search);
  const inIframe = window.self !== window.top;
  const queryMode = params.get('skeleton');

  let timer = null;
  let announceTimer = null;
  let held = queryMode === 'hold' || queryMode === '1';
  let lastMessage = '';

  const announce = (message) => {
    if (!statusEl) return;
    clearTimeout(announceTimer);
    announceTimer = setTimeout(() => {
      let next = message;
      if (next === lastMessage) next += '\u00A0';
      lastMessage = next;
      statusEl.textContent = next;
    }, 100);
  };

  const clearAnnouncement = () => {
    clearTimeout(announceTimer);
    if (statusEl) statusEl.textContent = '';
  };

  let dockEl = null;
  let stateLabelEl = null;
  let holdBtnEl = null;

  const updateDock = (state) => {
    if (!dockEl) return;
    dockEl.dataset.state = state;
    if (stateLabelEl) {
      stateLabelEl.textContent =
        state === 'held' ? '스켈레톤 고정' :
        state === 'loading' ? '로딩 중…' : '로딩 완료';
    }
    if (holdBtnEl) {
      holdBtnEl.setAttribute('aria-pressed', String(held));
    }
  };

  const setBusy = (busy) => {
    targets.forEach((el) => {
      if (busy) {
        el.classList.remove('sk-revealed');
        el.setAttribute('aria-busy', 'true');
        el.setAttribute('aria-hidden', 'true');
        el.setAttribute('inert', '');
      } else {
        el.removeAttribute('aria-busy');
        el.removeAttribute('aria-hidden');
        el.removeAttribute('inert');
        el.classList.add('sk-revealed');
      }
    });
  };

  const finishLoading = () => {
    clearTimeout(timer);
    timer = null;
    held = false;
    setBusy(false);
    clearAnnouncement();
    updateDock('loaded');
  };

  const startLoading = ({ hold = false } = {}) => {
    clearTimeout(timer);
    held = hold;
    setBusy(true);
    announce('Loading sleep content');
    updateDock(hold ? 'held' : 'loading');

    if (!hold) {
      timer = setTimeout(() => {
        finishLoading();
      }, DURATION_MS);
    }
  };

  // Mount external preview dock outside the 375x812 phone screen (standalone view only)
  if (!inIframe && stage) {
    stage.classList.add('has-sk-dock');
    dockEl = document.createElement('div');
    dockEl.className = 'sk-dock';
    dockEl.setAttribute('role', 'region');
    dockEl.setAttribute('aria-label', 'Skeleton UI controls');
    dockEl.innerHTML = `
      <span class="sk-dock-state">
        <span class="sk-dock-dot" aria-hidden="true"></span>
        <span class="sk-dock-label">로딩 중…</span>
      </span>
      <button type="button" class="sk-dock-btn" data-action="replay">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
        다시 보기
      </button>
      <button type="button" class="sk-dock-btn" data-action="hold" aria-pressed="false">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>
        스켈레톤 고정
      </button>
    `;
    stateLabelEl = dockEl.querySelector('.sk-dock-label');
    holdBtnEl = dockEl.querySelector('[data-action="hold"]');

    dockEl.querySelector('[data-action="replay"]').addEventListener('click', () => {
      startLoading({ hold: false });
    });

    holdBtnEl.addEventListener('click', () => {
      if (held) {
        finishLoading();
      } else {
        startLoading({ hold: true });
      }
    });

    stage.appendChild(dockEl);
  }

  // In index.html iframe thumbnails, show real content immediately unless ?skeleton is set
  if (inIframe && !queryMode) {
    setBusy(false);
    return;
  }

  startLoading({ hold: held });
})();
