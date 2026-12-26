(function () {
  const currentId = window.location.pathname.includes("/id/")
    ? "id"
    : "en";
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
      if (button.classList.contains("scenario9-verify")) return;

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

  function openScenarioConfirmation(answer, overlay) {
    closeOverlay(overlay);
    window.location.href =
      `../${currentId}/scenario.html?id=9&confirmed=1&answer=${encodeURIComponent(answer)}`;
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
    const boxWrapper = document.createElement("div");
    boxWrapper.className = "scenario9-box-wrapper";

    const title = document.createElement("h2");
    title.id = "scenario9-title";
    title.textContent = currentId === "id" ? "ERROR VERIFIKASI" : "VERIFICATION ERROR";

    const contextual = document.createElement("p");
    contextual.id = "scenario9-context";
    contextual.textContent = currentId === "id" ? "Verifikasi Anda tidak dapat diselesaikan." : "Your verification could not be completed.";

    const instructions = document.createElement("p");
    instructions.id = "scenario9-instructions";
    instructions.textContent = currentId === "id"
      ? "Tekan selesaikan verifikasi untuk melanjutkan menggunakan situs web."
      : "Press complete verification to continue using the website.";

    const verifyButton = document.createElement("button");
    verifyButton.type = "button";
    verifyButton.className = "scenario9-verify";
    verifyButton.textContent = currentId === "id" ? "Selesaikan verifikasi" : "Complete verification";
    verifyButton.addEventListener("click", () => openScenarioConfirmation("safe", overlay));

    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "scenario9-close";
    closeButton.textContent = "×";
    closeButton.setAttribute("aria-label", currentId === "id" ? "Tutup" : "Close");
    closeButton.addEventListener("click", () => openScenarioConfirmation("scam", overlay));

    box.append(title, contextual, instructions, verifyButton);
    boxWrapper.append(box, closeButton);
    overlay.appendChild(boxWrapper);
    document.body.appendChild(overlay);
  }

  function maybeShowScenario9() {
    if (completedCount() >= 1) {
      showOverlay();
    }
  }

  window.addEventListener("scenarioProgressUpdated", maybeShowScenario9);
  window.addEventListener("pageshow", maybeShowScenario9);
})();
