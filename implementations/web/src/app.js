import "@toutpt/lumen-web-themes/themes.css";
import "./styles.css";
const themeSelect = document.querySelector("#theme-select");
const chipButtons = document.querySelectorAll(".chip");
const selectionStatus = document.querySelector(".selection-note");
const tooltipExample = document.querySelector(".tooltip-example");
const helpTrigger = document.querySelector(".help-trigger");
const contrastPreference = window.matchMedia("(prefers-contrast: more)");
const darkPreference = window.matchMedia("(prefers-color-scheme: dark)");

function applyTheme(preference) {
  const theme =
    preference === "auto"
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
tooltipExample.addEventListener("pointerleave", () =>
  tooltipExample.classList.remove("is-tooltip-dismissed"),
);
tooltipExample.addEventListener("focusin", () =>
  tooltipExample.classList.remove("is-tooltip-dismissed"),
);

helpTrigger.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    tooltipExample.classList.add("is-tooltip-dismissed");
    helpTrigger.blur();
  }
});

document.querySelectorAll("[data-dialog-open]").forEach((trigger) => {
  const dialog = document.getElementById(trigger.dataset.dialogOpen);

  trigger.addEventListener("click", () => {
    if (!dialog.open) {
      dialog.showModal();
    }
  });
});

const tabList = document.querySelector('[role="tablist"]');
const tabs = [...tabList.querySelectorAll('[role="tab"]')];

function activateTab(tab, moveFocus = false) {
  tabs.forEach((item) => {
    const selected = item === tab;
    item.setAttribute("aria-selected", String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute("aria-controls")).hidden =
      !selected;
  });

  if (moveFocus) {
    tab.focus();
  }
}

tabList.addEventListener("click", (event) => {
  const tab = event.target.closest('[role="tab"]');
  if (tab) {
    activateTab(tab);
  }
});

tabList.addEventListener("keydown", (event) => {
  const currentTab = event.target.closest('[role="tab"]');
  if (!currentTab) {
    return;
  }

  const currentIndex = tabs.indexOf(currentTab);
  const rtl = getComputedStyle(tabList).direction === "rtl";
  const nextKey = rtl ? "ArrowLeft" : "ArrowRight";
  const previousKey = rtl ? "ArrowRight" : "ArrowLeft";
  let nextIndex;

  if (event.key === nextKey) {
    nextIndex = (currentIndex + 1) % tabs.length;
  } else if (event.key === previousKey) {
    nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
  } else if (event.key === "Home") {
    nextIndex = 0;
  } else if (event.key === "End") {
    nextIndex = tabs.length - 1;
  } else {
    return;
  }

  event.preventDefault();
  activateTab(tabs[nextIndex], true);
});

const pagination = document.querySelector(".pagination");
const pageButtons = [...pagination.querySelectorAll("[data-page]")];
const previousPage = pagination.querySelector("[data-page-previous]");
const nextPage = pagination.querySelector("[data-page-next]");
const paginationStatus = document.querySelector(".pagination-status");

function selectPage(page) {
  pageButtons.forEach((button) => {
    if (Number(button.dataset.page) === page) {
      button.setAttribute("aria-current", "page");
    } else {
      button.removeAttribute("aria-current");
    }
  });

  previousPage.disabled = page === 1;
  nextPage.disabled = page === pageButtons.length;
  paginationStatus.textContent = `Page ${page} of ${pageButtons.length}`;
}

pagination.addEventListener("click", (event) => {
  const pageButton = event.target.closest("[data-page]");
  const currentPage = Number(
    pagination.querySelector('[aria-current="page"]').dataset.page,
  );

  if (pageButton) {
    selectPage(Number(pageButton.dataset.page));
  } else if (event.target.closest("[data-page-previous]") && currentPage > 1) {
    selectPage(currentPage - 1);
  } else if (
    event.target.closest("[data-page-next]") &&
    currentPage < pageButtons.length
  ) {
    selectPage(currentPage + 1);
  }
});

const accordionList = document.querySelector(".accordion-list");
if (accordionList) {
  const accordionItems = [...accordionList.querySelectorAll(".accordion-item")];

  function syncExpandedState(item) {
    const header = item.querySelector(".accordion-header");
    const isOpen = item.open;
    header.setAttribute("aria-expanded", String(isOpen));
  }

  function handleAccordionClick(event) {
    const header = event.target.closest(".accordion-header");
    if (!header) {
      return;
    }

    const item = header.closest(".accordion-item");
    if (item.hasAttribute("disabled") || item.hasAttribute("aria-disabled")) {
      event.preventDefault();
      return;
    }
  }

  function handleAccordionKeydown(event) {
    const header = event.target.closest(".accordion-header");
    if (!header) {
      return;
    }

    const item = header.closest(".accordion-item");
    if (item.hasAttribute("disabled") || item.hasAttribute("aria-disabled")) {
      return;
    }

    const currentIndex = accordionItems.indexOf(item);
    const rtl = getComputedStyle(accordionList).direction === "rtl";
    const isExpanded = item.open;
    let nextIndex;

    if (event.key === "Escape" && isExpanded) {
      event.preventDefault();
      item.open = false;
      syncExpandedState(item);
      header.focus();
    } else if (event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % accordionItems.length;
    } else if (event.key === "ArrowUp") {
      nextIndex =
        (currentIndex - 1 + accordionItems.length) % accordionItems.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = accordionItems.length - 1;
    } else {
      return;
    }

    if (nextIndex !== undefined) {
      event.preventDefault();
      const nextItem = accordionItems[nextIndex];
      const nextHeader = nextItem.querySelector(".accordion-header");
      nextHeader.focus();
    }
  }

  accordionItems.forEach((item) => {
    const header = item.querySelector(".accordion-header");
    item.addEventListener("toggle", () => syncExpandedState(item));
    item.addEventListener("click", handleAccordionClick);
    if (header) {
      header.addEventListener("keydown", handleAccordionKeydown);
      header.setAttribute("tabindex", "0");
      header.setAttribute("role", "button");
      syncExpandedState(item);
    }
  });
}
