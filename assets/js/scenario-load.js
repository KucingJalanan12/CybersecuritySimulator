import { scenarios } from "./scenarios.js";
import { renderWhatsApp } from "./templates/whatsapp.js";
import { renderEmail } from "./templates/email.js";
import { renderQris } from "./templates/qris.js";
import { renderWifi } from "./templates/wifi.js";

const templateContainer = document.getElementById("scenario-template");
const decision = document.getElementById("decision");
const result = document.getElementById("result");
const scenarioTitle = document.getElementById("scenario-title");
const scenarioSetup = document.getElementById("scenario-setup");
const scenarioPrompt = document.getElementById("scenario-prompt");
const pageLanguage = window.location.pathname.includes("/en/")
	? "en"
	: "id";

const scenarioId =
	Number(new URLSearchParams(window.location.search).get("id") || 1);
const scenario = scenarios.find((item) => item.id === scenarioId);
const scenarioAnswersKey = "scenarioAnswers";

function getStoredScenarioAnswers() {
	try {
		return JSON.parse(localStorage.getItem(scenarioAnswersKey) || "{}");
	} catch {
		return {};
	}
}

function storeScenarioAnswer(answer) {
	const answers = getStoredScenarioAnswers();
	answers[String(scenarioId)] = answer;
	localStorage.setItem(scenarioAnswersKey, JSON.stringify(answers));
}

function completeScenarioAnswer(selectedIsScam, isCorrect) {
	storeScenarioAnswer(selectedIsScam ? "scam" : "safe");
	decision.querySelectorAll("[data-answer]").forEach((answerButton) => {
		answerButton.disabled = true;
		answerButton.setAttribute("aria-disabled", "true");
		answerButton.id = "answer-disabled";
	});

	if (typeof window.updateScenarioProgress !== "function") {
		console.error("updateScenarioProgress is not available.");
		return;
	}

	const progress = window.getScenarioProgress().find((item) => item.id === scenarioId);
	if (progress && progress.completed !== true) {
		window.updateScenarioProgress(scenarioId, isCorrect);
	}

	const updatedProgress = window.getScenarioProgress().find((item) => item.id === scenarioId);
	if (updatedProgress?.completed === true) {
		if (scenarioId === 9) {
			try {
				sessionStorage.setItem("scenario9Shown", "true");
			} catch {
				// Progress can still complete if session storage is unavailable.
			}
		}
		document.getElementById("explanation-screen")
			&& window.openExplanationScreen?.();
	}
}

function resultText(selectedIsScam) {
	return selectedIsScam
		? pageLanguage === "id"
			? "Tandai skenario ini sebagai <b>Penipuan?</b>"
			: "Mark this scenario as a <b>Scam?</b>"
		: pageLanguage === "id"
			? "Tandai skenario ini sebagai <b>Aman?</b>"
			: "Mark this scenario as <b>Safe?</b>";
}

function addConfirmButton(selectedIsScam, isCorrect, disabled = false) {
	result.innerHTML = resultText(selectedIsScam);

	const confirmBox = document.createElement("div");
	const confirmButton = document.createElement("button");
	confirmBox.appendChild(confirmButton);

	confirmBox.id = "confirm-answer-box";

	confirmButton.type = "button";
	confirmButton.id = "confirm-answer";
	confirmButton.className = "confirm-answer";
	confirmButton.textContent = pageLanguage === "id" ? "Konfirmasi" : "Confirm";
	confirmButton.disabled = disabled;

	if (!disabled) {
		confirmButton.addEventListener("click", () => {
			completeScenarioAnswer(selectedIsScam, isCorrect);
			confirmButton.disabled = true;
		});
	}

	result.append(document.createElement("br"), confirmBox);
	result.hidden = false;
}

