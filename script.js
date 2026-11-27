/* MAJOR — Daily Mission Log.  4-day cycle: A (Push) → B (Pull) → C (Legs) → D (Rest & Sauna).
   Language preference is saved per device. */

/* ===== Plan data (from the training chart) ===== */
const mission = (code, title, note, items) => ({ code, title, note, items: [...items] });

const PLAN_ORDER = ["A", "B", "C", "D"];

const DEFAULT_PLANS = {
  /* DAY 1 — MAJOR A — PUSH */
  A: [
    mission("MA", "Martial Arts", "#ATTACK DRILLS, SHADOWBOXING, COMBO STRINGS · 10-15 MIN", [
      "Shadowboxing drills (Attacks)",
      "Specific attack combination practice"
    ]),
    mission("SW", "Side Weapon Training", "#STICK WORK, STRIKING ANGLES, FLOW · 10-15 MIN", [
      "Stick striking patterns (Flow Drills)",
      "Striking angles practice"
    ]),
    mission("WL", "Weight Lifting", "#CHEST, SHOULDERS, TRICEPS · 45-60 MIN", [
      "Bench Press: 4x8 (Heavy)",
      "Overhead Press: 4x10",
      "Incline Dumbbell Press: 3x12",
      "Tricep Pushdowns: 3x15"
    ]),
    mission("BF", "Body Function Training", "#DYNAMIC STRETCHING ROUTINE · 15-20 MIN", [
      "Dynamic hip circles",
      "Arm circles",
      "Leg swings",
      "Joint mobility drills (Hips, Shoulders)"
    ]),
    mission("MF", "Mindfulness & Meditation", "#TRANSCENDENTAL MEDITATION FOCUS · 20-25 MIN", [
      "Transcendental Meditation (20 min)"
    ]),
  ],
  /* DAY 2 — MAJOR B — PULL */
  B: [
    mission("MA", "Martial Arts", "#DEFENSE DRILLS, PARRYING, COUNTERING · 10-15 MIN", [
      "Defensive parry & counter practice",
      "Evasion and blocking drills"
    ]),
    mission("SW", "Side Weapon Training", "#KNIFE DEFENSE, DISARMS · 10-15 MIN", [
      "Knife defense scenarios",
      "Specific disarming techniques"
    ]),
    mission("WL", "Weight Lifting", "#BACK, BICEPS, REAR DELTS · 45-60 MIN", [
      "Barbell Rows: 4x8",
      "Pull-ups: 4x Failure (Weighted/Unweighted)",
      "Dumbbell Rows: 3x10",
      "Bicep Curls: 3x12"
    ]),
    mission("BF", "Body Flow Training", "#FULL BODY FLOW YOGA ROUTINE · 15-20 MIN", [
      "A series of continuous yoga poses (e.g., Sun Salutation)",
      "Hip mobility flow",
      "Lower back stretches"
    ]),
    mission("MF", "Mindfulness & Meditation", "#WIM HOF BREATHING TECHNIQUE FOCUS · 20-25 MIN", [
      "Wim Hof Breathing Technique (3 rounds)"
    ]),
  ],
  /* DAY 3 — MAJOR C — LEGS */
  C: [
    mission("MA", "Martial Arts", "#CLINCH CONTROL & TAKEDOWNS · 10-15 MIN", [
      "Clinch entry and control drills",
      "Single-leg and double-leg takedown practice"
    ]),
    mission("SW", "Side Weapon Training", "#FIREARMS MANIPULATION & DISARMS · 10-15 MIN", [
      "Handgun retention and disarms",
      "Magazine change drills (unloaded/training weapon)"
    ]),
    mission("WL", "Weight Lifting", "#LEGS: SQUATS, RDLS, LUNGES, LEG CURLS · 45-60 MIN", [
      "Barbell Squats: 4x8",
      "Romanian Deadlifts (RDLs): 4x Failure (Heavy/Controlled)",
      "Lunges with Dumbbells: 3x10 (per leg)",
      "Leg Curls (if possible or glute bridges): 3x12"
    ]),
    mission("BF", "Body Function Training", "#FULL BODY YOGA & JOINT CARE · 15-20 MIN", [
      "Static stretching routine (Pigeon Pose, Hamstring stretch)",
      "Focused ankle mobility",
      "Knee stability exercises"
    ]),
    mission("MF", "Mindfulness & Meditation", "#WIM HOF BREATHING & COLD EXPOSURE PREP · 20-25 MIN", [
      "Wim Hof Breathing Technique (3 rounds)",
      "Cold Shower (1-2 min post-workout/sauna)"
    ]),
  ],
  /* DAY 4 — REST & SAUNA */
  D: [
    mission("PR", "Passive Rest", "#RECOVERY", ["Active Recovery Walk or Light Movement"]),
    mission("SA", "Sauna Session", "#SAUNA · 20-30 MIN", ["20-30 minutes, 80-90°C (176-194°F)", "Muscle relaxation, improved circulation"]),
    mission("HN", "Hydration & Nutrition Focus", "#FUEL & FLUID", ["Priority on macronutrients, micro-nutrients, and fluid intake"]),
    mission("LY", "Light Yoga/Mobility", "#LIGHT MOVEMENT", ["Very light stretching, foam rolling (if available)"]),
    mission("MI", "Mindfulness and Mental Imagery", "#VISUALIZATION", ["Review week's training mentally, visualization practice"]),
  ],
};

