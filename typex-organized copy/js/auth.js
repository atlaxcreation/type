/* ═══════════════════════════════════════════════════════
   js/auth.js — User authentication & profile management
   ─────────────────────────────────────────────────────
   Currently uses localStorage to store accounts.
   This means accounts are saved on this device/browser only.

   TO UPGRADE TO REAL BACKEND (accounts work everywhere):
   → See DEPLOY_GUIDE.md for Firebase setup instructions
   → Ask Claude: "Help me add Firebase auth to TypeX"

   FUNCTIONS YOU CAN EDIT:
   - doLogin()    → change login validation rules
   - doSignup()   → change signup validation rules
   - renderUserArea() → change what shows in the top bar
   - refreshProfile() → change what shows in profile panel
═══════════════════════════════════════════════════════ */

// ── The currently logged-in user object (null = guest) ──
let currentUser = null;

// ── localStorage helpers ────────────────────────────────
function getUsers() {
  try { return JSON.parse(localStorage.getItem('typex_users') || '{}'); }
  catch (e) { return {}; }
}

function saveUsers(u) {
  try { localStorage.setItem('typex_users', JSON.stringify(u)); }
  catch (e) { console.warn('Could not save users:', e); }
}

function getSession() {
  try { return localStorage.getItem('typex_session') || null; }
  catch (e) { return null; }
}

function setSession(username) {
  try { localStorage.setItem('typex_session', username); }
  catch (e) {}
}

function clearSession() {
  try { localStorage.removeItem('typex_session'); }
  catch (e) {}
}

// Simple hash for password (not cryptographic — use Firebase for real security)
function hashPass(p) {
  let h = 0;
  for (let i = 0; i < p.length; i++) {
    h = ((h << 5) - h) + p.charCodeAt(i);
    h |= 0;
  }
  return String(h);
}

// ── Show error/success messages inside modal ────────────
function showMsg(id, msg, type) {
  const el = document.getElementById(id);
  el.textContent  = msg;
  el.className    = 'auth-msg ' + (type || '');
}

// ── Toggle password visibility ──────────────────────────
function togglePass(inputId, iconBtn) {
  const input = document.getElementById(inputId);
  input.type  = input.type === 'password' ? 'text' : 'password';
  iconBtn.textContent = input.type === 'password' ? '👁' : '🙈';
}

// ── Open/close modal ────────────────────────────────────
function openModal() {
  document.getElementById('auth-modal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('auth-modal').classList.add('hidden');
}

// ── Sign up ─────────────────────────────────────────────
function doSignup() {
  const u  = document.getElementById('s-user').value.trim();
  const e  = document.getElementById('s-email').value.trim();
  const p  = document.getElementById('s-pass').value;
  const p2 = document.getElementById('s-pass2').value;

  // Validation
  if (!u || !e || !p || !p2) {
    showMsg('signup-msg', 'All fields are required.', 'err'); return;
  }
  if (u.length < 3) {
    showMsg('signup-msg', 'Username must be at least 3 characters.', 'err'); return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) {
    showMsg('signup-msg', 'Enter a valid email address.', 'err'); return;
  }
  if (p.length < 6) {
    showMsg('signup-msg', 'Password must be at least 6 characters.', 'err'); return;
  }
  if (p !== p2) {
    showMsg('signup-msg', 'Passwords do not match.', 'err'); return;
  }

  const users = getUsers();
  if (users[u.toLowerCase()]) {
    showMsg('signup-msg', 'Username already taken.', 'err'); return;
  }

  // Create user
  users[u.toLowerCase()] = {
    username: u,
    email: e,
    password: hashPass(p),
    joined: new Date().toLocaleDateString(),
    tests: []
  };
  saveUsers(users);

  showMsg('signup-msg', 'Account created! Logging you in...', 'ok');
  setTimeout(() => {
    setSession(u.toLowerCase());
    loginUser(users[u.toLowerCase()]);
    closeModal();
  }, 800);
}

// ── Login ───────────────────────────────────────────────
function doLogin() {
  const u = document.getElementById('l-user').value.trim();
  const p = document.getElementById('l-pass').value;

  if (!u || !p) {
    showMsg('login-msg', 'Please enter username and password.', 'err'); return;
  }

  const users = getUsers();
  const user  = users[u.toLowerCase()];

  if (!user) {
    showMsg('login-msg', 'Username not found.', 'err'); return;
  }
  if (user.password !== hashPass(p)) {
    showMsg('login-msg', 'Incorrect password.', 'err'); return;
  }

  setSession(u.toLowerCase());
  loginUser(user);
  closeModal();
}

// ── Set current user & update UI ────────────────────────
function loginUser(user) {
  currentUser = user;
  renderUserArea();
  refreshProfile();
}

// ── Logout ──────────────────────────────────────────────
function logoutUser() {
  currentUser = null;
  clearSession();
  document.getElementById('profile-panel').style.display = 'none';
  renderUserArea();
}

// ── Save a completed test to current user's history ─────
function saveTestToUser(entry) {
  if (!currentUser) return;

  const users = getUsers();
  const key   = Object.keys(users).find(k => users[k].username === currentUser.username);
  if (!key) return;

  users[key].tests = users[key].tests || [];
  users[key].tests.push(entry);
  currentUser = users[key];
  saveUsers(users);
  refreshProfile();
}

// ── Render the user area (top-right of topbar) ──────────
function renderUserArea() {
  const area = document.getElementById('user-area');

  if (!currentUser) {
    // Show login button
    area.innerHTML = `<button class="login-btn" id="show-auth-btn">Login / Sign Up</button>`;
    document.getElementById('show-auth-btn').addEventListener('click', openModal);
    return;
  }

  // Show username pill with dropdown
  const initials = currentUser.username.slice(0, 2).toUpperCase();
  area.innerHTML = `
    <div class="user-pill-wrap">
      <div class="user-pill" id="user-pill-btn">
        <div class="user-avatar" style="background:linear-gradient(135deg,${CT.g1},${CT.g2})">${initials}</div>
        <span class="user-name">${currentUser.username}</span>
        <span style="font-size:9px;color:var(--txt3);margin-left:2px">▾</span>
      </div>
      <div class="user-menu hidden" id="user-menu">
        <div class="um-item" id="um-profile">👤 My Profile</div>
        <div class="um-item" id="um-history">📊 Test History</div>
        <div class="um-item danger" id="um-logout">⬡ Logout</div>
      </div>
    </div>`;

  document.getElementById('user-pill-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    document.getElementById('user-menu').classList.toggle('hidden');
  });

  document.getElementById('um-profile').addEventListener('click', () => {
    document.getElementById('user-menu').classList.add('hidden');
    showProfile();
  });

  document.getElementById('um-history').addEventListener('click', () => {
    document.getElementById('user-menu').classList.add('hidden');
    showProfile();
  });

  document.getElementById('um-logout').addEventListener('click', () => {
    document.getElementById('user-menu').classList.add('hidden');
    logoutUser();
  });
}

