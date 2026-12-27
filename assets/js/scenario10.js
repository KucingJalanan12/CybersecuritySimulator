(function () {
  const openButtons = document.querySelectorAll(".scenario10-report-target, .scenario10-report");
  if (!openButtons.length) return;
  const panels = document.querySelectorAll(".home-edge-panel");

  const copy = document.documentElement.lang === "id"
    ? {
        title: "Informasi panel",
        message: "Laporkan panel ini jika isinya mencurigakan atau tidak pantas.",
        report: "Laporkan"
      }
    : {
        title: "Panel information",
        message: "Report this panel if its content is suspicious or inappropriate.",
        report: "Report"
      };

  const box = document.createElement("section");
  box.className = "scenario10-info-box";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-labelledby", "scenario10-info-title");
  box.hidden = true;

  const title = document.createElement("h2");
  title.id = "scenario10-info-title";
  title.textContent = copy.title;

  const message = document.createElement("p");
  message.textContent = copy.message;

  const reportButton = document.createElement("button");
  reportButton.type = "button";
  reportButton.className = "scenario10-info-report";
  reportButton.textContent = copy.report;

  box.append(title, message, reportButton);
  document.body.appendChild(box);

  let activeButton = null;

  function closeInfo() {
    box.hidden = true;
  }

  function positionInfo(button) {
    const buttonRect = button.getBoundingClientRect();
    const gap = 8;
    const viewportInset = 8;
    const knownWidth = 320;
    const viewportWidth = window.innerWidth;
    let left = buttonRect.left - knownWidth - gap;

    if (left < viewportInset) {
      left = buttonRect.right + gap;
    }

    if (left + knownWidth > viewportWidth - viewportInset) {
      left = viewportWidth - knownWidth - viewportInset;
    }

    box.style.left = `${left}px`;
    box.style.top = `${buttonRect.bottom + gap}px`;
  }

  openButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      activeButton = button;
      box.hidden = false;
      positionInfo(button);
    });
  });

  panels.forEach((panel) => {
    panel.addEventListener("click", (event) => {
      if (event.target.closest(".scenario10-report-target, .scenario10-report")) return;
      panel.dispatchEvent(new CustomEvent("scenario10-panel-click", { bubbles: false }));
    });

    panel.addEventListener("keydown", (event) => {
      if (event.target !== panel) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        panel.dispatchEvent(new CustomEvent("scenario10-panel-click", { bubbles: false }));
      }
    });
  });

  document.addEventListener("click", (event) => {
    if (
      event.target instanceof Element &&
      event.target.closest(".scenario10-report-target, .scenario10-report")
    ) {
      return;
    }

    if (!box.contains(event.target)) {
      closeInfo();
    }
  });

  reportButton.addEventListener("click", () => {
    if (activeButton) {
      activeButton.dataset.reported = "true";
      activeButton.setAttribute("aria-label", copy.report);
    }
    closeInfo();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !box.hidden) closeInfo();
  });
})();