/* ===== Arabic translations (every English plan string must have one) ===== */
const AR_TEXT = {
  /* titles */
  "Martial Arts": "الفنون القتالية",
  "Side Weapon Training": "تدريب السلاح الجانبي",
  "Weight Lifting": "رفع الأثقال",
  "Body Function Training": "تدريب وظائف الجسم",
  "Body Flow Training": "تدريب انسيابية الجسم",
  "Mindfulness & Meditation": "اليقظة والتأمل",
  "Passive Rest": "الراحة السلبية",
  "Sauna Session": "جلسة الساونا",
  "Hydration & Nutrition Focus": "التركيز على الترطيب والتغذية",
  "Light Yoga/Mobility": "يوغا خفيفة / مرونة",
  "Mindfulness and Mental Imagery": "اليقظة والتصور الذهني",

  /* focus tags */
  "#ATTACK DRILLS, SHADOWBOXING, COMBO STRINGS · 10-15 MIN": "#تمارين الهجوم، الملاكمة الظلية، سلاسل الضربات المركبة · ١٠-١٥ دقيقة",
  "#STICK WORK, STRIKING ANGLES, FLOW · 10-15 MIN": "#العمل بالعصا، زوايا الضرب، الانسيابية · ١٠-١٥ دقيقة",
  "#CHEST, SHOULDERS, TRICEPS · 45-60 MIN": "#الصدر، الأكتاف، الترايسبس · ٤٥-٦٠ دقيقة",
  "#DYNAMIC STRETCHING ROUTINE · 15-20 MIN": "#روتين الإطالة الديناميكية · ١٥-٢٠ دقيقة",
  "#TRANSCENDENTAL MEDITATION FOCUS · 20-25 MIN": "#التركيز على التأمل التجاوزي · ٢٠-٢٥ دقيقة",
  "#DEFENSE DRILLS, PARRYING, COUNTERING · 10-15 MIN": "#تمارين الدفاع، الصد، الهجوم المضاد · ١٠-١٥ دقيقة",
  "#KNIFE DEFENSE, DISARMS · 10-15 MIN": "#الدفاع ضد السكين، نزع السلاح · ١٠-١٥ دقيقة",
  "#BACK, BICEPS, REAR DELTS · 45-60 MIN": "#الظهر، البايسبس، الكتف الخلفي · ٤٥-٦٠ دقيقة",
  "#FULL BODY FLOW YOGA ROUTINE · 15-20 MIN": "#روتين يوغا انسيابي لكامل الجسم · ١٥-٢٠ دقيقة",
  "#WIM HOF BREATHING TECHNIQUE FOCUS · 20-25 MIN": "#التركيز على تقنية تنفس ويم هوف · ٢٠-٢٥ دقيقة",
  "#CLINCH CONTROL & TAKEDOWNS · 10-15 MIN": "#التحكم في الالتحام والإسقاطات · ١٠-١٥ دقيقة",
  "#FIREARMS MANIPULATION & DISARMS · 10-15 MIN": "#التعامل مع الأسلحة النارية ونزع السلاح · ١٠-١٥ دقيقة",
  "#LEGS: SQUATS, RDLS, LUNGES, LEG CURLS · 45-60 MIN": "#الأرجل: القرفصاء، الرفعة الرومانية، الاندفاع، ثني الأرجل · ٤٥-٦٠ دقيقة",
  "#FULL BODY YOGA & JOINT CARE · 15-20 MIN": "#يوغا لكامل الجسم والعناية بالمفاصل · ١٥-٢٠ دقيقة",
  "#WIM HOF BREATHING & COLD EXPOSURE PREP · 20-25 MIN": "#تنفس ويم هوف والتحضير للتعرض للبرد · ٢٠-٢٥ دقيقة",
  "#RECOVERY": "#التعافي",
  "#SAUNA · 20-30 MIN": "#الساونا · ٢٠-٣٠ دقيقة",
  "#FUEL & FLUID": "#الوقود والسوائل",
  "#LIGHT MOVEMENT": "#حركة خفيفة",
  "#VISUALIZATION": "#التصور الذهني",

  /* Day 1 — Push */
  "Shadowboxing drills (Attacks)": "تمارين الملاكمة الظلية (الهجمات)",
  "Specific attack combination practice": "ممارسة تركيبات هجومية محددة",
  "Stick striking patterns (Flow Drills)": "أنماط الضرب بالعصا (تمارين انسيابية)",
  "Striking angles practice": "ممارسة زوايا الضرب",
  "Bench Press: 4x8 (Heavy)": "ضغط البنش: ٤×٨ (ثقيل)",
  "Overhead Press: 4x10": "الضغط فوق الرأس: ٤×١٠",
  "Incline Dumbbell Press: 3x12": "ضغط الدمبل المائل: ٣×١٢",
  "Tricep Pushdowns: 3x15": "دفع الترايسبس للأسفل: ٣×١٥",
  "Dynamic hip circles": "دوائر الورك الديناميكية",
  "Arm circles": "دوائر الذراعين",
  "Leg swings": "أرجحة الساقين",
  "Joint mobility drills (Hips, Shoulders)": "تمارين مرونة المفاصل (الوركين، الكتفين)",
  "Transcendental Meditation (20 min)": "التأمل التجاوزي (٢٠ دقيقة)",

  /* Day 2 — Pull */
  "Defensive parry & counter practice": "ممارسة الصد الدفاعي والهجوم المضاد",
  "Evasion and blocking drills": "تمارين المراوغة والصد",
  "Knife defense scenarios": "سيناريوهات الدفاع ضد السكين",
  "Specific disarming techniques": "تقنيات نزع السلاح المحددة",
  "Barbell Rows: 4x8": "التجديف بالبار: ٤×٨",
  "Pull-ups: 4x Failure (Weighted/Unweighted)": "العقلة: ٤× حتى الفشل (بوزن/بدون وزن)",
  "Dumbbell Rows: 3x10": "التجديف بالدمبل: ٣×١٠",
  "Bicep Curls: 3x12": "تمرين البايسبس: ٣×١٢",
  "A series of continuous yoga poses (e.g., Sun Salutation)": "سلسلة متصلة من أوضاع اليوغا (مثل تحية الشمس)",
  "Hip mobility flow": "انسيابية مرونة الورك",
  "Lower back stretches": "إطالات أسفل الظهر",
  "Wim Hof Breathing Technique (3 rounds)": "تقنية تنفس ويم هوف (٣ جولات)",

  /* Day 3 — Legs */
  "Clinch entry and control drills": "تمارين الدخول في الالتحام والتحكم",
  "Single-leg and double-leg takedown practice": "ممارسة الإسقاط بالساق الواحدة وبالساقين",
  "Handgun retention and disarms": "تأمين المسدس ونزع السلاح",
  "Magazine change drills (unloaded/training weapon)": "تمارين تبديل المخزن (سلاح تدريب/غير محمّل)",
  "Barbell Squats: 4x8": "القرفصاء بالبار: ٤×٨",
  "Romanian Deadlifts (RDLs): 4x Failure (Heavy/Controlled)": "الرفعة الميتة الرومانية: ٤× حتى الفشل (ثقيل/متحكَّم)",
  "Lunges with Dumbbells: 3x10 (per leg)": "الاندفاع بالدمبل: ٣×١٠ (لكل رجل)",
  "Leg Curls (if possible or glute bridges): 3x12": "ثني الأرجل (إن أمكن أو جسر الألوية): ٣×١٢",
  "Static stretching routine (Pigeon Pose, Hamstring stretch)": "روتين الإطالة الثابتة (وضع الحمامة، إطالة أوتار الركبة)",
  "Focused ankle mobility": "مرونة الكاحل المركّزة",
  "Knee stability exercises": "تمارين ثبات الركبة",
  "Cold Shower (1-2 min post-workout/sauna)": "دش بارد (١-٢ دقيقة بعد التمرين/الساونا)",

  /* Day 4 — Rest & Sauna */
  "Active Recovery Walk or Light Movement": "مشي تعافٍ نشط أو حركة خفيفة",
  "20-30 minutes, 80-90°C (176-194°F)": "٢٠-٣٠ دقيقة، ٨٠-٩٠ °م (١٧٦-١٩٤ °ف)",
  "Muscle relaxation, improved circulation": "استرخاء العضلات وتحسين الدورة الدموية",
  "Priority on macronutrients, micro-nutrients, and fluid intake": "الأولوية للمغذيات الكبرى والصغرى وتناول السوائل",
  "Very light stretching, foam rolling (if available)": "إطالة خفيفة جدًا، تدليك بأسطوانة الفوم (إن توفرت)",
  "Review week's training mentally, visualization practice": "مراجعة تدريب الأسبوع ذهنيًا وممارسة التصور"
};

