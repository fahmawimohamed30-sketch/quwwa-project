/* =========================================================
   main.js — shared logic used by every page
   Requires data.js to be loaded first (UI, LOCATIONS, GOALS, EXERCISES, MINI_ICONS)
   ========================================================= */

const STORAGE_KEYS = {
  lang: "quwwa_lang",
  theme: "quwwa_theme",
  location: "quwwa_location",
  goal: "quwwa_goal",
};

function getLang() {
  return localStorage.getItem(STORAGE_KEYS.lang) || "ar";
}
function setLang(lang) {
  localStorage.setItem(STORAGE_KEYS.lang, lang);
}
function getTheme() {
  return localStorage.getItem(STORAGE_KEYS.theme) || "dark";
}
function setTheme(theme) {
  localStorage.setItem(STORAGE_KEYS.theme, theme);
}
function getStoredLocation() {
  return localStorage.getItem(STORAGE_KEYS.location);
}
function setStoredLocation(id) {
  localStorage.setItem(STORAGE_KEYS.location, id);
}
function getStoredGoal() {
  return localStorage.getItem(STORAGE_KEYS.goal);
}
function setStoredGoal(id) {
  localStorage.setItem(STORAGE_KEYS.goal, id);
}

/** Translate a UI dictionary key into the current language. */
function t(key) {
  const lang = getLang();
  return UI[key] ? UI[key][lang] : key;
}

/** Apply translations to every element carrying a data-i18n attribute. */
function applyStaticI18n() {
  const lang = getLang();
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (UI[key]) el.textContent = UI[key][lang];
  });

  const langLabel = document.getElementById("langLabel");
  if (langLabel) langLabel.textContent = lang === "ar" ? "EN" : "AR";

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
}

/** Apply the stored theme (dark/light) to the page. */
function applyTheme() {
  const theme = getTheme();
  document.documentElement.classList.toggle("light", theme === "light");

  const themeLabel = document.getElementById("themeLabel");
  if (themeLabel) themeLabel.textContent = theme === "dark" ? t("dark") : t("light");

  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle && themeToggle.firstChild) {
    themeToggle.firstChild.textContent = theme === "dark" ? "🌙 " : "☀️ ";
  }
}

/** Wire up the shared topbar controls (language, theme, nutrition shortcut). */
function initTopbar() {
  applyStaticI18n();
  applyTheme();

  const langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      setLang(getLang() === "ar" ? "en" : "ar");
      // Reload so every page-specific render() re-runs in the new language.
      location.reload();
    });
  }

  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      setTheme(getTheme() === "dark" ? "light" : "dark");
      applyTheme();
    });
  }

  const navNutrition = document.getElementById("navNutrition");
  if (navNutrition) {
    navNutrition.addEventListener("click", () => {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      window.location.href = "nutrition.html";
    });
  }
}

document.addEventListener("DOMContentLoaded", initTopbar);
