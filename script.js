/* MAJOR — Daily Mission Log.  Language preference is saved per device. */
const DEFAULT_PLANS = {
  A: {
    BF: { title: "Body Function Training", note: "", items: ["#FULL STRETCHES"] },
    WL: { title: "Weight Lifting", note: "#UPPER LIMBS", items: [
      "1: Barbell Bench Press (2x6-10)",
      "2: Incline Dumbbell Press (2x8-12)",
      "3: Dumbbell Shoulder Press (2x6-10)",
      "4: Dumbbell Lateral Raise (2x12-20)",
      "5: Close-Grip Push-Ups (2x8-15)",
      "6: Chair Dips (2x8-15)"
    ] },
    MA: { title: "Martial Arts", note: "", items: ["#ATTACK FOCUS"] }, SW: { title: "Side Weapon Training", note: "", items: ["#STICKS"] }, MF: { title: "Mindfulness & Meditation", note: "", items: ["SILENCE AND BREATH"] },
  },
  B: {
    BF: { title: "Body Function Training", note: "", items: ["#HOT YOGA"] },
    WL: { title: "Weight Lifting", note: "#PULL", items: [
        "1: Pull-Ups (2x6-12)",
        "2: Barbell Bent-Over Row (2x6-10)",
        "3: One-Arm Dumbbell Row (2x8-12)",
        "4: Dumbbell Rear-Delt Fly (2x12-20)",
        "5: Barbell Curl (2x8-12)",
        "6: Dumbbell Hammer Curl (2x8-15)"
      ] },
    MA: { title: "Martial Arts", note: "", items: ["#DEFENSE"] },
    SW: { title: "Side Weapon Training", note: "", items: ["#KNIVES"] },
    MF: { title: "Mindfulness & Meditation", note: "", items: ["#Theta Waves Focus & Wim-Hof"] },
  },
  C: {
    BF: { title: "Body Function Training", note: "", items: ["#FLEXMOBILITY"] },
    WL: { title: "Weight Lifting", note: "#LOWER LIMBS", items: [
        "1: Barbell Squat (2x6-10)",
        "2: Bulgarian Split Squat (2x8-12 per leg)",
        "3: Romanian Deadlift (2x6-10)",
        "4: Barbell Hip Thrust (2x8-12)",
        "5: Standing Calf Raise (2x12-20)"
      ] },
    MA: { title: "Martial Arts", note: "", items: ["#CONTROL"] },
    SW: { title: "Side Weapon Training", note: "", items: ["#G"] },
    MF: { title: "Mindfulness & Meditation", note: "", items: ["#Transcendental Meditation"] },
  },
};

