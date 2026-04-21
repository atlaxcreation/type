/* ═══════════════════════════════════════════════════════
   js/themes.js — Colour themes
   ─────────────────────────────────────────────────────
   HOW TO ADD A NEW THEME:
   Copy one of the objects below, change the id/name
   and update the colour values, then add it to the array.

   Each theme needs:
   - id:     unique short name (no spaces)
   - name:   display name shown on hover
   - g1:     primary accent colour
   - g2:     secondary accent colour
   - bg1:    darkest background colour
   - bg2:    mid background colour
   - bg3:    lightest background colour
   - glow1:  top-left glow orb colour (use rgba)
   - glow2:  bottom-right glow orb colour (use rgba)
   - swatch: gradient shown in the theme dot
═══════════════════════════════════════════════════════ */

const THEMES = [
  {
    id: 'ocean',
    name: 'Ocean Blue',
    g1: '#60a5fa',
    g2: '#818cf8',
    bg1: '#020818',
    bg2: '#050e2a',
    bg3: '#0a1a3e',
    glow1: 'rgba(59, 130, 246, 0.22)',
    glow2: 'rgba(99, 102, 241, 0.15)',
    swatch: 'linear-gradient(135deg, #3b82f6, #818cf8)'
  },
  {
    id: 'aurora',
    name: 'Aurora',
    g1: '#34d399',
    g2: '#60a5fa',
    bg1: '#011810',
    bg2: '#022a1a',
    bg3: '#031f28',
    glow1: 'rgba(52, 211, 153, 0.2)',
    glow2: 'rgba(96, 165, 250, 0.15)',
    swatch: 'linear-gradient(135deg, #34d399, #60a5fa)'
  },
  {
    id: 'nebula',
    name: 'Nebula',
    g1: '#c084fc',
    g2: '#f472b6',
    bg1: '#0d0618',
    bg2: '#1a0b2e',
    bg3: '#250d3a',
    glow1: 'rgba(192, 132, 252, 0.2)',
    glow2: 'rgba(244, 114, 182, 0.15)',
    swatch: 'linear-gradient(135deg, #a855f7, #f472b6)'
  },
  {
    id: 'midnight',
    name: 'Midnight',
    g1: '#94a3b8',
    g2: '#cbd5e1',
    bg1: '#020408',
    bg2: '#080c14',
    bg3: '#0e1520',
    glow1: 'rgba(100, 116, 139, 0.18)',
    glow2: 'rgba(148, 163, 184, 0.12)',
    swatch: 'linear-gradient(135deg, #334155, #94a3b8)'
  },
  {
    id: 'ember',
    name: 'Ember',
    g1: '#fb923c',
    g2: '#f43f5e',
    bg1: '#120604',
    bg2: '#1e0a06',
    bg3: '#2a0f0a',
    glow1: 'rgba(251, 146, 60, 0.2)',
    glow2: 'rgba(244, 63, 94, 0.15)',
    swatch: 'linear-gradient(135deg, #f97316, #f43f5e)'
  },
  {
    id: 'arctic',
    name: 'Arctic',
    g1: '#7dd3fc',
    g2: '#bae6fd',
    bg1: '#010d18',
    bg2: '#031525',
    bg3: '#062035',
    glow1: 'rgba(125, 211, 252, 0.18)',
    glow2: 'rgba(186, 230, 253, 0.12)',
    swatch: 'linear-gradient(135deg, #0ea5e9, #7dd3fc)'
  },
  {
    id: 'toxic',
    name: 'Toxic',
    g1: '#a3e635',
    g2: '#4ade80',
    bg1: '#030d02',
    bg2: '#071508',
    bg3: '#0a1f0e',
    glow1: 'rgba(163, 230, 53, 0.18)',
    glow2: 'rgba(74, 222, 128, 0.14)',
    swatch: 'linear-gradient(135deg, #84cc16, #22c55e)'
  },
  {
    id: 'gold',
    name: 'Gold Rush',
    g1: '#fbbf24',
    g2: '#f59e0b',
    bg1: '#0d0900',
    bg2: '#1a1000',
    bg3: '#251800',
    glow1: 'rgba(251, 191, 36, 0.2)',
    glow2: 'rgba(245, 158, 11, 0.14)',
    swatch: 'linear-gradient(135deg, #f59e0b, #fbbf24)'
  },
  {
    id: 'cherry',
    name: 'Cherry',
    g1: '#fb7185',
    g2: '#f9a8d4',
    bg1: '#120408',
    bg2: '#1e0610',
    bg3: '#2a0a18',
    glow1: 'rgba(251, 113, 133, 0.2)',
    glow2: 'rgba(249, 168, 212, 0.14)',
    swatch: 'linear-gradient(135deg, #e11d48, #f9a8d4)'
  },
  {
    id: 'cyber',
    name: 'Cyber',
    g1: '#2dd4bf',
    g2: '#818cf8',
    bg1: '#010812',
    bg2: '#020d1e',
    bg3: '#04152b',
    glow1: 'rgba(45, 212, 191, 0.2)',
    glow2: 'rgba(129, 140, 248, 0.15)',
    swatch: 'linear-gradient(135deg, #14b8a6, #6366f1)'
  }
];