const UI = {
  en: {
    subtitle: "Daily Mission Log",
    streak: "Streak",
    date: "Date",
    language: "Language",
    todayOperation: "Today's Operation",
    objectives: "Objectives — Complete All Five",
    footer: "Tap a mission to expand it. Tap any calendar day for deep logs & footsteps.",
    following: "Following today's suggested rotation.",
    switched: "Suggested rotation today: {plan} (you switched manually).",
    add: "+ Add item",
    itemPlaceholder: "Type an exercise or task…",
    notePlaceholder: "Add a short focus tag…",
    markDone: "Mark item done",
    reference: "See reference images",
    remove: "Remove item",
    complete: "COMPLETE",
    restWord: "REST",
    calendarTitle: "Mission Calendar & Footsteps",
    prevMonth: "Prev",
    nextMonth: "Next",
    noLog: "No log recorded yet for this date.",
    stepsCompleted: "Steps completed",
    missionsCompleted: "Missions complete",
    doneLabel: "DONE",
    pendingLabel: "PENDING",
    loadIntoToday: "Load plan into today",
    closeInspector: "Close"
  },
  ar: {
    subtitle: "سجل المهام اليومي",
    streak: "السلسلة",
    date: "التاريخ",
    language: "اللغة",
    todayOperation: "مهمة اليوم",
    objectives: "الأهداف — أكمل المهام الخمس",
    footer: "اضغط على المهمة لفتحها. اضغط على أي يوم في التقويم لعرض السجل الكامل والخطوات.",
    following: "تتبع دورة اليوم المقترحة.",
    switched: "الدورة المقترحة اليوم: {plan} (تم التغيير يدويًا).",
    add: "+ إضافة عنصر",
    itemPlaceholder: "اكتب تمرينًا أو مهمة…",
    notePlaceholder: "أضف وسم تركيز قصير…",
    markDone: "وضع علامة تم",
    reference: "عرض صور مرجعية",
    remove: "حذف العنصر",
    complete: "مكتمل",
    restWord: "راحة",
    calendarTitle: "تقويم المهام وسجل الخطوات",
    prevMonth: "السابق",
    nextMonth: "التالي",
    noLog: "لا يوجد سجل محفوظ لهذا التاريخ بعد.",
    stepsCompleted: "الخطوات المكتملة",
    missionsCompleted: "المهام المكتملة",
    doneLabel: "منجز",
    pendingLabel: "متبقي",
    loadIntoToday: "تحميل الخطة لليوم",
    closeInspector: "إغلاق"
  }
};

