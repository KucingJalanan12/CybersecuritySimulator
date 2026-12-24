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

const scenarioId =
	Number(new URLSearchParams(window.location.search).get("id") || 1);
const scenario = scenarios.find((item) => item.id === scenarioId);

async function loadTemplate(templateName) {
	const response = await fetch(`../assets/templates/${templateName}.html`);
	if (!response.ok) {
		throw new Error(`Could not load ${templateName} template`);
	}
	templateContainer.innerHTML = await response.text();
}

if (!scenario) {
	templateContainer.textContent = "Scenario not found.";
	decision.hidden = true;
} else {
	scenarioTitle.textContent = scenario.content.en.title;
	const currentLanguage = window.location.pathname.includes("/en/")
		? "en"
		: "id";
	const localizedContent = scenario.content[currentLanguage] || scenario.content.en;
	scenarioSetup.textContent = localizedContent.setup || scenario.setup || "";
	scenarioPrompt.textContent = localizedContent.prompt || scenario.prompt || "";
	loadTemplate(scenario.template)
		.then(() => {
			if (scenario.template === "email") {
				renderEmail(templateContainer, scenario.content.en);
				return;
			}
			else if (scenario.template === "qris") {
				renderQris(templateContainer, scenario.content.en);
				return;
			}
			else if (scenario.template === "wifi") {
				renderWifi(templateContainer, scenario.content.en);
				return;
			}
			renderWhatsApp(templateContainer, scenario.content.en);
		})
		.catch((error) => {
			templateContainer.textContent = error.message;
		});

	decision.addEventListener("click", (event) => {
		const button = event.target.closest("[data-answer]");
		if (!button) return;

		const selectedIsScam = button.dataset.answer === "scam";
		const isCorrect = selectedIsScam === scenario.isScam;

		if (typeof window.updateScenarioProgress === "function") {
			const progress = window.getScenarioProgress().find((item) => item.id === scenarioId)

			if (progress && progress.completed !== true) {
				window.updateScenarioProgress(scenarioId, isCorrect);
			}
		} else {
			console.error("updateScenarioProgress is not available.");
		}

		result.hidden = false;
		result.innerHTML = isCorrect
			? "Mark this scenario as a <b>Scam?<b>"
			: "Mark this scenario as <b>Safe?<b>";
	});
}