function restoreCompletedScenario() {
	const progress = window.getScenarioProgress?.().find((item) => item.id === scenarioId);
	if (progress?.completed !== true) return;

	decision.querySelectorAll("[data-answer]").forEach((answerButton) => {
		answerButton.disabled = true;
		answerButton.setAttribute("aria-disabled", "true");
		answerButton.id = "answer-disabled";
	});

	const storedAnswer = getStoredScenarioAnswers()[String(scenarioId)];
	let selectedIsScam;

	if (storedAnswer === "scam" || storedAnswer === "safe") {
		selectedIsScam = storedAnswer === "scam";
	} else {
		selectedIsScam = progress.correct === true
			? scenario.isScam
			: !scenario.isScam;
	}

	addConfirmButton(selectedIsScam, selectedIsScam === scenario.isScam, true);
}

async function loadTemplate(templateName) {
	if (!templateName) {
		templateContainer.innerHTML = "";
		return;
	}

	const response = await fetch(`../assets/templates/${templateName}.html`);
	if (!response.ok) {
		throw new Error(
			pageLanguage === "id"
				? `Tidak dapat memuat templat ${templateName}`
				: `Could not load ${templateName} template`
		);
	}
	templateContainer.innerHTML = await response.text();
}

if (!scenario) {
	templateContainer.textContent =
		pageLanguage === "id" ? "Skenario tidak ditemukan." : "Scenario not found.";
	decision.hidden = true;
} else {
	const currentLanguage = window.location.pathname.includes("/en/")
		? "en"
		: "id";
	const englishContent = scenario.content.en || {};
	const languageContent = scenario.content[currentLanguage] || {};
	const localizedContent = { ...englishContent, ...languageContent };

	Object.keys(englishContent).forEach((key) => {
		const englishValue = englishContent[key];
		const localizedValue = languageContent[key];

		if (Array.isArray(englishValue)) {
			localizedContent[key] =
				Array.isArray(localizedValue) && localizedValue.length
					? localizedValue
					: englishValue;
		} else if (
			typeof englishValue === "object" &&
			englishValue !== null &&
			!Array.isArray(englishValue)
		) {
			const mergedObject = { ...englishValue, ...(
				typeof localizedValue === "object" && localizedValue !== null
					? localizedValue
					: {}
			) };
			Object.keys(englishValue).forEach((nestedKey) => {
				if (
					(typeof mergedObject[nestedKey] !== "string" ||
						!mergedObject[nestedKey].trim()) &&
					englishValue[nestedKey] != null
				) {
					mergedObject[nestedKey] = englishValue[nestedKey];
				}
			});
			localizedContent[key] = mergedObject;
		} else if (
			typeof englishValue === "string" &&
			(typeof localizedValue !== "string" || !localizedValue.trim())
		) {
			localizedContent[key] = englishValue;
		} else if (
			typeof englishValue === "number" &&
			(typeof localizedValue !== "number" || !Number.isFinite(localizedValue))
		) {
			localizedContent[key] = englishValue;
		} else if (
			typeof englishValue === "boolean" &&
			typeof localizedValue !== "boolean"
		) {
			localizedContent[key] = englishValue;
		}
	});

	scenarioTitle.textContent =
		localizedContent.title || englishContent.title || "";
	scenarioSetup.textContent =
		localizedContent.setup || englishContent.setup || "";
	scenarioPrompt.textContent =
		localizedContent.prompt || englishContent.prompt || "";
	loadTemplate(scenario.template)
		.then(() => {
			if (!scenario.template) return;
			if (scenario.template === "email") {
				renderEmail(templateContainer, localizedContent);
				return;
			}
			else if (scenario.template === "qris") {
				renderQris(templateContainer, localizedContent);
				return;
			}
			else if (scenario.template === "wifi") {
				renderWifi(templateContainer, localizedContent);
				return;
			}
			renderWhatsApp(templateContainer, localizedContent);
		})
		.catch((error) => {
			templateContainer.textContent = error.message;
		});

	const handoffParams = new URLSearchParams(window.location.search);
	if (handoffParams.get("confirmed") === "1") {
		const handoffAnswer = handoffParams.get("answer");
		if (handoffAnswer === "scam" || handoffAnswer === "safe") {
			const selectedIsScam = handoffAnswer === "scam";
			requestAnimationFrame(() => {
				completeScenarioAnswer(selectedIsScam, selectedIsScam === scenario.isScam);
			});
		}
	}

	decision.addEventListener("click", (event) => {
		const button = event.target.closest("[data-answer]");
		if (!button) return;

		const selectedIsScam = button.dataset.answer === "scam";
		const isCorrect = selectedIsScam === scenario.isScam;

		addConfirmButton(selectedIsScam, isCorrect);
	});
}

