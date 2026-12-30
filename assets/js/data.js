const SHEET_URL = "https://script.google.com/macros/s/AKfycbxSd4Kumy2OX85Mvgpy0JT8iQcsrGKqUiIVbPEhd8UYmKQvHOaG0y0ejAgLGMgXsf-yFg/exec";

function submitResults() {
  // Data is sent only when the visitor has explicitly given consent.
  try {
    if (localStorage.getItem("dataConsent") !== "yes") return;
  } catch {
    return;
  }

  // read storage directly: appState uses 5 if there's no rating
  const selfRating = Number(localStorage.getItem("userConfidence"));
  const progress = window.getScenarioProgress();
  const allDone = progress.every((item) => item.completed === true);
  if (!selfRating || !allDone) return;

  try {
    if (localStorage.getItem("resultsSubmitted") === "yes") return;
  } catch {
    return;
  }

  const realScoreOutOf10 = progress.filter((item) => item.correct === true).length;

  try {
    localStorage.setItem("resultsSubmitted", "yes");
  } catch {
    // Submission can still proceed if storage is unavailable.
  }

  fetch(SHEET_URL, {
    method: "POST",
    mode: "no-cors",
    keepalive: true,
    body: JSON.stringify({
      sessionId: crypto.randomUUID(),
      selfRating: selfRating,
      score: realScoreOutOf10 // "score" matches d.score in Apps Script
    })
  }).catch(() => {
    console.error("Could not submit simulation results.");
  });
}

window.submitResults = submitResults;