const STORAGE_KEY = "major-app-data", LANG_KEY = "major-app-lang";
const DATA_VERSION = "2026-11-27-003"; // bump whenever DEFAULT_PLANS or log schema changes
let lang = localStorage.getItem(LANG_KEY) === "ar" ? "ar" : "en";
const expanded = {};

const nowInit = new Date();
let calYear = nowInit.getFullYear();
let calMonth = nowInit.getMonth();
let selectedDateKey = null;

const t = (key) => UI[lang][key];
const translate = (value) => lang === "ar" && AR_TEXT[value] !== undefined ? AR_TEXT[value] : value;
const planLabel = (plan) => plan === "D" ? t("restWord") : "MAJOR " + plan;

/* ===== Storage ===== */
function loadData() {
  let saved;
  try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch (_) {}
  const log = saved && typeof saved.log === "object" && saved.log ? saved.log : {};

  const plansAreCurrent = saved?.version === DATA_VERSION &&
    PLAN_ORDER.every((p) => Array.isArray(saved.plans?.[p]));
  const plans = plansAreCurrent ? saved.plans : structuredClone(DEFAULT_PLANS);

  const state = { version: DATA_VERSION, plans, log };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  return state;
}
let state = loadData();
function saveData() { state.version = DATA_VERSION; localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }

