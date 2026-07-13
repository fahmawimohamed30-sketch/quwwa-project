/* page-index.js — renders location cards on index.html */

function renderLocations() {
  const lang = getLang();
  const grid = document.getElementById("locationGrid");
  grid.innerHTML = "";

  LOCATIONS.forEach((loc) => {
    const card = document.createElement("button");
    card.className = "choice-card";
    card.innerHTML = `
      <div class="icon-wrap"><svg viewBox="0 0 24 24">${loc.icon}</svg></div>
      <h3>${loc[lang]}</h3>
      <p>${loc.desc[lang]}</p>
      <span class="go">${lang === "ar" ? "اختر →" : "Choose →"}</span>`;
    card.addEventListener("click", () => {
      setStoredLocation(loc.id);
      window.location.href = "goal.html";
    });
    grid.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", renderLocations);
