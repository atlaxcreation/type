/* ═══════════════════════════════════════════════════════
   js/game.js — Core typing game engine
   ─────────────────────────────────────────────────────
   This file controls everything that happens during a test.

   KEY VARIABLES TO KNOW:
   - selTime      → selected test duration in seconds
   - currentMode  → 'words' | 'numbers' | 'punct' | 'code' | 'custom'
   - cWords       → correctly typed words (for WPM)
   - tWords       → total words attempted (for raw WPM)
   - correctChars → correct characters (for accuracy)
   - totalKeys    → total keystrokes (for accuracy)

   FUNCTIONS YOU CAN EDIT:
   - startTimer() → change how WPM is calculated live
   - endGame()    → change what happens when test ends
   - renderWords() → change how words are displayed
   - placeCaret() → change caret behaviour
═══════════════════════════════════════════════════════ */

// ── Game state variables ────────────────────────────────
let selTime     = 15;     // selected time in seconds
let timeLeft    = 15;     // time remaining
let gameTimer   = null;   // setInterval reference
let started     = false;  // has test started?

let words       = [];     // array of words for this test
let curW        = 0;      // current word index
let curL        = 0;      // current letter index within word

let cWords      = 0;      // correctly completed words
let tWords      = 0;      // total words attempted
let correctChars = 0;     // correct characters typed
let totalKeys   = 0;      // total keystrokes

let wpmLog      = [];     // [{t: seconds, wpm: number}] for the chart
let keyErrors   = [];     // array of error key characters for heatmap
let sessionLB   = [];     // session leaderboard entries
let currentMode = 'words';
let customWords = [];

// ── DOM element references ──────────────────────────────
const wordBox = document.getElementById('word-box');
const typeInput = document.getElementById('ti');
const progBar = document.getElementById('prog-bar');

// ── Keyboard rows (for heatmap) ─────────────────────────
const KEYBOARD_ROWS = [
  ['q','w','e','r','t','y','u','i','o','p'],
  ['a','s','d','f','g','h','j','k','l'],
  ['z','x','c','v','b','n','m']
];
const ALL_KEYS = KEYBOARD_ROWS.flat();

// ── Render words into the word box ──────────────────────
function renderWords() {
  wordBox.innerHTML = '';

  words.forEach((word, wi) => {
    const wordSpan = document.createElement('span');
    wordSpan.id = 'w' + wi;
    wordSpan.style.cssText = 'display:inline-block; margin-right:8px; position:relative';

    word.split('').forEach((ch, li) => {
      const letterSpan = document.createElement('span');
      letterSpan.className = 'letter';
      letterSpan.id        = `w${wi}l${li}`;
      letterSpan.textContent = ch;
      wordSpan.appendChild(letterSpan);
    });

    wordBox.appendChild(wordSpan);
  });

  placeCaret();
}

// ── Position the blinking caret ─────────────────────────
function placeCaret() {
  // Remove existing carets
  document.querySelectorAll('.caret').forEach(c => c.remove());

  // Create new caret
  const caret = document.createElement('span');
  caret.className   = 'caret';
  caret.style.background  = `linear-gradient(180deg, ${CT.g1}, ${CT.g2})`;
  caret.style.boxShadow   = `0 0 8px ${CT.g1}80`;

  const targetLetter = document.getElementById(`w${curW}l${curL}`);
  const currentWordEl = document.getElementById('w' + curW);

  if (targetLetter) {
    targetLetter.parentNode.insertBefore(caret, targetLetter);
  } else if (currentWordEl) {
    currentWordEl.appendChild(caret);
  }

  // Auto-scroll word box if current word is out of view
  if (currentWordEl) {
    const topOffset = currentWordEl.getBoundingClientRect().top
                    - wordBox.getBoundingClientRect().top;
    if (topOffset > 60) {
      wordBox.scrollTop += topOffset - 20;
    }
  }
}

// ── Start the countdown timer ───────────────────────────
function startTimer() {
  started = true;

  gameTimer = setInterval(() => {
    timeLeft--;

    // Update timer display
    document.getElementById('timer-v').textContent = timeLeft;

    // Update progress bar
    progBar.style.width = ((selTime - timeLeft) / selTime * 100) + '%';

    // Calculate live WPM and accuracy
    const elapsedMinutes = (selTime - timeLeft) / 60;
    if (elapsedMinutes > 0) {
      const liveWpm = Math.round(cWords / elapsedMinutes);
      const liveRaw = Math.round(tWords / elapsedMinutes);
      const liveAcc = totalKeys > 0 ? Math.round(correctChars / totalKeys * 100) : 100;

      document.getElementById('wpm-v').textContent = liveWpm;
      document.getElementById('raw-v').textContent = liveRaw;
      document.getElementById('acc-v').textContent = liveAcc + '%';

      // Log for chart
      wpmLog.push({ t: selTime - timeLeft, wpm: liveWpm });
    }

    if (timeLeft <= 0) {
      clearInterval(gameTimer);
      endGame();
    }
  }, 1000);
}

