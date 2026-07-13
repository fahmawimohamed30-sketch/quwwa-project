/* page-exercises.js — renders the exercise list on exercises.html */

document.addEventListener("DOMContentLoaded", () => {
  const lang = getLang();
  const locationId = getStoredLocation();
  const goalId = getStoredGoal();

  if (!locationId) {
    window.location.href = "index.html";
    return;
  }
  if (!goalId) {
    window.location.href = "goal.html";
    return;
  }

  const loc = LOCATIONS.find((l) => l.id === locationId);
  const goal = GOALS.find((g) => g.id === goalId);

  document.getElementById("crumbLocation2").textContent = loc[lang];
  document.getElementById("crumbGoal2").textContent = goal[lang];
  document.getElementById("listTitle").textContent =
    lang === "ar" ? `تمارين ${goal.ar} — ${loc.ar}` : `${goal.en} Exercises — ${loc.en}`;

  const grid = document.getElementById("exerciseGrid");
  grid.innerHTML = "";

  const list = EXERCISES.filter((e) => e.loc === locationId && e.goal === goalId);

  list.forEach((ex) => {
    const card = document.createElement("button");
    card.className = "ex-card";
    card.innerHTML = `
      <div class="mini-icon"><svg viewBox="0 0 24 24">${MINI_ICONS[ex.anim] || ""}</svg></div>
      <div class="info">
        <h4>${ex.name[lang]}</h4>
        <div class="meta">${ex.sets[lang]} · ${t(ex.level)}</div>
      </div>
      <div class="chev">${lang === "ar" ? "←" : "→"}</div>`;
    card.addEventListener("click", () => {
      window.location.href = "exercise.html?id=" + encodeURIComponent(ex.id);
    });
    grid.appendChild(card);
  });
});
