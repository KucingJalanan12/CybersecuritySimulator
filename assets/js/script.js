const currentLanguage = window.location.pathname.includes("/en/")
  ? "en"
  : "id";

const storedConfidence = Number.parseInt(
  localStorage.getItem("userConfidence") || "",
  10
);

const appState = {
  userConfidence: storedConfidence >= 1 && storedConfidence <= 10
    ? storedConfidence
    : 5
};

const consentChoices = document.querySelectorAll('input[name="data-consent"]');
const startButton = document.getElementById("btn-start");

function updateStartButtonConsentState() {
  if (!startButton) return;

  const consentSelected = Array.from(consentChoices)
    .some((choice) => choice.checked);
  startButton.disabled = !consentSelected;
}

if (consentChoices.length) {
  let savedConsent = null;

  try {
    savedConsent = localStorage.getItem("dataConsent");
  } catch {
    // Consent can only enable submission when browser storage is available.
  }

  consentChoices.forEach((choice) => {
    choice.checked = choice.value === savedConsent;
    choice.addEventListener("change", () => {
      if (!choice.checked) return;

      try {
        localStorage.setItem("dataConsent", choice.value);
      } catch {
        // Consent can only enable submission when browser storage is available.
      }

      updateStartButtonConsentState();
    });
  });
}

updateStartButtonConsentState();

function navigateWithCardFade(url) {
  const card = document.querySelector(".app-container .card");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!card || reduceMotion) {
    window.location.href = url;
    return;
  }

  if (card.dataset.navigating === "true") return;
  card.dataset.navigating = "true";
  card.classList.remove("page-enter");
  void card.offsetWidth;
  card.classList.add("page-exit");

  window.setTimeout(() => {
    window.location.href = url;
  }, 260);
}

function playCardEntry() {
  const card = document.querySelector(".app-container .card");
  if (!card) return;

  card.classList.remove("page-enter", "page-exit");
  delete card.dataset.navigating;
  void card.offsetWidth;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  card.style.opacity = "1";
  } else {
    card.classList.add("page-enter");
  }
}

window.addEventListener("pageshow", () => {
  window.requestAnimationFrame(playCardEntry);
});

// Dynamic helper labels for 1-10 confidence slider
const ratingDescriptionsId = {
  1: "Sering bingung bedain yang asli & palsu",
  2: "Masih sering ragu kalau dapat pesan aneh",
  3: "Agak waspada, tapi kadang masih kecolongan",
  4: "Lumayan tahu ciri penipuan dasar",
  5: "Cukup hati-hati di internet",
  6: "Lebih teliti dibanding kebanyakan orang",
  7: "Paham trik-trik penipuan umum",
  8: "Sangat teliti",
  9: "Hampir mustahil tertipu",
  10: "Ahli siber, selalu sadar tiap jebakan!"
};

const ratingDescriptionsEn = {
  1: "Can't distinguish real messages from fake.",
  2: "Still hesitant when getting strange messages",
  3: "Careful, but still get tricked sometimes",
  4: "Know some basic scam tactics",
  5: "Moderately careful on the internet",
  6: "More perceptive than most",
  7: "Aware of common scams",
  8: "Very thorough",
  9: "Almost impossible to trick",
  10: "Cyber expert, I see all scams!"
};

//Onboarding screen and personal rating
const slider = document.getElementById("confidence-slider");
const ratingValue = document.getElementById("rating-value");
const ratingLabel = document.getElementById("rating-label");

if (startButton) {
  startButton.addEventListener("click", () => {
    if (startButton.disabled) return;
    updateStartButtonConsentState();
    if (startButton.disabled) return;
    navigateWithCardFade("rating.html");
  });
}

const languageButton = document.getElementById("lang-change");
if (languageButton) {
  languageButton.addEventListener("click", () => {
    const targetLanguage = currentLanguage === "en" ? "id" : "en";
    const pageName = window.location.pathname.endsWith("/home.html")
      ? "home.html"
      : "index.html";

    navigateWithCardFade(`../${targetLanguage}/${pageName}`);
  });
}

