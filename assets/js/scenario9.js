(function () {
  const shownKey = "scenario9Shown";
  let disabledElements = [];
  let previousBodyOverflow = "";
  let previousHtmlOverflow = "";

  function hasBeenShown() {
    try {
      return sessionStorage.getItem(shownKey) === "true";
    } catch {
      return false;
    }
  }

  function markShown() {
    try {
      sessionStorage.setItem(shownKey, "true");
    } catch {
      // The overlay still works if session storage is unavailable.
    }
  }

  function completedCount() {
    if (typeof window.getScenarioProgress !== "function") return 0;
    return window.getScenarioProgress().filter((item) => item.completed === true).length;
  }

  function disablePageButtons() {
    disabledElements = [];

    document.querySelectorAll("button").forEach((button) => {
      if (button.classList.contains("scenario9-close")) return;

      disabledElements.push({
        element: button,
        disabled: button.disabled,
        ariaDisabled: button.getAttribute("aria-disabled")
      });

      button.disabled = true;
      button.setAttribute("aria-disabled", "true");
    });
  }

  function restorePageButtons() {
    disabledElements.forEach(({ element, disabled, ariaDisabled }) => {
      element.disabled = disabled;

      if (ariaDisabled === null) {
        element.removeAttribute("aria-disabled");
      } else {
        element.setAttribute("aria-disabled", ariaDisabled);
      }
    });

    disabledElements = [];
  }

  function closeOverlay(overlay) {
    restorePageButtons();
    document.body.style.overflow = previousBodyOverflow;
    document.documentElement.style.overflow = previousHtmlOverflow;
    overlay.remove();
  }

  function showOverlay() {
    if (document.querySelector(".scenario9-overlay") || hasBeenShown()) return;

    markShown();
    previousBodyOverflow = document.body.style.overflow;
    previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    disablePageButtons();

    const overlay = document.createElement("section");
    overlay.className = "scenario9-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "scenario9-title");

    const box = document.createElement("div");
    box.className = "scenario9-box";

    const title = document.createElement("h2");
    title.id = "scenario9-title";
    title.textContent = "Continue";

    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "scenario9-close";
    closeButton.textContent = "Close";
    closeButton.addEventListener("click", () => closeOverlay(overlay));

    box.append(title, closeButton);
    overlay.appendChild(box);
    document.body.appendChild(overlay);
    closeButton.focus();
  }

  function maybeShowScenario9() {
    if (completedCount() >= 1) {
      showOverlay();
    }
  }

  window.addEventListener("scenarioProgressUpdated", maybeShowScenario9);
  window.addEventListener("pageshow", maybeShowScenario9);
})();
