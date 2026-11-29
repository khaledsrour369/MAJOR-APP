# MAJOR — Tactical Daily Mission Log

A personal training tracker. It runs a **4-day protocol** (A → B → C → D, then repeats),
with 5 objectives per day, a tactical calendar with day-by-day logs, body-fat calculator,
analytics & streaks, a rest timer, a dark synth background track (play button under the logo), and an English / Arabic switch.
Everything is saved in your browser (`localStorage`); use the JSON export/import buttons to back up or move data.

## The 4-day protocol

| Day | Plan | Focus | Weight lifting |
|-----|------|-------|----------------|
| 1 | **A — Push** | Chest / Shoulders / Triceps | Bench Press 4x8 (Heavy) · Overhead Press 4x10 · Incline Dumbbell Press 3x12 · Tricep Pushdowns 3x15 |
| 2 | **B — Pull** | Back / Biceps / Rear Delts | Barbell Rows 4x8 · Pull-ups 4x Failure (Weighted/Unweighted) · Dumbbell Rows 3x10 · Bicep Curls 3x12 |
| 3 | **C — Legs** | Squats / RDLs / Lunges / Leg Curls | Barbell Squats 4x8 · Romanian Deadlifts 4x Failure (Heavy/Controlled) · Lunges with Dumbbells 3x10 (per leg) · Leg Curls (or glute bridges) 3x12 |
| 4 | **D — Rest & Sauna** | Recovery | No lifting |

**Days A / B / C** — 1) Martial Arts (10-15 min) · 2) Side Weapon Training (10-15 min) · 3) Weight Lifting (45-60 min) ·
4) Body Function Training (15-20 min) · 5) Mindfulness & Meditation (20-25 min).

**Day D** — 1) Passive Rest · 2) Sauna Session (20-30 min, 80-90°C) · 3) Hydration & Nutrition Focus ·
4) Light Yoga/Mobility · 5) Mindfulness and Mental Imagery.

The full per-day details (every drill, set and rep) are in `BASE_PLANS` inside `index.html`.

## Files

```
MAJOR-APP/
├── index.html               ← the whole app (interface, plans, calendar, calculators)
├── service-worker.js        ← offline support
├── manifest.webmanifest     ← makes it installable on a phone
├── icon.svg / icon-192.png / icon-512.png / icon-maskable-512.png / apple-touch-icon.png
└── README.md
```

`script.js` and `style.css` are from an earlier version and are **not used** by this one; you can leave or delete them.

## Music

The play button under the logo starts a dark synth loop (D minor, no drums) that is generated live in the browser,
credited "made by Mr Human Supreme". To use a real recording instead, add an audio file named `dark-synth.mp3`
next to `index.html` — the app detects it automatically and plays it (looped) instead of the built-in synth.

## Changing the plans later

1. Open `index.html` and edit `BASE_PLANS` (exercises, objectives and details per plan).
2. Plan names and descriptions are in the `i18n` block near the top (English and Arabic).
3. In `service-worker.js` change `CACHE_NAME` (e.g. `major-app-v10`) and the `?v=` number at the bottom of `index.html`.
4. Commit and push to GitHub.

## Publishing on GitHub Pages

Repo **Settings → Pages → Deploy from a branch → `main` → `/ (root)`**, then open
`https://<your-username>.github.io/<repo-name>/`.