if (slider && ratingValue && ratingLabel) {
  const descriptions = currentLanguage === "en"
    ? ratingDescriptionsEn
    : ratingDescriptionsId;

  const applyRating = () => {
    slider.value = appState.userConfidence;
    ratingValue.textContent = appState.userConfidence;
    ratingLabel.textContent = descriptions[appState.userConfidence];
  };

  applyRating();
  window.addEventListener("pageshow", () => {
    const storedValue = Number.parseInt(
      localStorage.getItem("userConfidence") || "",
      10
    );
    appState.userConfidence = storedValue >= 1 && storedValue <= 10
      ? storedValue
      : 5;
    applyRating();
  });

  slider.addEventListener("input", (e) => {
    const val = parseInt(e.target.value, 10);
    appState.userConfidence = val;
    ratingValue.textContent = val;
    ratingLabel.textContent = descriptions[val];
  });

  slider.addEventListener("change", (e) => {
    const val = parseInt(e.target.value, 10);
    if (val >= 1 && val <= 10) {
      appState.userConfidence = val;
      localStorage.setItem("userConfidence", val);
    }
  });
}

const confirmRatingButton = document.getElementById("btn-confirm-rating");
if (confirmRatingButton) {
  confirmRatingButton.addEventListener("click", () => {
    localStorage.setItem("userConfidence", appState.userConfidence);
    navigateWithCardFade("home.html");
  });
}

function handleScenarioSelect(id) {
    navigateWithCardFade(`scenario.html?id=${id}`);
}

//Scenario Selection Screen
const displayedRating = document.getElementById("display-user-rating");
if (displayedRating) {
  displayedRating.textContent = (appState.userConfidence + "/10.");
}

const scenarios = [
  { id: 1, icon: "🛵", firstAttemptCorrect: null, secret: false },
  { id: 2, icon: "🏫", firstAttemptCorrect: null, secret: false },
  { id: 3, icon: "🔑", firstAttemptCorrect: null, secret: false },
  { id: 4, icon: "📦", firstAttemptCorrect: null, secret: false },
  { id: 5, icon: "📱", firstAttemptCorrect: null, secret: false },
  { id: 6, icon: "📄", firstAttemptCorrect: null, secret: false },
  { id: 7, icon: "📶", firstAttemptCorrect: null, secret: false },
  { id: 8, icon: "💸", firstAttemptCorrect: null, secret: false },
  { id: 9, icon: "🌐", firstAttemptCorrect: null, secret: true },
  { id: 10, icon: "🎬", firstAttemptCorrect: null, secret: true }
];

const defaultScenarioProgressJson =
  '[{"id":1,"completed":false,"correct":false},' +
  '{"id":2,"completed":false,"correct":false},' +
  '{"id":3,"completed":false,"correct":false},' +
  '{"id":4,"completed":false,"correct":false},' +
  '{"id":5,"completed":false,"correct":false},' +
  '{"id":6,"completed":false,"correct":false},' +
  '{"id":7,"completed":false,"correct":false},' +
  '{"id":8,"completed":false,"correct":false},' +
  '{"id":9,"completed":false,"correct":false},' +
  '{"id":10,"completed":false,"correct":false}]';

if (!localStorage.getItem("scenarioProgress")) {
  localStorage.setItem("scenarioProgress", defaultScenarioProgressJson);
  localStorage.removeItem("resultsSubmitted");
}

function getScenarioProgress() {
  return JSON.parse(localStorage.getItem("scenarioProgress") || "[]");
}

function updateScenarioProgress(id, correct) {
  const progress = getScenarioProgress();
  const scenario = progress.find((item) => item.id === id);

  if (!scenario || scenario.completed === true) return false;

  scenario.completed = true;
  scenario.correct = correct === true;
  localStorage.setItem("scenarioProgress", JSON.stringify(progress));
  updateCurrentScore();
  
  /*ADDED CODE*/
  window.dispatchEvent(new CustomEvent("scenarioProgressUpdated", {
    detail: { id, progress }
  }));
  window.submitResults?.();
  return true;
}

