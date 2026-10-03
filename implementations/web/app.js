const themeSelect = document.querySelector("#theme-select");
const chipButtons = document.querySelectorAll(".chip");
const selectionStatus = document.querySelector(".selection-note");
const tooltipExample = document.querySelector(".tooltip-example");
const helpTrigger = document.querySelector(".help-trigger");
const contrastPreference = window.matchMedia("(prefers-contrast: more)");
const darkPreference = window.matchMedia("(prefers-color-scheme: dark)");

function applyTheme(preference) {
  const theme = preference === "auto"
    ? contrastPreference.matches
      ? "high-contrast"
      : darkPreference.matches
        ? "dark"
        : "reference"
    : preference;

  document.documentElement.dataset.theme = theme;
  themeSelect.value = preference;
}

themeSelect.addEventListener("change", () => {
  applyTheme(themeSelect.value);
});

function followSystemPreference() {
  if (themeSelect.value === "auto") {
    applyTheme("auto");
  }
}

contrastPreference.addEventListener("change", followSystemPreference);
darkPreference.addEventListener("change", followSystemPreference);
applyTheme("auto");

function updateSelectionStatus() {
  const selectedTopics = [...chipButtons]
    .filter((button) => button.getAttribute("aria-pressed") === "true")
    .map((button) => button.textContent.trim());

  selectionStatus.lastElementChild.textContent = selectedTopics.length
    ? `${selectedTopics.join(", ")} selected`
    : "No topics selected";
}

chipButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.getAttribute("aria-pressed") === "true";
    button.setAttribute("aria-pressed", String(!selected));
    updateSelectionStatus();
  });
});

tooltipExample.addEventListener("pointerenter", () => {
  tooltipExample.classList.remove("is-tooltip-dismissed");
});
tooltipExample.addEventListener("pointerleave", () => tooltipExample.classList.remove("is-tooltip-dismissed"));
tooltipExample.addEventListener("focusin", () => tooltipExample.classList.remove("is-tooltip-dismissed"));

helpTrigger.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    tooltipExample.classList.add("is-tooltip-dismissed");
    helpTrigger.blur();
  }
});
