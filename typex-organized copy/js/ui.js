/* ═══════════════════════════════════════════════════════
   js/ui.js — UI interactions & page initialization
   ─────────────────────────────────────────────────────
   This file wires up all the buttons and starts the page.
   It is loaded LAST so all other JS files are ready.

   THINGS YOU CAN EDIT HERE:
   - Change the share/copy result text format
   - Add new keyboard shortcuts
   - Change what happens when mode/time buttons are clicked
═══════════════════════════════════════════════════════ */

// ════════════════════════════════════════════
//  MODE BUTTONS (words / numbers / punct / code / custom)
// ════════════════════════════════════════════
document.getElementById('mode-grp').querySelectorAll('.pill').forEach(btn => {
  btn.addEventListener('click', () => {

    // Update active state
    document.getElementById('mode-grp').querySelectorAll('.pill')
      .forEach(x => x.classList.remove('active'));
    btn.classList.add('active');

    currentMode = btn.dataset.mode;

    const customInput  = document.getElementById('custom-input');
    const customBtnRow = document.getElementById('custom-btn-row');

    if (currentMode === 'custom') {
      // Show custom text area
      customInput.style.display  = 'block';
      customBtnRow.style.display = 'block';
      wordBox.style.display      = 'none';
      document.querySelector('.input-row').style.display = 'none';
    } else {
      // Hide custom text area
      customInput.style.display  = 'none';
      customBtnRow.style.display = 'none';
      wordBox.style.display      = '';
      document.querySelector('.input-row').style.display = '';
      resetGame();
    }
  });
});

// ── Start custom text mode ──────────────────────────────
document.getElementById('start-custom-btn').addEventListener('click', () => {
  const txt = document.getElementById('custom-input').value.trim();
  if (!txt) return;

  customWords = txt.split(/\s+/).filter(w => w.length > 0);

  document.getElementById('custom-input').style.display  = 'none';
  document.getElementById('custom-btn-row').style.display = 'none';
  wordBox.style.display      = '';
  document.querySelector('.input-row').style.display = '';

  resetGame();
});

// ════════════════════════════════════════════
//  TIME BUTTONS (15s / 30s / 60s / 120s)
// ════════════════════════════════════════════
document.getElementById('time-grp').querySelectorAll('.pill').forEach(btn => {
  btn.addEventListener('click', () => {

    document.getElementById('time-grp').querySelectorAll('.pill')
      .forEach(x => x.classList.remove('active'));
    btn.classList.add('active');

    selTime  = parseInt(btn.dataset.time);
    timeLeft = selTime;
    resetGame();
  });
});

// ════════════════════════════════════════════
//  RESTART / TRY AGAIN BUTTONS
// ════════════════════════════════════════════
document.getElementById('restart-btn').addEventListener('click', resetGame);
document.getElementById('again-btn').addEventListener('click', resetGame);

// ════════════════════════════════════════════
//  COPY RESULT BUTTON
// ════════════════════════════════════════════
document.getElementById('share-result-btn').addEventListener('click', () => {
  const wpm  = document.getElementById('r-wpm').textContent;
  const acc  = document.getElementById('r-acc').textContent;
  const mode = currentMode;

  // ← Edit this text to change the copied result format
  const shareText =
    `TypeX Result 🏆\n` +
    `${wpm} WPM · ${acc} Accuracy · ${selTime}s · ${mode}\n` +
    `Play free at typex.vercel.app`;

  if (navigator.clipboard) {
    navigator.clipboard.writeText(shareText).then(() => {
      const btn = document.getElementById('share-result-btn');
      btn.textContent = '✅ Copied!';
      setTimeout(() => { btn.textContent = '📋 copy result'; }, 2000);
    });
  }
});

// ════════════════════════════════════════════
//  AUTH MODAL EVENTS
// ════════════════════════════════════════════

// Open modal button (before login)
document.getElementById('show-auth-btn').addEventListener('click', openModal);

// Close with ✕ button
document.getElementById('close-auth').addEventListener('click', closeModal);

// Close by clicking outside the modal
document.getElementById('auth-modal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('auth-modal')) closeModal();
});

// Login / Signup tab switcher
document.querySelectorAll('.mtab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.mtab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    document.getElementById('login-form').style.display =
      tab.dataset.tab === 'login' ? 'block' : 'none';
    document.getElementById('signup-form').style.display =
      tab.dataset.tab === 'signup' ? 'block' : 'none';

    // Clear messages when switching tabs
    document.getElementById('login-msg').textContent  = '';
    document.getElementById('signup-msg').textContent = '';
  });
});

// Submit on Enter key in login form
document.getElementById('do-login').addEventListener('click', doLogin);
document.getElementById('l-pass').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') doLogin();
});

// Submit on Enter key in signup form
document.getElementById('do-signup').addEventListener('click', doSignup);
document.getElementById('s-pass2').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') doSignup();
});

// Guest button
document.getElementById('guest-btn').addEventListener('click', closeModal);

// ════════════════════════════════════════════
//  PROFILE PANEL EVENTS
// ════════════════════════════════════════════
document.getElementById('hide-profile-btn').addEventListener('click', () => {
  document.getElementById('profile-panel').style.display = 'none';
});

// ════════════════════════════════════════════
//  CLOSE DROPDOWN ON OUTSIDE CLICK
// ════════════════════════════════════════════
document.addEventListener('click', () => {
  const menu = document.getElementById('user-menu');
  if (menu) menu.classList.add('hidden');
});

// ════════════════════════════════════════════
//  KEYBOARD SHORTCUTS
// ════════════════════════════════════════════
document.addEventListener('keydown', (e) => {
  // Tab key → restart (when not typing in an input)
  if (e.key === 'Tab' && document.activeElement !== typeInput) {
    e.preventDefault();
    resetGame();
  }

  // Escape → close modal
  if (e.key === 'Escape') {
    closeModal();
    const menu = document.getElementById('user-menu');
    if (menu) menu.classList.add('hidden');
  }
});

// ════════════════════════════════════════════
//  PAGE INITIALISATION (runs on load)
// ════════════════════════════════════════════
(function init() {
  // Build theme swatches
  buildThemeBar();

  // Apply saved or default theme
  applyTheme(CT);

  // Generate first set of words
  words = genWords(currentMode, customWords);
  renderWords();

  // Focus the input
  typeInput.focus();

  console.log('TypeX loaded ✓');
})();