document.getElementById("explanation-home")?.addEventListener("click", () => {
	window.location.href = "home.html";
});

const explanationScreen = document.getElementById("explanation-screen");
const explanationDragControls = document.getElementById("explanation-drag-controls");
const explanationDragHandle = document.getElementById("explanation-drag-handle");
const progress = window.getScenarioProgress?.().find((item) => item.id === scenarioId);

if (progress?.completed === true) {
	restoreCompletedScenario();
	if (scenarioId === 9) {
		try {
			sessionStorage.setItem("scenario9Shown", "true");
		} catch {
			// Restoring progress still works if session storage is unavailable.
		}
	}
}

if (explanationScreen && explanationDragControls && explanationDragHandle) {
	let isExplanationDown = false;
	let isExplanationDragging = false;
	let dragStartY = 0;
	let dragStartOffset = 0;
	let dragOffset = 0;
	let dragFrame = 0;
	let pendingDragY = 0;

	function fillExplanationList(element, items, emptyText) {
		element.replaceChildren();

		const values = Array.isArray(items) ? items : [];
		if (values.length === 0) {
			const item = document.createElement("li");
			item.textContent = emptyText;
			element.appendChild(item);
			return;
		}

		values.forEach((value) => {
			const item = document.createElement("li");
			if (typeof value === "string") {
				item.textContent = value;
			} else if (value && typeof value === "object") {
				const parts = [value.label, value.description, value.note]
					.filter((part) => typeof part === "string" && part.trim())
					.join(" - ");
				item.textContent = parts;
			} else {
				item.textContent = String(value);
			}
			element.appendChild(item);
		});
	}

	function renderExplanationContent() {
		if (!scenario) return;

		const language = window.location.pathname.includes("/en/") ? "en" : "id";
		const englishContent = scenario.content.en || {};
		const localizedContent = scenario.content[language] || {};

		const progress = window.getScenarioProgress?.().find((item) => item.id === scenarioId);
		const storedAnswer = getStoredScenarioAnswers()[String(scenarioId)];
		const storedIsCorrect =
			storedAnswer === "scam" || storedAnswer === "safe"
				? (storedAnswer === "scam") === scenario.isScam
				: null;
		const isCorrect = progress?.completed === true
			? progress.correct === true
			: storedIsCorrect === true;

		const title = localizedContent.title || englishContent.title || "";

		const status = document.getElementById("explanation-status");
		if (scenario.isScam) {
			status.textContent = language === "id" ? "PENIPUAN" : "SCAM";
		} else {
			status.textContent = language === "id" ? "AMAN" : "SAFE";
		}
		status.classList.toggle("is-safe", !scenario.isScam);

		document.getElementById("explanation-flags-title").textContent = scenario.isScam
			? (language === "id" ? "Tanda Bahaya" : "Red Flags")
			: (language === "id" ? "Mengapa Ini Aman" : "Why It's Safe");

		const debrief = isCorrect
			? scenarioId === 10 && storedAnswer === "safe"
				? localizedContent["debrief-correct-ignored"] || englishContent["debrief-correct-ignored"] || localizedContent["debrief-correct"] || englishContent["debrief-correct"] || ""
				: localizedContent["debrief-correct"] || englishContent["debrief-correct"] || localizedContent.debrief || englishContent.debrief || ""
			: localizedContent["debrief-incorrect"] || englishContent["debrief-incorrect"] || localizedContent.debrief || englishContent.debrief || "";
		const redFlags = localizedContent.redFlags?.length
			? localizedContent.redFlags
			: englishContent.redFlags || [];
		const safeActions = localizedContent.safeActions?.length
			? localizedContent.safeActions
			: englishContent.safeActions || [];
		const whyDidThisWork = localizedContent.whyDidThisWork?.text
			? localizedContent.whyDidThisWork
			: englishContent.whyDidThisWork || null;
		const emptyText = language === "id" ? "Tidak ada data yang tersedia." : "No data available.";

		document.getElementById("explanation-title").textContent = title;
		document.getElementById("explanation-description").textContent =
			debrief || emptyText;
		fillExplanationList(document.getElementById("explanation-red-flags"), redFlags, emptyText);
		fillExplanationList(document.getElementById("explanation-safe-actions"), safeActions, emptyText);
		const whyDidThisWorkElement = document.getElementById("explanation-why-did-this-work");
		if (whyDidThisWorkElement) {
			whyDidThisWorkElement.hidden = !whyDidThisWork;
			whyDidThisWorkElement.open = false;
			document.getElementById("explanation-why-did-this-work-summary").textContent =
				whyDidThisWork?.summary || "";
			document.getElementById("explanation-why-did-this-work-text").textContent =
				whyDidThisWork?.text || "";
		}
	}

	function explanationDownOffset() {
		return Math.max(0, window.innerHeight - explanationDragControls.offsetHeight);
	}

	function setExplanationState(down) {
		isExplanationDown = down;
		const offset = explanationDownOffset();

		explanationScreen.style.transform =
			down ? `translateY(${offset}px)` : "translateY(0)";

		if (down) {
			document.body.style.overflow = "";
			document.documentElement.style.overflow = "";
			explanationScreen.style.overflowY = "hidden";
		} else {
			document.body.style.overflow = "hidden";
			document.documentElement.style.overflow = "hidden";
			explanationScreen.style.overflowY = "auto";
		}
	}

	window.openExplanationScreen = () => {
		renderExplanationContent();
		explanationScreen.hidden = false;
		explanationScreen.classList.remove("dragging");
		explanationScreen.style.transform = "translateY(100vh)";
		requestAnimationFrame(() => {
			requestAnimationFrame(() => setExplanationState(false));
		});
	};

	explanationDragHandle.addEventListener("pointerdown", (event) => {
		isExplanationDragging = true;
		dragStartY = event.clientY;
		dragOffset = explanationDownOffset();
		dragStartOffset = isExplanationDown ? dragOffset : 0;
		pendingDragY = event.clientY;
		explanationDragHandle.setPointerCapture(event.pointerId);
		explanationScreen.classList.add("dragging");
	});

	explanationDragHandle.addEventListener("pointermove", (event) => {
		if (!isExplanationDragging) return;

		pendingDragY = event.clientY;
		if (dragFrame) return;

		dragFrame = requestAnimationFrame(() => {
			dragFrame = 0;
			if (!isExplanationDragging) return;

			const current = Math.max(
				0,
				Math.min(dragOffset, dragStartOffset + pendingDragY - dragStartY),
			);
			explanationScreen.style.transform = `translateY(${current}px)`;
		});
	});

	function finishExplanationDrag(event) {
		if (!isExplanationDragging) return;

		isExplanationDragging = false;
		if (dragFrame) {
			cancelAnimationFrame(dragFrame);
			dragFrame = 0;
		}
		explanationScreen.classList.remove("dragging");

		if (explanationDragHandle.hasPointerCapture(event.pointerId)) {
			explanationDragHandle.releasePointerCapture(event.pointerId);
		}

		const delta = event.clientY - dragStartY;
		const threshold = dragOffset * 0.25;
		setExplanationState(
			isExplanationDown
				? delta > -threshold
				: delta >= threshold,
		);
	}

	explanationDragHandle.addEventListener("pointerup", finishExplanationDrag);
	explanationDragHandle.addEventListener("pointercancel", finishExplanationDrag);

	if (progress?.completed === true) {
		window.openExplanationScreen();
	}
}