// Currently active theme
let CT = THEMES[0];

/**
 * applyTheme(t)
 * Applies a theme by updating CSS variables on the page element.
 * Also saves the chosen theme to localStorage so it persists.
 */
function applyTheme(t) {
  CT = t;
  const s = document.getElementById('page').style;

  s.setProperty('--acc1',  t.g1);
  s.setProperty('--acc2',  t.g2);
  s.setProperty('--acc3',  t.g1 + '28');
  s.setProperty('--glow1', t.glow1);
  s.setProperty('--glow2', t.glow2);
  s.setProperty('--bg1',   t.bg1);
  s.setProperty('--bg2',   t.bg2);
  s.setProperty('--bg3',   t.bg3);

  document.getElementById('page').style.background =
    `linear-gradient(135deg, ${t.bg1} 0%, ${t.bg2} 45%, ${t.bg3} 100%)`;

  document.getElementById('prog-bar').style.background =
    `linear-gradient(90deg, ${t.g1}, ${t.g2})`;

  document.getElementById('timer-v').style.color = t.g1;

  // Update all carets with new theme colour
  document.querySelectorAll('.caret').forEach(c => {
    c.style.background = `linear-gradient(180deg, ${t.g1}, ${t.g2})`;
    c.style.boxShadow  = `0 0 8px ${t.g1}80`;
  });

  // Update active swatch dot
  document.querySelectorAll('.tsw').forEach(x => x.classList.remove('active'));
  const el = document.getElementById('sw-' + t.id);
  if (el) el.classList.add('active');

  // Save to localStorage
  try { localStorage.setItem('typex_theme', t.id); } catch (e) {}
}

/**
 * buildThemeBar()
 * Creates the row of colour swatch dots in the UI.
 * Called once on page load.
 */
function buildThemeBar() {
  const bar = document.getElementById('theme-bar');
  bar.innerHTML = '';

  THEMES.forEach(t => {
    const sw = document.createElement('span');
    sw.className  = 'tsw' + (t.id === CT.id ? ' active' : '');
    sw.id         = 'sw-' + t.id;
    sw.title      = t.name;
    sw.style.background = t.swatch;
    sw.innerHTML  = `<span class="tip">${t.name}</span>`;
    sw.addEventListener('click', () => applyTheme(t));
    bar.appendChild(sw);
  });
}

// Restore saved theme from localStorage on page load
(function restoreSavedTheme() {
  try {
    const savedId = localStorage.getItem('typex_theme');
    if (savedId) {
      const found = THEMES.find(x => x.id === savedId);
      if (found) CT = found;
    }
  } catch (e) {}
})();