// ── End of test: calculate final results ────────────────
function endGame() {
  typeInput.disabled = true;

  const elapsedMinutes = selTime / 60;
  const wpm  = Math.round(cWords / elapsedMinutes);
  const raw  = Math.round(tWords / elapsedMinutes);
  const acc  = totalKeys > 0 ? Math.round(correctChars / totalKeys * 100) : 100;
  const ts   = Date.now();

  const entry = {
    wpm, raw, acc,
    time: selTime,
    mode: currentMode,
    date: new Date().toLocaleString('en-GB', {
      day: '2-digit', month: 'short',
      hour: '2-digit', minute: '2-digit'
    }),
    ts
  };

  // Update session leaderboard
  sessionLB.push(entry);
  sessionLB.sort((a, b) => b.wpm - a.wpm);
  if (sessionLB.length > 8) sessionLB = sessionLB.slice(0, 8);

  // Check for new personal best
  if (currentUser) {
    const tests    = currentUser.tests || [];
    const prevBest = tests.length ? Math.max(...tests.map(t => t.wpm)) : 0;
    if (wpm > prevBest) {
      document.getElementById('new-badge').style.display = 'inline';
    }
    saveTestToUser(entry);
  } else {
    // Guest: show badge if top score this session
    if (sessionLB.length === 1 || wpm >= sessionLB[0].wpm) {
      document.getElementById('new-badge').style.display = 'inline';
    }
  }

  // Fill result cards
  document.getElementById('r-wpm').textContent  = wpm;
  document.getElementById('r-raw').textContent  = raw;
  document.getElementById('r-acc').textContent  = acc + '%';
  document.getElementById('r-chars').textContent = correctChars;

  // Fill share card
  document.getElementById('sc-wpm').textContent  = wpm;
  document.getElementById('sc-acc').textContent  = acc + '%';
  document.getElementById('sc-time').textContent = selTime + 's';
  document.getElementById('sc-mode').textContent = currentMode;

  // Hide typing area, show results
  wordBox.style.display = 'none';
  document.querySelector('.input-row').style.display = 'none';
  document.getElementById('prog-wrap').style.display = 'none';
  document.getElementById('results').style.display   = 'block';

  // Draw visuals
  drawWpmChart();
  drawLeaderboard();
  drawHeatmap();
}

// ── Draw WPM over time line chart ───────────────────────
function drawWpmChart() {
  const svg = document.getElementById('chart-svg');
  svg.innerHTML = '';
  if (!wpmLog.length) return;

  const W   = Math.max(svg.parentElement.clientWidth - 28, 80);
  const H   = 70;
  const maxW = Math.max(...wpmLog.map(d => d.wpm), 1);
  const pts  = wpmLog.map(d => ({
    x: (d.t / selTime) * W,
    y: H - (d.wpm / maxW) * H
  }));

  const ns = 'http://www.w3.org/2000/svg';

  // Gradient fill
  const defs = document.createElementNS(ns, 'defs');
  const grad = document.createElementNS(ns, 'linearGradient');
  grad.setAttribute('id', 'wpm-grad');
  grad.setAttribute('x1', '0'); grad.setAttribute('y1', '0');
  grad.setAttribute('x2', '0'); grad.setAttribute('y2', '1');
  const s1 = document.createElementNS(ns, 'stop');
  s1.setAttribute('offset', '0%');
  s1.setAttribute('stop-color', CT.g1);
  s1.setAttribute('stop-opacity', '0.35');
  const s2 = document.createElementNS(ns, 'stop');
  s2.setAttribute('offset', '100%');
  s2.setAttribute('stop-color', CT.g1);
  s2.setAttribute('stop-opacity', '0');
  grad.appendChild(s1); grad.appendChild(s2);
  defs.appendChild(grad); svg.appendChild(defs);

  // Area fill
  const area = document.createElementNS(ns, 'path');
  area.setAttribute('d',
    'M' + pts[0].x + ',' + H + ' ' +
    'L' + pts.map(p => `${p.x},${p.y}`).join(' L') +
    ` L${pts[pts.length - 1].x},${H} Z`
  );
  area.setAttribute('fill', 'url(#wpm-grad)');
  svg.appendChild(area);

  // Line
  const line = document.createElementNS(ns, 'path');
  line.setAttribute('d', 'M' + pts.map(p => `${p.x},${p.y}`).join(' L'));
  line.setAttribute('fill', 'none');
  line.setAttribute('stroke', CT.g1);
  line.setAttribute('stroke-width', '1.5');
  svg.appendChild(line);

  // Dots
  pts.forEach(p => {
    const circle = document.createElementNS(ns, 'circle');
    circle.setAttribute('cx', p.x);
    circle.setAttribute('cy', p.y);
    circle.setAttribute('r', '2.5');
    circle.setAttribute('fill', CT.g1);
    svg.appendChild(circle);
  });
}

