/* page-nutrition.js — the nutrition calculator (Mifflin-St Jeor formula) */

const nutState = { gender: "male", goal: "loss" };

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("genderGroup").addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    nutState.gender = btn.dataset.val;
    [...btn.parentElement.children].forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });

  document.getElementById("nutGoalGroup").addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    nutState.goal = btn.dataset.val;
    [...btn.parentElement.children].forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });

  document.getElementById("calcNutBtn").addEventListener("click", calculateNutrition);
});

function calculateNutrition() {
  const lang = getLang();
  const age = parseFloat(document.getElementById("nutAge").value) || 0;
  const weight = parseFloat(document.getElementById("nutWeight").value) || 0;
  const height = parseFloat(document.getElementById("nutHeight").value) || 0;
  const activity = parseFloat(document.getElementById("nutActivity").value) || 1.2;

  if (age <= 0 || weight <= 0 || height <= 0) {
    alert(lang === "ar" ? "الرجاء تعبئة كل الحقول بأرقام صحيحة." : "Please fill all fields with valid numbers.");
    return;
  }

  // Mifflin-St Jeor equation
  let bmr = 10 * weight + 6.25 * height - 5 * age;
  bmr += nutState.gender === "male" ? 5 : -161;
  const tdee = bmr * activity;

  let targetCal = tdee;
  let proteinPerKg = 1.8;
  if (nutState.goal === "loss") {
    targetCal = tdee - 500;
    proteinPerKg = 2.0;
  } else if (nutState.goal === "muscle") {
    targetCal = tdee + 300;
    proteinPerKg = 2.0;
  }
  targetCal = Math.max(targetCal, 1200);

  const proteinG = Math.round(weight * proteinPerKg);
  const proteinCal = proteinG * 4;
  const fatCal = targetCal * 0.25;
  const fatG = Math.round(fatCal / 9);
  const carbCal = Math.max(targetCal - proteinCal - fatCal, 0);
  const carbG = Math.round(carbCal / 4);

  document.getElementById("nutResults").innerHTML = `
    <div class="nut-hero-stat">
      <div class="big-num">${Math.round(targetCal)}</div>
      <div class="unit">${t("dailyCalories")}</div>
    </div>
    <div class="macro-grid">
      <div class="macro-card protein"><div class="m-icon">🍗</div><div class="m-val">${proteinG} g</div><div class="m-lbl">${t("protein")}</div></div>
      <div class="macro-card carb"><div class="m-icon">🍚</div><div class="m-val">${carbG} g</div><div class="m-lbl">${t("carbs")}</div></div>
      <div class="macro-card fat"><div class="m-icon">🥑</div><div class="m-val">${fatG} g</div><div class="m-lbl">${t("fat")}</div></div>
    </div>
    <div class="nut-card" style="padding:18px 20px;">
      <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border);font-size:14px;">
        <span style="color:var(--text-dim);font-weight:700;">${t("bmrLabel")}</span>
        <span style="font-weight:800;">${Math.round(bmr)} kcal</span>
      </div>
      <div style="display:flex;justify-content:space-between;padding:8px 0;font-size:14px;">
        <span style="color:var(--text-dim);font-weight:700;">${t("tdeeLabel")}</span>
        <span style="font-weight:800;">${Math.round(tdee)} kcal</span>
      </div>
    </div>
    <div class="nut-note">⚠️ ${t("nutDisclaimer")}</div>
  `;
}