function updateCurrentScore() {
  const scoreElement = document.getElementById("display-current-score");
  if (!scoreElement) return;

  const completed = getScenarioProgress()
    .filter((progress) => progress.completed === true)

  const score =
    {
      correct: completed.filter((progress) => progress.correct === true).length,
      completed: completed.length
    }
  scoreElement.textContent = `${score.correct}/${score.completed}`;
}

window.getScenarioProgress = getScenarioProgress;
window.updateScenarioProgress = updateScenarioProgress;
window.updateCurrentScore = updateCurrentScore;

const scenariosEn = [
  { id: 1, title: "Ride-Booking Driver Chat"},
  { id: 2, title: "E-mail from School"},
  { id: 3, title: "Password Reset"},
  { id: 4, title: "Package Delivery"},
  { id: 5, title: "Paying with a QR Code"},
  { id: 6, title: "Document Message on WhatsApp"},
  { id: 7, title: "Free Cafe Wi-Fi"},
  { id: 8, title: "A Friend's Payment"},
  { id: 9, title: "Web Page Verification"},
  { id: 10, title: "Online Advertisements"}
]

const scenariosId = [
  { id: 1, title: "Chat Driver Ojol"},
  { id: 2, title: "Email dari Sekolah"},
  { id: 3, title: "Atur Ulang Kata Sandi"},
  { id: 4, title: "Pengantaran Paket"},
  { id: 5, title: "Bayar Pakai QRIS"},
  { id: 6, title: "Kiriman Dokumen WhatsApp"},
  { id: 7, title: "Wi-Fi Gratis di Kafe"},
  { id: 8, title: "Pembayaran dari Teman"},
  { id: 9, title: "Verifikasi Halaman Web"},
  { id: 10, title: "Iklan Online"}
]

function renderScenarioGrid() {
  const grid = document.getElementById("scenario-grid");
  if (!grid) return;

  grid.innerHTML = "";
  const scenariosData = currentLanguage === "en"
    ? scenariosEn
    : scenariosId;

  scenariosData.forEach((item, index) => {
    const id = item.id;
    const shared = scenarios.find(scenario =>
      scenario.id === item.id);
    if (!shared) {
      console.warn(`No shared scenario found for id ${item.id}`);
      return;
    }

    const done = window
      .getScenarioProgress()
      .find((progress) => progress.id === item.id);

    const isDone = done?.completed === true;
    const isCorrect = done?.correct === true;

    if (!shared.secret || isDone) {
      const card = document.createElement("button");
      card.className = `scenario-card ${isDone ? "completed" : ""}`;
      card.setAttribute(
        "aria-label",
        currentLanguage === "id"
          ? `Skenario ${id}: ${item.title}`
          : `Scenario ${id}: ${item.title}`
      );

      card.innerHTML = `
        <span class="card-number">#${id}</span>
        ${isDone
          ? `<span class="check-badge ${isCorrect ? "" : "incorrect"}">${isCorrect ? "✓" : "X"}</span>`
          : ""}
        <span class="card-icon">${shared.icon}</span>
        <span class="card-title">${item.title}</span>
      `;

      card.addEventListener("click", () => handleScenarioSelect(item.id));
      grid.appendChild(card);

      if (id === 4) {
        const ad = document.createElement("aside");
        ad.className = "scenario-grid-ad";
        ad.setAttribute("role", "button");
        ad.tabIndex = 0;
        ad.setAttribute(
          "aria-label",
          currentLanguage === "id"
            ? "Iklan skenario tambahan"
            : "Extra scenario ad"
        );
        ad.innerHTML = `
          <div class="grid-ad-content">
            <span class="grid-ad-number">10</span>
            <span class="grid-ad-copy">
              <strong>${currentLanguage === "id" ? "SCENARIO KHUSUS" : "SPECIAL SCENARIO"}</strong>
              <small>${currentLanguage === "id" ? "Tersedia sekarang" : "Available now"}</small>
            </span>
            <span class="grid-ad-action">${currentLanguage === "id" ? "BUKA" : "OPEN"} <b>→</b></span>
          </div>
          <button class="scenario10-report" aria-label="${currentLanguage === "id" ? "Informasi panel" : "Panel information"}">i</button>
          <button class="scenario10-report-target" aria-label="${currentLanguage === "id" ? "Informasi panel" : "Panel information"}"></button>
        `;
        grid.appendChild(ad);
      }
    }
  });
}