// ── Draw session leaderboard ────────────────────────────
function drawLeaderboard() {
  const lb = document.getElementById('lb-list');
  lb.innerHTML = '';

  if (!sessionLB.length) {
    lb.innerHTML = '<div class="empty-msg">No scores yet</div>';
    return;
  }

  sessionLB.forEach((entry, i) => {
    const row   = document.createElement('div');
    row.className = 'lb-row';
    const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '';
    const wc    = i === 0 ? CT.g1 : 'rgba(148,163,184,0.7)';

    row.innerHTML = `
      <span class="lb-rank">${medal || '#' + (i + 1)}</span>
      <span class="lb-wpm" style="color:${wc}">${entry.wpm} wpm</span>
      <span class="lb-meta">${entry.acc}% · ${entry.time}s · ${entry.mode}</span>`;

    lb.appendChild(row);
  });
}

// ── Draw keyboard heatmap ───────────────────────────────
function drawHeatmap() {
  const kbdEl = document.getElementById('kbd');
  kbdEl.innerHTML = '';

  // Count errors per key
  const errorCounts = {};
  keyErrors.forEach(k => {
    errorCounts[k] = (errorCounts[k] || 0) + 1;
  });
  const maxErrors = Math.max(...Object.values(errorCounts), 1);

  KEYBOARD_ROWS.forEach((row, rowIndex) => {
    const rowDiv = document.createElement('div');
    rowDiv.className = 'kbd-row';
    if (rowIndex === 1) rowDiv.style.paddingLeft = '14px';
    if (rowIndex === 2) rowDiv.style.paddingLeft = '28px';

    row.forEach(key => {
      const keyEl = document.createElement('div');
      keyEl.className = 'key';

      const errCount = errorCounts[key] || 0;
      const ratio    = errCount / maxErrors;

      if (ratio > 0) {
        // Red tint proportional to error frequency
        keyEl.style.background   = `rgba(248, 113, 113, ${0.1 + ratio * 0.5})`;
        keyEl.style.borderColor  = `rgba(248, 113, 113, ${0.2 + ratio * 0.4})`;
        keyEl.style.color        = `rgba(254, 202, 202, ${0.6 + ratio * 0.4})`;
      }

      keyEl.textContent = key;
      rowDiv.appendChild(keyEl);
    });

    kbdEl.appendChild(rowDiv);
  });
}

// ── Reset game to initial state ─────────────────────────
function resetGame() {
  clearInterval(gameTimer);
  started   = false;
  timeLeft  = selTime;
  curW      = 0;
  curL      = 0;
  cWords    = 0;
  tWords    = 0;
  correctChars = 0;
  totalKeys    = 0;
  wpmLog    = [];
  keyErrors = [];

  // Reset display
  document.getElementById('timer-v').textContent = selTime;
  document.getElementById('timer-v').style.color = CT.g1;
  document.getElementById('wpm-v').textContent = '—';
  document.getElementById('raw-v').textContent = '—';
  document.getElementById('acc-v').textContent = '—';
  progBar.style.width = '0%';

  typeInput.value    = '';
  typeInput.disabled = false;

  document.getElementById('results').style.display   = 'none';
  document.getElementById('new-badge').style.display = 'none';

  wordBox.style.display = '';
  document.querySelector('.input-row').style.display = '';
  document.getElementById('prog-wrap').style.display = '';
  wordBox.scrollTop = 0;

  // Generate and render new words
  words = genWords(currentMode, customWords);
  renderWords();

  typeInput.focus();
}

// ── Handle typing input ──────────────────────────────────
typeInput.addEventListener('input', () => {
  const val = typeInput.value;

  // Start timer on first keystroke
  if (!started && val.length > 0) startTimer();

  // Word submitted (space pressed)
  if (val.endsWith(' ')) {
    const typed    = val.trim();
    const expected = words[curW] || '';

    tWords++;
    totalKeys += typed.length;

    // Count correct characters & track errors
    for (let i = 0; i < Math.min(typed.length, expected.length); i++) {
      if (typed[i] === expected[i]) {
        correctChars++;
      } else if (typed[i] && ALL_KEYS.includes(typed[i].toLowerCase())) {
        keyErrors.push(typed[i].toLowerCase());
      }
    }

    if (typed === expected) {
      cWords++;
      const we = document.getElementById('w' + curW);
      if (we) we.style.opacity = '1';
    } else {
      const we = document.getElementById('w' + curW);
      if (we) we.style.opacity = '0.45';
    }

    curW++;
    curL = 0;
    typeInput.value = '';
    placeCaret();
    return;
  }

  // Highlight letters as user types
  const expected = words[curW] || '';
  const wordEl   = document.getElementById('w' + curW);
  if (!wordEl) return;

  const letters = wordEl.querySelectorAll('.letter');
  letters.forEach(l => { l.className = 'letter'; });

  for (let i = 0; i < val.length && i < letters.length; i++) {
    letters[i].className = 'letter ' + (val[i] === expected[i] ? 'ok' : 'bad');
  }

  curL = val.length;
  placeCaret();
});