// ── Show the profile panel ──────────────────────────────
function showProfile() {
  refreshProfile();
  document.getElementById('profile-panel').style.display = 'block';
  document.getElementById('profile-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ── Refresh profile panel content ──────────────────────
function refreshProfile() {
  if (!currentUser) return;

  const tests    = currentUser.tests || [];
  const bestWpm  = tests.length ? Math.max(...tests.map(t => t.wpm)) : 0;
  const avgWpm   = tests.length ? Math.round(tests.reduce((a, b) => a + b.wpm, 0) / tests.length) : 0;
  const avgAcc   = tests.length ? Math.round(tests.reduce((a, b) => a + b.acc, 0) / tests.length) : 0;

  document.getElementById('prof-avatar').textContent = currentUser.username.slice(0, 2).toUpperCase();
  document.getElementById('prof-avatar').style.background = `linear-gradient(135deg, ${CT.g1}, ${CT.g2})`;
  document.getElementById('prof-username').textContent = currentUser.username;
  document.getElementById('prof-joined').textContent   = 'Joined ' + currentUser.joined;
  document.getElementById('ps-tests').textContent      = tests.length;
  document.getElementById('ps-best').textContent       = bestWpm;
  document.getElementById('ps-avg').textContent        = avgWpm;
  document.getElementById('ps-acc').textContent        = avgAcc + '%';
  document.getElementById('hist-count').textContent    = `(${tests.length} tests)`;

  const hl = document.getElementById('history-list');

  if (!tests.length) {
    hl.innerHTML = '<div class="empty-msg">No tests yet — complete a test to start tracking!</div>';
    return;
  }

  hl.innerHTML = '';

  // Show most recent 30 tests, newest first
  [...tests].reverse().slice(0, 30).forEach(t => {
    const row  = document.createElement('div');
    row.className = 'history-row';
    const medal = (t.wpm === bestWpm) ? '🏆 ' : '';

    row.innerHTML = `
      <span style="font-weight:500;color:${CT.g1}">${medal}${t.wpm} wpm</span>
      <span style="color:var(--txt3)">${t.raw} raw · ${t.acc}% · ${t.mode} · ${t.time}s</span>
      <span style="color:var(--txt3);font-size:10px">${t.date}</span>`;

    hl.appendChild(row);
  });
}

// ── Restore session on page load ────────────────────────
(function restoreSession() {
  try {
    const sid   = getSession();
    if (!sid) return;
    const users = getUsers();
    if (users[sid]) loginUser(users[sid]);
  } catch (e) {}
})();