/* ===== Dates (local time, so the day rolls over at local midnight) ===== */
function dateKey(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function parseDateKey(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}
const todayKey = () => dateKey(new Date());
function suggestedPlanForDate(d) {
  const days = Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 0, 1)) / 86400000);
  return PLAN_ORDER[((days % PLAN_ORDER.length) + PLAN_ORDER.length) % PLAN_ORDER.length];
}
function suggestedPlanForToday() {
  return suggestedPlanForDate(new Date());
}

/* ===== Helpers & Footstep Timestamps ===== */
const findMission = (plan, code) => (state.plans[plan] || []).find((m) => m.code === code);

function ensureEntryFootsteps(entry) {
  entry.footsteps ||= {};
  return entry.footsteps;
}

function recordFootstep(entry, code, index, checked) {
  const steps = ensureEntryFootsteps(entry);
  const stepKey = `${code}:${index}`;
  if (checked) {
    steps[stepKey] = new Date().toISOString();
  } else {
    delete steps[stepKey];
  }
}

function formatFootstepTime(isoStr) {
  if (!isoStr) return "";
  const dt = new Date(isoStr);
  if (Number.isNaN(dt.getTime())) return "";
  return dt.toLocaleTimeString(lang === "ar" ? "ar-EG" : undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function getTodayLog() {
  const key = todayKey();
  const entry = state.log[key] ||= { plan: suggestedPlanForToday(), itemsDone: {}, footsteps: {} };
  entry.itemsDone ||= {};
  entry.footsteps ||= {};
  return entry;
}

function getDoneForEntry(entry, code) {
  const m = findMission(entry.plan, code);
  if (!m) return [];
  const done = entry.itemsDone[code] ||= [];
  while (done.length < m.items.length) done.push(false);
  return done.slice(0, m.items.length);
}

function getDone(code) {
  return getDoneForEntry(getTodayLog(), code);
}

function isEntryMissionComplete(entry, code) {
  const done = getDoneForEntry(entry, code);
  return done.length > 0 && done.every(Boolean);
}

function isComplete(code) {
  return isEntryMissionComplete(getTodayLog(), code);
}

function escapeHtml(value) {
  const span = document.createElement("span");
  span.textContent = value;
  return span.innerHTML.replace(/"/g, "&quot;");
}

function computeStreak(todayAllDone) {
  let streak = 0;
  const cursor = new Date();
  if (!todayAllDone) cursor.setDate(cursor.getDate() - 1);
  while (true) {
    const entry = state.log[dateKey(cursor)];
    const codes = (state.plans[entry?.plan] || []).map((m) => m.code);
    const full = entry && codes.length && codes.every((c) => Array.isArray(entry.itemsDone?.[c]) && entry.itemsDone[c].length && entry.itemsDone[c].every(Boolean));
    if (!full) break;
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

/* ===== Calendar & Deep Log Inspector ===== */
function ensureCalendarContainers() {
  let section = document.getElementById("calendar-section");
  if (!section) {
    const main = document.querySelector(".dossier-body") || document.body;
    section = document.createElement("section");
    section.id = "calendar-section";
    section.className = "calendar-section";
    section.setAttribute("aria-label", t("calendarTitle"));
    section.innerHTML = `
      <div class="calendar-header">
        <p class="section-label" id="calendar-heading">${escapeHtml(t("calendarTitle"))}</p>
        <div class="calendar-nav">
          <button type="button" id="cal-prev" class="cal-nav-btn">${escapeHtml(t("prevMonth"))}</button>
          <span id="cal-month-label" class="cal-month-label"></span>
          <button type="button" id="cal-next" class="cal-nav-btn">${escapeHtml(t("nextMonth"))}</button>
        </div>
      </div>
      <div id="cal-grid" class="cal-grid"></div>
      <div id="cal-inspector" class="cal-inspector" aria-live="polite"></div>
    `;
    main.appendChild(section);
  }
  return section;
}

function getDaySummary(key) {
  const entry = state.log[key];
  const d = parseDateKey(key);
  const plan = entry?.plan || suggestedPlanForDate(d);
  const missions = state.plans[plan] || [];
  let totalSteps = 0;
  let completedSteps = 0;
  let completedMissions = 0;

  missions.forEach((m) => {
    const arr = Array.isArray(entry?.itemsDone?.[m.code]) ? entry.itemsDone[m.code] : [];
    const mTotal = m.items.length;
    const mDone = arr.slice(0, mTotal).filter(Boolean).length;
    totalSteps += mTotal;
    completedSteps += mDone;
    if (mTotal > 0 && mDone === mTotal) completedMissions++;
  });

  return {
    hasLog: !!entry,
    entry,
    plan,
    missions,
    totalSteps,
    completedSteps,
    completedMissions,
    totalMissions: missions.length,
    allDone: missions.length > 0 && completedMissions === missions.length
  };
}

function renderCalendarInspector(key) {
  const inspector = document.getElementById("cal-inspector");
  if (!inspector) return;

  if (!key) {
    inspector.innerHTML = "";
    inspector.classList.remove("active");
    return;
  }

  inspector.classList.add("active");
  const summary = getDaySummary(key);
  const d = parseDateKey(key);
  const formattedDate = d.toLocaleDateString(lang === "ar" ? "ar-EG" : undefined, {
    weekday: "long",
    year: "numeric",
    month: "short",
    day: "numeric"
  });

  const footsteps = summary.entry?.footsteps || {};
  const missionBlocks = summary.missions.map((m) => {
    const doneArr = Array.isArray(summary.entry?.itemsDone?.[m.code]) ? summary.entry.itemsDone[m.code] : [];
    const stepsHtml = m.items.map((itemText, idx) => {
      const checked = !!doneArr[idx];
      const ts = formatFootstepTime(footsteps[`${m.code}:${idx}`]);
      return `
        <li class="inspector-step ${checked ? "step-done" : "step-pending"}">
          <span class="step-marker">${checked ? "✓" : "○"}</span>
          <span class="step-label">${escapeHtml(translate(itemText))}</span>
          <span class="step-status">${checked ? escapeHtml(t("doneLabel")) : escapeHtml(t("pendingLabel"))}${ts ? ` · ${escapeHtml(ts)}` : ""}</span>
        </li>
      `;
    }).join("");

    return `
      <div class="inspector-mission">
        <div class="inspector-mission-head">
          <span class="inspector-code">${escapeHtml(m.code)}</span>
          <span class="inspector-mission-title">${escapeHtml(translate(m.title))}</span>
          <span class="inspector-mission-count">${doneArr.slice(0, m.items.length).filter(Boolean).length}/${m.items.length}</span>
        </div>
        <div class="inspector-mission-note">${escapeHtml(translate(m.note))}</div>
        <ul class="inspector-steps">${stepsHtml}</ul>
      </div>
    `;
  }).join("");

  inspector.innerHTML = `
    <div class="inspector-top">
      <div>
        <div class="inspector-date">${escapeHtml(formattedDate)}</div>
        <div class="inspector-meta">
          <strong>${escapeHtml(planLabel(summary.plan))}</strong> ·
          ${escapeHtml(t("missionsCompleted"))}: ${summary.completedMissions}/${summary.totalMissions} ·
          ${escapeHtml(t("stepsCompleted"))}: ${summary.completedSteps}/${summary.totalSteps}
        </div>
      </div>
      <div class="inspector-actions">
        ${key !== todayKey() ? `<button type="button" class="inspector-load-btn" data-key="${escapeHtml(key)}">${escapeHtml(t("loadIntoToday"))}</button>` : ""}
        <button type="button" class="inspector-close-btn">${escapeHtml(t("closeInspector"))}</button>
      </div>
    </div>
    ${!summary.hasLog ? `<p class="inspector-empty">${escapeHtml(t("noLog"))}</p>` : ""}
    <div class="inspector-missions">${missionBlocks}</div>
  `;
}

function renderCalendar() {
  const section = ensureCalendarContainers();
  section.setAttribute("aria-label", t("calendarTitle"));
  document.getElementById("calendar-heading").textContent = t("calendarTitle");
  document.getElementById("cal-prev").textContent = t("prevMonth");
  document.getElementById("cal-next").textContent = t("nextMonth");

  const monthLabel = document.getElementById("cal-month-label");
  const firstOfMonth = new Date(calYear, calMonth, 1);
  monthLabel.textContent = firstOfMonth.toLocaleDateString(lang === "ar" ? "ar-EG" : undefined, {
    month: "long",
    year: "numeric"
  });

  const grid = document.getElementById("cal-grid");
  grid.innerHTML = "";

  const startWeekday = firstOfMonth.getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const tKey = todayKey();

  for (let i = 0; i < startWeekday; i++) {
    const pad = document.createElement("div");
    pad.className = "cal-day cal-pad";
    pad.setAttribute("aria-hidden", "true");
    grid.appendChild(pad);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const d = new Date(calYear, calMonth, day);
    const key = dateKey(d);
    const sum = getDaySummary(key);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = [
      "cal-day",
      key === tKey ? "is-today" : "",
      key === selectedDateKey ? "is-selected" : "",
      sum.allDone ? "is-complete" : (sum.completedSteps > 0 || sum.hasLog ? "has-log" : "")
    ].filter(Boolean).join(" ");
    btn.dataset.date = key;
    btn.innerHTML = `
      <span class="cal-day-num">${day}</span>
      <span class="cal-day-plan">${escapeHtml(sum.plan)}</span>
      <span class="cal-day-steps">${sum.completedSteps}/${sum.totalSteps}</span>
    `;
    grid.appendChild(btn);
  }

  renderCalendarInspector(selectedDateKey);
}

/* ===== Render ===== */
function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("lang-ar", lang === "ar");
  document.querySelectorAll("[data-i18n]").forEach((el) => el.textContent = t(el.dataset.i18n));
  document.getElementById("lang-toggle").textContent = lang === "en" ? "AR" : "EN";
  document.getElementById("date-value").textContent = new Date().toLocaleDateString(lang === "ar" ? "ar-EG" : undefined, { month: "short", day: "numeric" });

  const today = getTodayLog(), suggested = suggestedPlanForToday();
  document.querySelectorAll(".plan-stamp").forEach((el) => el.classList.toggle("active", el.dataset.plan === today.plan));
  document.getElementById("suggestion-text").textContent = today.plan === suggested ? t("following") : t("switched").replace("{plan}", planLabel(suggested));

  const container = document.getElementById("missions");
  container.innerHTML = "";
  const missions = state.plans[today.plan];

  missions.forEach((m) => {
    const code = m.code, done = getDone(code), isOpen = !!expanded[code], allDone = isComplete(code);
    const items = m.items.map((item, index) =>
      `<div class="item-row"><input type="checkbox" class="item-check" data-code="${code}" data-index="${index}" ${done[index] ? "checked" : ""} aria-label="${t("markDone")}"><span class="item-text" contenteditable="true" data-code="${code}" data-index="${index}" data-source="${escapeHtml(item)}" data-placeholder="${t("itemPlaceholder")}">${escapeHtml(translate(item))}</span><a class="item-photo" href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(item || m.title)}" target="_blank" rel="noopener noreferrer" title="${t("reference")}">🖼</a><button class="item-remove" data-code="${code}" data-index="${index}" title="${t("remove")}">✕</button></div>`
    ).join("");

    const card = document.createElement("div");
    card.className = `mission-card${allDone ? " complete" : ""}${isOpen ? " open" : " collapsed"}`;
    card.dataset.complete = t("complete");
    card.innerHTML =
      `<span class="mission-code">${code}</span><div class="mission-text">` +
      `<button class="mission-head" data-code="${code}" aria-expanded="${isOpen}"><span class="chevron">▸</span><span class="mission-title">${escapeHtml(translate(m.title))}</span><span class="mission-progress">${done.filter(Boolean).length}/${m.items.length}</span></button>` +
      `<div class="mission-body"><span class="mission-note" contenteditable="true" data-code="${code}" data-source="${escapeHtml(m.note)}" data-placeholder="${t("notePlaceholder")}">${escapeHtml(translate(m.note))}</span>` +
      `<div class="item-list">${items}</div><button class="item-add" data-code="${code}">${t("add")}</button></div></div>`;
    container.appendChild(card);
  });

  document.getElementById("streak-value").textContent = computeStreak(missions.every((m) => isComplete(m.code)));
  renderCalendar();
}

/* ===== Events ===== */
document.getElementById("lang-toggle").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem(LANG_KEY, lang);
  render();
});

document.getElementById("plan-tabs").addEventListener("click", (event) => {
  const button = event.target.closest(".plan-stamp");
  if (button) { getTodayLog().plan = button.dataset.plan; saveData(); render(); }
});

document.getElementById("missions").addEventListener("click", (event) => {
  const head = event.target.closest(".mission-head"), add = event.target.closest(".item-add"), remove = event.target.closest(".item-remove");
  const plan = getTodayLog().plan;
  if (head) {
    expanded[head.dataset.code] = !expanded[head.dataset.code];
    render();
  } else if (add) {
    findMission(plan, add.dataset.code).items.push("");
    saveData(); render();
  } else if (remove) {
    const code = remove.dataset.code, index = +remove.dataset.index;
    findMission(plan, code).items.splice(index, 1);
    (getTodayLog().itemsDone[code] || []).splice(index, 1);
    delete (getTodayLog().footsteps || {})[`${code}:${index}`];
    saveData(); render();
  }
});

document.getElementById("missions").addEventListener("change", (event) => {
  if (!event.target.matches(".item-check")) return;
  const code = event.target.dataset.code;
  const idx = +event.target.dataset.index;
  const checked = event.target.checked;
  const today = getTodayLog();
  const done = getDoneForEntry(today, code);
  done[idx] = checked;
  today.itemsDone[code] = done;
  recordFootstep(today, code, idx, checked);
  saveData();
  render();
});

document.getElementById("missions").addEventListener("blur", (event) => {
  const el = event.target;
  if (!el.matches(".item-text, .mission-note")) return;
  const value = el.textContent.trim(), source = el.dataset.source || "";
  const savedValue = value === translate(source) ? source : value;
  const m = findMission(getTodayLog().plan, el.dataset.code);
  if (el.matches(".item-text")) m.items[+el.dataset.index] = savedValue; else m.note = savedValue;
  saveData();
}, true);

document.addEventListener("click", (event) => {
  if (event.target.closest("#cal-prev")) {
    calMonth--;
    if (calMonth < 0) { calMonth = 11; calYear--; }
    renderCalendar();
    return;
  }
  if (event.target.closest("#cal-next")) {
    calMonth++;
    if (calMonth > 11) { calMonth = 0; calYear++; }
    renderCalendar();
    return;
  }
  const dayBtn = event.target.closest(".cal-day[data-date]");
  if (dayBtn) {
    const clickedKey = dayBtn.dataset.date;
    selectedDateKey = selectedDateKey === clickedKey ? null : clickedKey;
    renderCalendar();
    return;
  }
  if (event.target.closest(".inspector-close-btn")) {
    selectedDateKey = null;
    renderCalendar();
    return;
  }
  const loadBtn = event.target.closest(".inspector-load-btn");
  if (loadBtn) {
    const sourceSummary = getDaySummary(loadBtn.dataset.key);
    getTodayLog().plan = sourceSummary.plan;
    saveData();
    render();
  }
});

render();