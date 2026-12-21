import { scenarios } from "./scenarios.js";
import { renderWhatsApp } from "./templates/whatsapp.js";

const templateContainer = document.getElementById("scenario-template");
const decision = document.getElementById("decision");
const result = document.getElementById("result");
const scenarioTitle = document.getElementById("scenario-title");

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
	loadTemplate(scenario.template)
		.then(() => renderWhatsApp(templateContainer, scenario.content.en))
		.catch((error) => {
			templateContainer.textContent = error.message;
		});

	decision.addEventListener("click", (event) => {
		const button = event.target.closest("[data-answer]");
		if (!button) return;

		const selectedIsScam = button.dataset.answer === "scam";
		const isCorrect = selectedIsScam === scenario.isScam;
		result.hidden = false;
		result.textContent = isCorrect
			? "Correct. This scenario should be treated as a possible scam."
			: "Not quite. This scenario should be treated as a possible scam.";
	});
}
