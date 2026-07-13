/* page-goal.js — renders goal cards on goal.html, guarded by stored location */

document.addEventListener("DOMContentLoaded", () => {
  const lang = getLang();
  const locationId = getStoredLocation();

  if (!locationId) {
    // No location chosen yet — send the user back to pick one first.
    window.location.href = "index.html";
    return;
  }

  const loc = LOCATIONS.find((l) => l.id === locationId);
  const crumbLocation = document.getElementById("crumbLocation");
  if (crumbLocation && loc) crumbLocation.textContent = loc[lang];

  const grid = document.getElementById("goalGrid");
  grid.innerHTML = "";

  GOALS.forEach((g) => {
    const card = document.createElement("button");
    card.className = "choice-card " + g.cls;
    card.innerHTML = `
      <div class="icon-wrap"><svg viewBox="0 0 24 24">${g.icon}</svg></div>
      <h3>${g[lang]}</h3>
      <p>${g.desc[lang]}</p>
      <span class="go">${lang === "ar" ? "اختر →" : "Choose →"}</span>`;
    card.addEventListener("click", () => {
      setStoredGoal(g.id);
      window.location.href = "exercises.html";
    });
    grid.appendChild(card);
  });
});
