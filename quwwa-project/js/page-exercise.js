/* page-exercise.js — renders exercise detail, animated figure, and voice narration */

let currentExercise = null;
let isPlaying = true;

function getExerciseIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id");
}

function renderExercise() {
  const lang = getLang();
  const id = getExerciseIdFromUrl();
  const ex = EXERCISES.find((e) => e.id === id);

  if (!ex) {
    // Unknown or missing id — send the user back to the list.
    window.location.href = "exercises.html";
    return;
  }
  currentExercise = ex;

  document.getElementById("exName").textContent = ex.name[lang];
  document.getElementById("tagSets").textContent = ex.sets[lang];
  document.getElementById("tagLevel").textContent = t(ex.level);
  const goal = GOALS.find((g) => g.id === ex.goal);
  document.getElementById("tagCategory").textContent = goal ? goal[lang] : "";

  const stepsList = document.getElementById("stepsList");
  stepsList.innerHTML = "";
  ex.steps[lang].forEach((s) => {
    const li = document.createElement("li");
    li.textContent = s;
    stepsList.appendChild(li);
  });

  const svg = document.getElementById("figureSvg");
  svg.className = "figure-svg anim-" + ex.anim;
  const ball = svg.querySelector(".p-ball");
  ball.style.display = ex.anim === "kick" ? "block" : "none";

  isPlaying = true;
  svg.classList.remove("paused");
  document.getElementById("playBtn").innerHTML = `⏸ <span>${t("pause")}</span>`;

  if (window.speechSynthesis) window.speechSynthesis.cancel();
  document.getElementById("speakBtn").innerHTML = `🔊 <span>${t("listen")}</span>`;
}

document.addEventListener("DOMContentLoaded", () => {
  renderExercise();

  document.getElementById("playBtn").addEventListener("click", () => {
    const svg = document.getElementById("figureSvg");
    isPlaying = !isPlaying;
    svg.classList.toggle("paused", !isPlaying);
    document.getElementById("playBtn").innerHTML = isPlaying
      ? `⏸ <span>${t("pause")}</span>`
      : `▶ <span>${t("play")}</span>`;
  });

  document.getElementById("speakBtn").addEventListener("click", () => {
    if (!("speechSynthesis" in window)) {
      alert(
        getLang() === "ar"
          ? "المتصفح لا يدعم الاستماع الصوتي."
          : "This browser doesn't support voice narration."
      );
      return;
    }
    const synth = window.speechSynthesis;
    if (synth.speaking) {
      synth.cancel();
      document.getElementById("speakBtn").innerHTML = `🔊 <span>${t("listen")}</span>`;
      return;
    }
    const lang = getLang();
    const ex = currentExercise;
    const text = ex.name[lang] + ". " + ex.steps[lang].join(". ");
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === "ar" ? "ar-SA" : "en-US";
    utter.rate = 0.95;
    utter.onend = () => {
      document.getElementById("speakBtn").innerHTML = `🔊 <span>${t("listen")}</span>`;
    };
    document.getElementById("speakBtn").innerHTML = `⏹ <span>${t("stop")}</span>`;
    synth.speak(utter);
  });
});