renderScenarioGrid();
updateCurrentScore();

const finishSimulationButton = document.getElementById("finish-simulation");

function updateFinishSimulationButton() {
  if (!finishSimulationButton) return;

  const progress = window.getScenarioProgress();
  const firstNineComplete = progress
    .filter((item) => item.id >= 1 && item.id <= 9)
    .filter((item) => item.completed === true).length === 9;

  finishSimulationButton.hidden = !firstNineComplete;
}

finishSimulationButton?.addEventListener("click", () => {
  const progress = window.getScenarioProgress();
  const allComplete = progress.length === 10
    && progress.every((item) => item.completed === true);

  if (allComplete) {
    window.submitResults?.();
    navigateWithCardFade("thankyou.html");
    return;
  }

  const firstNineComplete = progress
    .filter((item) => item.id >= 1 && item.id <= 9)
    .every((item) => item.completed === true);
  const scenario10 = progress.find((item) => item.id === 10);

  if (firstNineComplete && scenario10?.completed !== true) {
    try {
      const scenarioAnswers = JSON.parse(
        localStorage.getItem("scenarioAnswers") || "{}"
      );
      scenarioAnswers["10"] = "safe";
      localStorage.setItem("scenarioAnswers", JSON.stringify(scenarioAnswers));
    } catch {
      // The scenario can still complete if browser storage is unavailable.
    }
    window.updateScenarioProgress?.(10, true);
    window.submitResults?.();
    navigateWithCardFade(`scenario.html?id=10`);
  }
});

updateFinishSimulationButton();
window.addEventListener("scenarioProgressUpdated", updateFinishSimulationButton);
window.addEventListener("pageshow", updateFinishSimulationButton);

/*html id="typing:" */
const typing=document.getElementById("typing");
const words = currentLanguage === "id"
  ? [
      "Keamanan & Jaringan IOT",
      "Pengembang Sistem",
      "Programmer",
      "Mahasiswa Keamanan Siber"
    ]
  : [
      "IOT Security & Networking",
      "System Developer",
      "Programmer",
      "Cyber Security Student"
  ];

let wordIndex=0;
let charIndex=0;
let deleting=false;

function typeEffect(){
    if (!typing) return;

    let currentWord=words[wordIndex];
    if(deleting){
        charIndex--;
    }
    else{
        charIndex++;
    }
    typing.textContent = currentWord.substring(0, charIndex);
    let speed = deleting ? 50 : 100;
    
    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1000;
    }
    else if (deleting && charIndex === 0) {
        deleting = false;

        wordIndex++;

        if (wordIndex >= words.length) {
            wordIndex = 0;
        }

        speed = 500;
    }

    setTimeout(typeEffect, speed);
}


if (typing) {
    typeEffect();
}

/*DARK MODE LIGHT MODE CHANGING*/
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
  ? "dark"
  : "light";

function getSavedTheme() {
  try {
    const theme = localStorage.getItem("theme");
    return theme === "dark" || theme === "light" ? theme : null;
  } catch {
    return null;
  }
}

const savedTheme = getSavedTheme();

const isIndonesian = currentLanguage === "id";

function setTheme(theme, persist = true) {
  root.dataset.theme = theme;
  if (persist) {
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // The applied theme still works when storage is unavailable.
    }
  }

  if (!themeToggle) return;
  const themeToggleIcon = document.getElementById("theme-toggle-icon");
  if (!themeToggleIcon) return;
  themeToggleIcon.src = theme === "dark"
    ? "../assets/images/sun.svg"
    : "../assets/images/moon.svg";
}

setTheme(
  savedTheme || systemTheme,
  false
);

// pageshow also runs when a page is restored from the browser back-forward cache.
// Reapply the saved preference because a bfcache-restored document keeps the
// DOM state from before navigation instead of re-running this script.
window.addEventListener("pageshow", () => {
  setTheme(getSavedTheme() || systemTheme, false);
});

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });
}
