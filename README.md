# MAJOR — Daily Mission Log

A personal training tracker for you and your friends. It runs a **4-day cycle**,
and every day has **5 objectives** to complete:

| Day | Plan | Focus |
|-----|------|-------|
| 1 | **MAJOR A** | Push — chest, shoulders, triceps |
| 2 | **MAJOR B** | Pull — back, biceps, rear delts |
| 3 | **MAJOR C** | Legs — squats, RDLs, lunges, leg curls |
| 4 | **REST (D)** | Rest & Sauna — recovery day |

### Objectives on training days (A / B / C)

| Code | Meaning | Time |
|------|---------|------|
| MA | Martial Arts | 10-15 min |
| SW | Side Weapon Training | 10-15 min |
| WL | Weight Lifting | 45-60 min |
| BF | Body Function / Body Flow Training | 15-20 min |
| MF | Mindfulness & Meditation | 20-25 min |

### Objectives on the rest day (D)

| Code | Meaning |
|------|---------|
| PR | Passive Rest |
| SA | Sauna Session (20-30 min, 80-90°C) |
| HN | Hydration & Nutrition Focus |
| LY | Light Yoga / Mobility |
| MI | Mindfulness and Mental Imagery |

## Files in this project

```
MAJOR-APP/
├── index.html               ← page structure
├── style.css                ← tactical "dossier" look and feel (+ mobile/touch rules)
├── script.js                ← all the logic (plans, streak, saving, Arabic text)
├── service-worker.js        ← offline support
├── manifest.webmanifest     ← makes it installable on a phone
├── icon.svg                 ← app icon (browser tab / header)
├── icon-192.png             ← Android install icon
├── icon-512.png             ← Android install icon (large)
├── icon-maskable-512.png    ← Android adaptive icon
├── apple-touch-icon.png     ← iPhone home-screen icon
└── README.md                ← this file
```

> Upload the individual files to GitHub — do **not** upload the `.zip`.

## How it works

- The app suggests a rotation automatically (A → B → C → REST → A → …), and you
  can tap A / B / C / REST to override it.
- Tap a mission to expand it, tick off each item, and the mission is stamped
  **COMPLETE** when every item is done.
- The **Streak** counter counts consecutive days where all 5 missions were finished.
- Everything is saved in your browser (`localStorage`) — no backend or account.
  Data is per device/browser.
- The **AR / EN** button switches the whole app between Arabic and English.

## Changing the plans later

1. Open `script.js` and edit `DEFAULT_PLANS` near the top.
2. Add an Arabic line for every new English string in `AR_TEXT` (just below it).
3. Change `DATA_VERSION` (e.g. `"2026-12-01-001"`) so existing devices pick up the new plans.
4. Change `CACHE_NAME` in `service-worker.js` (e.g. `major-app-v8`) and the
   `?v=` number in `index.html`'s service-worker line.
5. Commit and push to GitHub.

## Publishing on GitHub Pages

1. Put all the files above in the root of your GitHub repository.
2. Repo **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*,
   Branch = `main`, folder = `/ (root)`.
3. Wait about a minute, then open `https://<your-username>.github.io/<repo-name>/`.
