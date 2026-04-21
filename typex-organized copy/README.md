# TypeX — File Structure Guide

```
typex/
│
├── index.html          ← Main page (HTML structure only — no CSS or JS inside)
├── privacy.html        ← Privacy policy page (required for AdSense)
├── README.md           ← This file
│
├── css/                ← ALL STYLES — one file per feature
│   ├── reset.css       ← Base reset & body styles
│   ├── variables.css   ← Colour tokens & CSS variables (EDIT THIS FOR COLOURS)
│   ├── layout.css      ← Page structure, panels, footer
│   ├── modal.css       ← Login & signup popup
│   ├── topbar.css      ← Top bar, brand, pills, theme dots, user menu
│   ├── game.css        ← Typing area, word display, caret, input, stats
│   ├── results.css     ← Results panel, chart, leaderboard, heatmap
│   ├── profile.css     ← User profile panel & history list
│   ├── ads.css         ← Ad columns & slot sizes
│   └── responsive.css  ← Mobile & tablet media queries
│
└── js/                 ← ALL JAVASCRIPT — one file per feature
    ├── themes.js       ← 10 colour themes (EDIT THIS TO ADD THEMES)
    ├── words.js        ← Word banks for all modes (EDIT THIS TO ADD WORDS)
    ├── auth.js         ← Login, signup, user profiles, localStorage
    ├── game.js         ← Typing engine, WPM calculation, chart, heatmap
    └── ui.js           ← Button listeners, page init (LOADED LAST)
```

---

## Quick Edit Guide

### I want to change the colours
→ Open `css/variables.css` and edit `--acc1`, `--acc2`, `--bg1` etc.

### I want to add a new theme
→ Open `js/themes.js` and copy one of the existing theme objects, change the values.

### I want to add more words
→ Open `js/words.js` and add words to `WORDS_LOWER` and `WORDS_CAPS`.

### I want to change the font size of words
→ Open `css/game.css` and change `font-size` in `#word-box`.

### I want to change ad column width
→ Open `css/ads.css` and change `width: 155px` in `.ad-side`.

### I want mobile ads to show
→ Open `css/responsive.css` and remove `display: none` from `.ad-side`.

### I want to add Google AdSense
→ Open `index.html` and find the comments that say "REPLACE THIS DIV WITH YOUR ADSENSE TAG"

### I want to add Google Analytics
→ Open `index.html` — find STEP 2 comment at the top — paste your Analytics script.

### I want accounts to work across all devices
→ See the Firebase section in DEPLOY_GUIDE.md

---

## How to Deploy

1. **Test locally** — open `index.html` in your browser
2. **Deploy** — drag the entire `typex/` folder to vercel.com
3. **Done** — your site is live in ~30 seconds!

See `DEPLOY_GUIDE.md` for full instructions including AdSense, Analytics, and custom domains.

# STEP 1 — Test Locally (30 seconds)

1. Double-click `index.html` to open in your browser
2. The full website should load — test all features
3. Sign up with a test account to confirm it works

---

## STEP 2 — Get a Free Domain Name

**Recommended free options:**
- **Freenom** → freenom.com (get .tk / .ml / .ga for free)
- **dot.tk** → dot.tk

**Paid but cheap (recommended for serious use):**
- **Namecheap** → namecheap.com (~$10/year for .com)
- **GoDaddy** → godaddy.com

**Suggested domain names:**
- typex.app
- typexfast.com
- freetypingpractice.com
- typex.io

---

## STEP 3 — Deploy on Vercel (FREE — Recommended)

Vercel is the easiest and fastest way to host TypeX for free.

### Option A — Drag & Drop (No coding needed)

1. Go to **https://vercel.com** and sign up (free)
2. Click **"Add New" → "Project"**
3. Click **"Deploy without connecting to Git"**
4. **Drag and drop** your `typex` folder onto the page
5. Click **Deploy**
6. Your site is live at `https://typex-xxxx.vercel.app` in ~30 seconds!

### Option B — GitHub (Best for updates)

1. Go to **https://github.com** and create a free account
2. Click **"New Repository"** → name it `typex` → Public → Create
3. Upload your files:
   - Click **"uploading an existing file"**
   - Drag `index.html` and `privacy.html`
   - Click **"Commit changes"**
4. Go to **https://vercel.com** → Sign up with GitHub
5. Click **"Import"** → Select your `typex` repository
6. Click **Deploy** — done!

**Bonus:** Every time you update files on GitHub, Vercel auto-redeploys!

---

## STEP 4 — Connect Your Custom Domain

1. In Vercel dashboard → Your project → **Settings → Domains**
2. Type your domain (e.g. `typex.app`) → **Add**
3. Copy the DNS records Vercel shows you
4. Go to your domain registrar → DNS settings → Add those records
5. Wait 5–30 minutes for DNS to propagate
6. Your site is now live at your custom domain! 🎉
