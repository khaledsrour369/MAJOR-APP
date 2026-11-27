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
  en: { subtitle: "Daily Mission Log", streak: "Streak", date: "Date", language: "Language", todayOperation: "Today's Operation", objectives: "Objectives — Complete All Five", footer: "Tap a mission to expand it. Progress saves automatically on this device.", following: "Following today's suggested rotation.", switched: "Suggested rotation today: {plan} (you switched manually).", add: "+ Add item", itemPlaceholder: "Type an exercise or task…", notePlaceholder: "Add a short focus tag…", markDone: "Mark item done", reference: "See reference images", remove: "Remove item", complete: "COMPLETE", restWord: "REST" },
  ar: { subtitle: "سجل المهام اليومي", streak: "السلسلة", date: "التاريخ", language: "اللغة", todayOperation: "مهمة اليوم", objectives: "الأهداف — أكمل المهام الخمس", footer: "اضغط على المهمة لفتحها. يُحفظ تقدمك تلقائيًا على هذا الجهاز.", following: "تتبع دورة اليوم المقترحة.", switched: "الدورة المقترحة اليوم: {plan} (تم التغيير يدويًا).", add: "+ إضافة عنصر", itemPlaceholder: "اكتب تمرينًا أو مهمة…", notePlaceholder: "أضف وسم تركيز قصير…", markDone: "وضع علامة تم", reference: "عرض صور مرجعية", remove: "حذف العنصر", complete: "مكتمل", restWord: "راحة" }
};

const STORAGE_KEY = "major-app-data", LANG_KEY = "major-app-lang";
const DATA_VERSION = "2026-11-27-002"; // bump whenever DEFAULT_PLANS changes
let lang = localStorage.getItem(LANG_KEY) === "ar" ? "ar" : "en";
const expanded = {};

const t = (key) => UI[lang][key];
const translate = (value) => lang === "ar" && AR_TEXT[value] !== undefined ? AR_TEXT[value] : value;
const planLabel = (plan) => plan === "D" ? t("restWord") : "MAJOR " + plan;

/* ===== Storage ===== */
function loadData() {
  let saved;
  try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch (_) {}
  const log = saved && typeof saved.log === "object" && saved.log ? saved.log : {};

  // New published plans (DATA_VERSION changed): replace the saved exercise lists
  // with DEFAULT_PLANS but keep the daily log so the streak survives.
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
const todayKey = () => dateKey(new Date());
function suggestedPlanForToday() {
  const n = new Date();
  const days = Math.round((Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) - Date.UTC(2026, 0, 1)) / 86400000);
  return PLAN_ORDER[((days % PLAN_ORDER.length) + PLAN_ORDER.length) % PLAN_ORDER.length];
}

/* ===== Helpers ===== */
const findMission = (plan, code) => state.plans[plan].find((m) => m.code === code);
function getTodayLog() { const key = todayKey(); return state.log[key] ||= { plan: suggestedPlanForToday(), itemsDone: {} }; }
function getDone(code) {
  const log = getTodayLog(), items = findMission(log.plan, code).items;
  const done = log.itemsDone[code] ||= [];
  while (done.length < items.length) done.push(false);
  return done.slice(0, items.length);
}
function isComplete(code) { const done = getDone(code); return done.length > 0 && done.every(Boolean); }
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
    saveData(); render();
  }
});

document.getElementById("missions").addEventListener("change", (event) => {
  if (!event.target.matches(".item-check")) return;
  const code = event.target.dataset.code, done = getDone(code);
  done[+event.target.dataset.index] = event.target.checked;
  getTodayLog().itemsDone[code] = done;
  saveData(); render();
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

render();
