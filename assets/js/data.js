const SHEET_URL = "https://script.google.com/macros/s/AKfycbxSd4Kumy2OX85Mvgpy0JT8iQcsrGKqUiIVbPEhd8UYmKQvHOaG0y0ejAgLGMgXsf-yFg/exec";

function submitResults() {
  // Data is sent only when the visitor has explicitly given consent.
  try {
    if (localStorage.getItem("dataConsent") !== "yes") return;
  } catch {
    return;
  }

  // only the first finished attempt on this browser is sent
  // if (localStorage.getItem("resultsSubmitted")) return;

  // read storage directly: appState uses 5 if there's no rating
  const selfRating = Number(localStorage.getItem("userConfidence"));
  const progress = window.getScenarioProgress();
  const allDone = progress.every((item) => item.completed === true);
  if (!selfRating || !allDone) return;

  const realScoreOutOf10 = progress.filter((item) => item.correct === true).length;

  localStorage.setItem("resultsSubmitted", "yes");

  fetch(SHEET_URL, {
    method: "POST",
    mode: "no-cors",
    keepalive: true,
    body: JSON.stringify({
      sessionId: crypto.randomUUID(),
      selfRating: selfRating,
      score: realScoreOutOf10 // "score" matches d.score in Apps Script
    })
  }).catch(() => localStorage.removeItem("resultsSubmitted"));
}

window.submitResults = submitResults;