const AR_TITLES = { BF: "تدريب وظائف الجسم", WL: "رفع الأثقال", MA: "الفنون القتالية", SW: "تدريب السلاح الجانبي", MF: "اليقظة والتأمل" };
const AR_TEXT = {
  "#FULL STRETCHES": "#تمارين إطالة كاملة", "#UPPER LIMBS": "#الأطراف العلوية", "#ATTACK FOCUS": "#التركيز على الهجوم", "#STICKS": "#العصي", "SILENCE AND BREATH": "الصمت والتنفس",
  "#HOT YOGA": "#يوغا ساخنة",
  "#TRUNK": "#الجذع",
  "#DEFENSE": "#الدفاع",
  "#KNIVES": "#السكاكين",
  "#Theta Waves Focus & Wim-Hof": "#تركيز موجات ثيتا وتنفس ويم هوف",
  "#FLEXMOBILITY": "#المرونة والتنقل",
  "#LOWER LIMBS": "#الأطراف السفلية",
  "#CONTROL": "#التحكم",
  "#G": "#جي",
  "#Transcendental Meditation": "#التأمل التجاوزي",
  "1: Barbell Overhead Press (4x8)": "١: ضغط الكتف بالبار فوق الرأس (٤×٨)",
  "2: Barbell Bench Press (4x8)": "٢: ضغط البنش بالبار (٤×٨)",
  "3: Pull-Ups (4xMax)": "٣: العقلة (٤×أقصى عدد)",
  "4: Barbell Bent-Over Row (4x10)": "٤: التجديف المنحني بالبار (٤×١٠)",
  "5: Dumbbell Bicep Curl (3x12)": "٥: تمرين بايسبس بالدمبل (٣×١٢)",
  "6: Barbell Close-Grip Bench Press (3x10)": "٦: ضغط بنش بقبضة ضيقة بالبار (٣×١٠)",
  "7: Dumbbell Lateral Raise (3x15)": "٧: رفرفة جانبية بالدمبل (٣×١٥)",
  "1: Hanging Leg Raises (3x15)": "١: رفع الأرجل معلقًا (٣×١٥)",
  "2: Weighted Plank (3x45s)": "٢: بلانك بالأثقال (٣×٤٥ ثانية)",
  "3: Barbell Russian Twists (3x20)": "٣: اللف الروسي بالبار (٣×٢٠)",
  "4: Dumbbell Side Bends (3x15 per side)": "٤: انحناء جانبي بالدمبل (٣×١٥ لكل جانب)",
  "5: Barbell Rollouts (3x10)": "٥: دحرجة بالبار (٣×١٠)",
  "6: Hollow Body Hold (3x30s)": "٦: ثبات الجسم المجوف (٣×٣٠ ثانية)",
  "7: Barbell Good Mornings (3x10)": "٧: صباح الخير بالبار (٣×١٠)",
  "1: Barbell Back Squat (4x8)": "١: القرفصاء الخلفي بالبار (٤×٨)",
  "2: Barbell Romanian Deadlift (4x8)": "٢: الرفعة الميتة الرومانية بالبار (٤×٨)",
  "3: Barbell Walking Lunges (3x10 per leg)": "٣: اندفاع أثناء المشي بالبار (٣×١٠ لكل رجل)",
  "4: Barbell Hip Thrust (3x12)": "٤: دفع الورك بالبار (٣×١٢)",
  "5: Dumbbell Bulgarian Split Squat (3x10 per leg)": "٥: القرفصاء البلغاري المنقسم بالدمبل (٣×١٠ لكل رجل)",
  "6: Standing Calf Raises (4x15)": "٦: رفع السمانة وقوفًا (٤×١٥)",
  "7: Wall Sit (3x40s)": "٧: الجلوس على الحائط (٣×٤٠ ثانية)",
  "#PULL": "#السحب",
  "1: Barbell Bench Press (2x6-10)": "١: ضغط البنش بالبار (٢×٦-١٠)",
  "2: Incline Dumbbell Press (2x8-12)": "٢: ضغط دمبل مائل (٢×٨-١٢)",
  "3: Dumbbell Shoulder Press (2x6-10)": "٣: ضغط الكتف بالدمبل (٢×٦-١٠)",
  "4: Dumbbell Lateral Raise (2x12-20)": "٤: رفرفة جانبية بالدمبل (٢×١٢-٢٠)",
  "5: Close-Grip Push-Ups (2x8-15)": "٥: تمرين ضغط بقبضة ضيقة (٢×٨-١٥)",
  "6: Chair Dips (2x8-15)": "٦: تمرين الغطس على الكرسي (٢×٨-١٥)",
  "1: Pull-Ups (2x6-12)": "١: العقلة (٢×٦-١٢)",
  "2: Barbell Bent-Over Row (2x6-10)": "٢: التجديف المنحني بالبار (٢×٦-١٠)",
  "3: One-Arm Dumbbell Row (2x8-12)": "٣: تجديف بدمبل بيد واحدة (٢×٨-١٢)",
  "4: Dumbbell Rear-Delt Fly (2x12-20)": "٤: طيران الكتف الخلفي بالدمبل (٢×١٢-٢٠)",
  "5: Barbell Curl (2x8-12)": "٥: تمرين البايسبس بالبار (٢×٨-١٢)",
  "6: Dumbbell Hammer Curl (2x8-15)": "٦: تمرين هامر بالدمبل (٢×٨-١٥)",
  "1: Barbell Squat (2x6-10)": "١: القرفصاء بالبار (٢×٦-١٠)",
  "2: Bulgarian Split Squat (2x8-12 per leg)": "٢: القرفصاء البلغاري (٢×٨-١٢ لكل رجل)",
  "3: Romanian Deadlift (2x6-10)": "٣: الرفعة الميتة الرومانية (٢×٦-١٠)",
  "4: Barbell Hip Thrust (2x8-12)": "٤: دفع الورك بالبار (٢×٨-١٢)",
  "5: Standing Calf Raise (2x12-20)": "٥: رفع السمانة وقوفًا (٢×١٢-٢٠)"
};
const UI = { en: { subtitle: "Daily Mission Log", streak: "Streak", date: "Date", language: "Language", todayOperation: "Today's Operation", objectives: "Objectives — Complete All Five", footer: "Tap a mission to expand it. Progress saves automatically on this device.", following: "Following today's suggested rotation.", switched: "Suggested rotation today: MAJOR {plan} (you switched manually).", add: "+ Add item", itemPlaceholder: "Type an exercise or task…", notePlaceholder: "Add a short focus tag…", markDone: "Mark item done", reference: "See reference images", remove: "Remove item", complete: "COMPLETE" }, ar: { subtitle: "سجل المهام اليومي", streak: "السلسلة", date: "التاريخ", language: "اللغة", todayOperation: "مهمة اليوم", objectives: "الأهداف — أكمل المهام الخمس", footer: "اضغط على المهمة لفتحها. يُحفظ تقدمك تلقائيًا على هذا الجهاز.", following: "تتبع دورة اليوم المقترحة.", switched: "الدورة المقترحة اليوم: MAJOR {plan} (تم التغيير يدويًا).", add: "+ إضافة عنصر", itemPlaceholder: "اكتب تمرينًا أو مهمة…", notePlaceholder: "أضف وسم تركيز قصير…", markDone: "وضع علامة تم", reference: "عرض صور مرجعية", remove: "حذف العنصر", complete: "مكتمل" } };
const MISSION_ORDER = ["BF", "WL", "MA", "SW", "MF"], STORAGE_KEY = "major-app-data", LANG_KEY = "major-app-lang";
const DATA_VERSION = "2026-09-11-001";
let lang = localStorage.getItem(LANG_KEY) === "ar" ? "ar" : "en";
let expanded = { BF: false, WL: false, MA: false, SW: false, MF: false };
const t = (key) => UI[lang][key];
const translate = (value) => lang === "ar" && AR_TEXT[value] !== undefined ? AR_TEXT[value] : value;
const titleFor = (code) => lang === "ar" ? AR_TITLES[code] : DEFAULT_PLANS.A[code].title;
function loadData() {
  let saved;
  try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch (_) {}

  // When the published app data changes, replace old device data with the
  // current DEFAULT_PLANS. This prevents old/custom exercises from overriding
  // the official plans for existing users or newly installed copies.
  if (saved?.version !== DATA_VERSION) {
    const freshState = { version: DATA_VERSION, plans: structuredClone(DEFAULT_PLANS), log: {} };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(freshState));
    return freshState;
  }

  return {
    version: DATA_VERSION,
    plans: structuredClone(DEFAULT_PLANS),
    log: saved?.log || {}
  };
}
let state = loadData();
function saveData() { state.version = DATA_VERSION; localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function todayKey() { return new Date().toISOString().slice(0, 10); }
function suggestedPlanForToday() { const days = Math.round((new Date(todayKey() + "T00:00:00") - new Date("2026-01-01T00:00:00")) / 86400000); return ["A", "B", "C"][(days % 3 + 3) % 3]; }
function getTodayLog() { const key = todayKey(); return state.log[key] ||= { plan: suggestedPlanForToday(), itemsDone: {} }; }
function getDone(code) { const items = state.plans[getTodayLog().plan][code].items, done = getTodayLog().itemsDone[code] ||= []; while (done.length < items.length) done.push(false); return done.slice(0, items.length); }
function complete(code) { const done = getDone(code); return done.length > 0 && done.every(Boolean); }
function escapeHtml(value) { const span = document.createElement("span"); span.textContent = value; return span.innerHTML; }
function render() {
  document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"; document.body.classList.toggle("lang-ar", lang === "ar");
  document.querySelectorAll("[data-i18n]").forEach((el) => el.textContent = t(el.dataset.i18n));
  document.getElementById("lang-toggle").textContent = lang === "en" ? "AR" : "EN";
  document.getElementById("date-value").textContent = new Date().toLocaleDateString(lang === "ar" ? "ar-EG" : undefined, { month: "short", day: "numeric" });
  const today = getTodayLog(); document.querySelectorAll(".plan-stamp").forEach((el) => el.classList.toggle("active", el.dataset.plan === today.plan));
  document.getElementById("suggestion-text").textContent = today.plan === suggestedPlanForToday() ? t("following") : t("switched").replace("{plan}", suggestedPlanForToday());
  const container = document.getElementById("missions"); container.innerHTML = "";
  MISSION_ORDER.forEach((code) => { const mission = state.plans[today.plan][code], done = getDone(code), isOpen = expanded[code], allDone = complete(code); const items = mission.items.map((item, index) => `<div class="item-row"><input type="checkbox" class="item-check" data-code="${code}" data-index="${index}" ${done[index] ? "checked" : ""} aria-label="${t("markDone")}"><span class="item-text" contenteditable="true" data-code="${code}" data-index="${index}" data-source="${escapeHtml(item)}" data-placeholder="${t("itemPlaceholder")}">${escapeHtml(translate(item))}</span><a class="item-photo" href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(item || mission.title)}" target="_blank" rel="noopener noreferrer" title="${t("reference")}">🖼</a><button class="item-remove" data-code="${code}" data-index="${index}" title="${t("remove")}">✕</button></div>`).join("");
    const card = document.createElement("div"); card.className = `mission-card${allDone ? " complete" : ""}${isOpen ? " open" : " collapsed"}`; card.dataset.complete = t("complete"); card.innerHTML = `<span class="mission-code">${code}</span><div class="mission-text"><button class="mission-head" data-code="${code}" aria-expanded="${isOpen}"><span class="chevron">▸</span><span class="mission-title">${titleFor(code)}</span><span class="mission-progress">${done.filter(Boolean).length}/${mission.items.length}</span></button><div class="mission-body"><span class="mission-note" contenteditable="true" data-code="${code}" data-source="${escapeHtml(mission.note)}" data-placeholder="${t("notePlaceholder")}">${escapeHtml(translate(mission.note))}</span><div class="item-list">${items}</div><button class="item-add" data-code="${code}">${t("add")}</button></div></div>`; container.appendChild(card); });
  let streak = 0, cursor = new Date(); if (!MISSION_ORDER.every(complete)) cursor.setDate(cursor.getDate() - 1); while (true) { const entry = state.log[cursor.toISOString().slice(0, 10)]; if (entry && MISSION_ORDER.every((code) => Array.isArray(entry.itemsDone?.[code]) && entry.itemsDone[code].length && entry.itemsDone[code].every(Boolean))) { streak++; cursor.setDate(cursor.getDate() - 1); } else break; } document.getElementById("streak-value").textContent = streak;
}
document.getElementById("lang-toggle").addEventListener("click", () => { lang = lang === "en" ? "ar" : "en"; localStorage.setItem(LANG_KEY, lang); render(); });
document.getElementById("plan-tabs").addEventListener("click", (event) => { const button = event.target.closest(".plan-stamp"); if (button) { getTodayLog().plan = button.dataset.plan; saveData(); render(); } });
document.getElementById("missions").addEventListener("click", (event) => { const head = event.target.closest(".mission-head"), add = event.target.closest(".item-add"), remove = event.target.closest(".item-remove"); if (head) { expanded[head.dataset.code] = !expanded[head.dataset.code]; render(); } else if (add) { state.plans[getTodayLog().plan][add.dataset.code].items.push(""); saveData(); render(); } else if (remove) { const code = remove.dataset.code, index = +remove.dataset.index; state.plans[getTodayLog().plan][code].items.splice(index, 1); (getTodayLog().itemsDone[code] || []).splice(index, 1); saveData(); render(); } });
document.getElementById("missions").addEventListener("change", (event) => { if (!event.target.matches(".item-check")) return; const done = getDone(event.target.dataset.code); done[+event.target.dataset.index] = event.target.checked; getTodayLog().itemsDone[event.target.dataset.code] = done; saveData(); render(); });
document.getElementById("missions").addEventListener("blur", (event) => { const el = event.target; if (!el.matches(".item-text, .mission-note")) return; const value = el.textContent.trim(), source = el.dataset.source || ""; const savedValue = value === translate(source) ? source : value, code = el.dataset.code, plan = getTodayLog().plan; if (el.matches(".item-text")) state.plans[plan][code].items[+el.dataset.index] = savedValue; else state.plans[plan][code].note = savedValue; saveData(); }, true);
render();