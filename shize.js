// SHize v1.0 — Server-Sided Monke Size Mod Menu for Spherical Monke
(function () {
  if (window.__SHIZE_CLEANUP__) {
    try { window.__SHIZE_CLEANUP__(); } catch (_) {}
  }

  function applyScale(val) {
    const s = Math.max(0.25, Math.min(4.0, Math.round(Number(val) * 100) / 100));
    if (typeof game !== 'undefined' && typeof game.setScale === 'function') {
      game.setScale(s);
    } else if (window.__SPHERICAL_MONKE__ && typeof window.__SPHERICAL_MONKE__.getGame === 'function') {
      const g = window.__SPHERICAL_MONKE__.getGame();
      if (g) g.modMonkeScale = s;
    }
    return s;
  }

  function readScale() {
    if (typeof game !== 'undefined' && typeof game.getScale === 'function') {
      return Number(game.getScale()) || 1;
    }
    if (window.__SPHERICAL_MONKE__ && typeof window.__SPHERICAL_MONKE__.getGame === 'function') {
      const g = window.__SPHERICAL_MONKE__.getGame();
      if (g && typeof g.modMonkeScale === 'number') return g.modMonkeScale;
    }
    return 1;
  }

  const root = document.createElement('div');
  root.id = 'shize-mod-menu';
  root.style.cssText =
    'position:fixed;top:74px;left:18px;z-index:99999;width:270px;border:3.5px solid #1D130E;border-bottom-width:7px;border-radius:18px;background:#F5EEDB;color:#1D130E;box-shadow:0 8px 0 rgba(29,19,14,0.35);font-family:system-ui,-apple-system,sans-serif;user-select:none;overflow:hidden;';
  root.addEventListener('pointerdown', (e) => e.stopPropagation());

  // Header (draggable)
  const header = document.createElement('div');
  header.style.cssText =
    'display:flex;align-items:center;justify-content:space-between;padding:9px 12px;background:#38BDF8;border-bottom:3px solid #1D130E;cursor:grab;';
  header.innerHTML =
    '<div style="display:flex;align-items:center;gap:7px;">' +
    '<span style="font-weight:900;font-size:15px;letter-spacing:0.06em;">SHize</span>' +
    '<span style="background:#1D130E;color:#86EFAC;font-size:9px;font-weight:900;padding:2px 6px;border-radius:6px;letter-spacing:0.05em;">SERVER-SIDED</span>' +
    '</div>';

  const hideBtn = document.createElement('button');
  hideBtn.type = 'button';
  hideBtn.textContent = '−';
  hideBtn.title = 'Minimize (Z)';
  hideBtn.style.cssText =
    'cursor:pointer;width:24px;height:24px;border:2px solid #1D130E;border-radius:7px;background:#FFFDF7;color:#1D130E;font-weight:900;font-size:14px;line-height:1;';
  header.appendChild(hideBtn);

  const body = document.createElement('div');
  body.style.cssText = 'padding:12px;display:flex;flex-direction:column;gap:10px;';

  // Size Readout
  const readoutRow = document.createElement('div');
  readoutRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;';
  const labelEl = document.createElement('span');
  labelEl.textContent = 'MONKE SIZE';
  labelEl.style.cssText = 'font-size:11px;font-weight:900;letter-spacing:0.06em;color:#4A3528;';
  const valBadge = document.createElement('span');
  valBadge.style.cssText =
    'background:#FFBE3B;border:2px solid #1D130E;border-radius:8px;padding:2px 9px;font-size:13px;font-weight:900;font-family:monospace;';
  readoutRow.appendChild(labelEl);
  readoutRow.appendChild(valBadge);

  // Slider
  const slider = document.createElement('input');
  slider.type = 'range';
  slider.min = '0.25';
  slider.max = '4.00';
  slider.step = '0.05';
  slider.style.cssText = 'width:100%;accent-color:#0284C7;cursor:pointer;';

  function syncUi(scale) {
    const s = applyScale(scale);
    slider.value = s.toFixed(2);
    valBadge.textContent = s.toFixed(2) + 'x';
  }

  slider.addEventListener('input', () => syncUi(slider.value));

  // Presets Grid
  const presets = [
    { label: 'ANT', val: 0.35, bg: '#E0F2FE' },
    { label: 'MINI', val: 0.6, bg: '#BAE6FD' },
    { label: 'NORMAL', val: 1.0, bg: '#86EFAC' },
    { label: 'BIG', val: 1.75, bg: '#FDE68A' },
    { label: 'GIANT', val: 2.5, bg: '#FDBA74' },
    { label: 'TITAN', val: 4.0, bg: '#FCA5A5' },
  ];

  const grid = document.createElement('div');
  grid.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:6px;';
  presets.forEach((p) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.innerHTML = p.label + '<div style="font-size:9px;opacity:0.8;">' + p.val + 'x</div>';
    btn.style.cssText =
      'cursor:pointer;border:2px solid #1D130E;border-bottom:4px solid #1D130E;border-radius:10px;background:' +
      p.bg +
      ';color:#1D130E;padding:5px 4px;font-size:11px;font-weight:900;line-height:1.15;';
    btn.onclick = () => syncUi(p.val);
    grid.appendChild(btn);
  });

  // Reset + Hint Footer
  const resetBtn = document.createElement('button');
  resetBtn.type = 'button';
  resetBtn.textContent = 'RESET SIZE (1.00x)';
  resetBtn.style.cssText =
    'cursor:pointer;border:2.5px solid #1D130E;border-bottom:4.5px solid #1D130E;border-radius:11px;background:#FFFDF7;color:#1D130E;padding:7px 10px;font-size:11px;font-weight:900;letter-spacing:0.04em;';
  resetBtn.onclick = () => syncUi(1.0);

  const hint = document.createElement('div');
  hint.textContent = 'Everyone in your room sees your size · Press [Z] to toggle';
  hint.style.cssText = 'font-size:10px;font-weight:700;color:#6B4F3B;text-align:center;';

  body.appendChild(readoutRow);
  body.appendChild(slider);
  body.appendChild(grid);
  body.appendChild(resetBtn);
  body.appendChild(hint);

  root.appendChild(header);
  root.appendChild(body);
  document.body.appendChild(root);

  // Minimize toggle
  let minimized = false;
  function setMinimized(next) {
    minimized = next;
    body.style.display = minimized ? 'none' : 'flex';
    hideBtn.textContent = minimized ? '+' : '−';
  }
  hideBtn.onclick = () => setMinimized(!minimized);

  // Dragging
  let dragging = false;
  let offX = 0;
  let offY = 0;
  header.addEventListener('pointerdown', (e) => {
    if (e.target === hideBtn) return;
    dragging = true;
    header.style.cursor = 'grabbing';
    const rect = root.getBoundingClientRect();
    offX = e.clientX - rect.left;
    offY = e.clientY - rect.top;
  });
  const onMove = (e) => {
    if (!dragging) return;
    root.style.left = Math.max(4, Math.min(window.innerWidth - 100, e.clientX - offX)) + 'px';
    root.style.top = Math.max(4, Math.min(window.innerHeight - 50, e.clientY - offY)) + 'px';
  };
  const onUp = () => {
    dragging = false;
    header.style.cursor = 'grab';
  };
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);

  // Press Z to toggle menu visibility
  const onKeyDown = (e) => {
    const tag = (e.target && e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea') return;
    if (e.key === 'z' || e.key === 'Z') {
      root.style.display = root.style.display === 'none' ? 'block' : 'none';
    }
  };
  window.addEventListener('keydown', onKeyDown);

  syncUi(readScale());

  window.__SHIZE_CLEANUP__ = () => {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('keydown', onKeyDown);
    root.remove();
  };

  console.log('[SHize] Loaded! Everyone in your lobby sees your monke size.');
  if (typeof game !== 'undefined' && typeof game.enterGame === 'function') {
    game.enterGame();
  }
})();
