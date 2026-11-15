const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function setClassic(page) {
  const buttons = document.querySelectorAll(".classic [data-page]");
  buttons.forEach((button) => {
    const active = Number(button.dataset.page) === page;
    button.classList.toggle("selected", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  document.querySelectorAll(".classic [data-step]").forEach((button) => {
    button.disabled = (page === 1 && button.dataset.step === "-1") ||
      (page === 12 && button.dataset.step === "1");
  });
}
let classicPage = 2;
document.querySelector(".classic").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  classicPage = button.dataset.page ? Number(button.dataset.page) :
    clamp(classicPage + Number(button.dataset.step), 1, 12);
  setClassic(classicPage);
});

let minimalPage = 1;
const minimal = document.querySelector(".minimal");
function updateMinimal() {
  minimal.querySelector(".page-readout").textContent = `Page ${minimalPage} of 12`;
  minimal.querySelector('[data-step="-1"]').disabled = minimalPage === 1;
  minimal.querySelector('[data-step="1"]').disabled = minimalPage === 12;
}
minimal.addEventListener("click", (event) => {
  const button = event.target.closest("[data-step]");
  if (!button) return;
  minimalPage = clamp(minimalPage + Number(button.dataset.step), 1, 12);
  updateMinimal();
});

let dotPage = 1;
document.querySelector(".dots").addEventListener("click", (event) => {
  const button = event.target.closest("[data-page]");
  if (!button) return;
  dotPage = Number(button.dataset.page);
  document.querySelectorAll(".dots button").forEach((dot, i) => {
    dot.classList.toggle("active", i + 1 === dotPage);
  });
});

document.querySelector(".segmented").addEventListener("click", (event) => {
  const button = event.target.closest("[data-page]");
  if (!button) return;
  document.querySelectorAll(".segmented button").forEach((item) =>
    item.classList.toggle("selected", item === button));
});

let loaded = 20;
const loadButton = document.querySelector(".load-button");
loadButton.addEventListener("click", () => {
  loaded = Math.min(100, loaded + 20);
  document.querySelector(".load-count").textContent = `${loaded} of 100 loaded`;
  document.querySelector(".load-track span").style.width = `${loaded}%`;
  if (loaded === 100) {
    loadButton.textContent = "All results loaded ✓";
    loadButton.disabled = true;
  }
});

const jumpInput = document.querySelector(".jump input");
function updateJump() { jumpInput.value = clamp(Number(jumpInput.value) || 1, 1, 12); }
document.querySelector(".jump").addEventListener("click", (event) => {
  const button = event.target.closest("[data-step]");
  if (!button) return;
  jumpInput.value = clamp(Number(jumpInput.value) + Number(button.dataset.step), 1, 12);
});
jumpInput.addEventListener("change", updateJump);
jumpInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") { updateJump(); jumpInput.blur(); }
});

let progressStep = 1;
const progress = document.querySelector(".progress");
function updateProgress() {
  progress.querySelector(".progress-track span").style.width = `${progressStep / 12 * 100}%`;
  progress.querySelector(".progress-controls span").textContent = `Step ${progressStep} of 12`;
  progress.querySelector('[data-step="-1"]').disabled = progressStep === 1;
  progress.querySelector('[data-step="1"]').disabled = progressStep === 12;
}
progress.addEventListener("click", (event) => {
  const button = event.target.closest("[data-step]");
  if (!button) return;
  progressStep = clamp(progressStep + Number(button.dataset.step), 1, 12);
  updateProgress();
});

document.querySelector(".squares").addEventListener("click", (event) => {
  const button = event.target.closest("[data-page]");
  if (!button) return;
  document.querySelectorAll(".squares button").forEach((item) =>
    item.classList.toggle("selected", item === button));
});
document.querySelector(".underlined").addEventListener("click", (event) => {
  const button = event.target.closest("[data-page]");
  if (!button) return;
  document.querySelectorAll(".underlined button").forEach((item) =>
    item.classList.toggle("active", item === button));
});

let currentStep = 0;
const steps = [...document.querySelectorAll(".stepper .step")];
function updateStepper() {
  steps.forEach((step, index) => {
    step.classList.toggle("active", index === currentStep);
    step.classList.toggle("done", index < currentStep);
    step.querySelector("i").textContent = index < currentStep ? "✓" : String(index + 1);
  });
}
document.querySelector(".stepper").addEventListener("click", (event) => {
  const step = event.target.closest(".step");
  if (!step) return;
  currentStep = Number(step.dataset.stepIndex);
  updateStepper();
});

document.getElementById("reset").addEventListener("click", () => {
  classicPage = 2; setClassic(classicPage);
  minimalPage = 1; updateMinimal();
  dotPage = 1;
  document.querySelectorAll(".dots button").forEach((dot, i) => dot.classList.toggle("active", i === 0));
  document.querySelectorAll(".segmented button").forEach((item, i) => item.classList.toggle("selected", i === 0));
  loaded = 20; document.querySelector(".load-count").textContent = "20 of 100 loaded";
  document.querySelector(".load-track span").style.width = "20%";
  loadButton.disabled = false; loadButton.textContent = "Load more results ↓";
  jumpInput.value = 1;
  progressStep = 1; updateProgress();
  document.querySelectorAll(".squares button").forEach((item, i) => item.classList.toggle("selected", i === 1));
  document.querySelectorAll(".underlined button").forEach((item, i) => item.classList.toggle("active", i === 0));
  currentStep = 0; updateStepper();
});

setClassic(classicPage);
updateMinimal();
updateJump();
updateProgress();
