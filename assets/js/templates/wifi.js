const wifiStylesheetUrl = new URL("../../css/templates/wifi.css", import.meta.url).href;

if (
	typeof document !== "undefined" &&
	!Array.from(document.styleSheets).some(
		(stylesheet) => stylesheet.href === wifiStylesheetUrl
	)
) {
	const link = document.createElement("link");
	link.rel = "stylesheet";
	link.href = wifiStylesheetUrl;
	document.head.appendChild(link);
}

export function renderWifi(container, content = {}) {
	const currentLanguage = document.documentElement.lang === "id" ? "id" : "en";
	const scenarioTitle = document.getElementById("scenario-title");
	if (scenarioTitle) {
		scenarioTitle.textContent =
			content.title || content.heading ||
			(currentLanguage === "id" ? "Jaringan Wi-Fi Tersedia" : "Available Wi-Fi Networks");
	}

	const networkList = container.querySelector('[data-field="networks"]');
	if (!networkList) return;

	networkList.replaceChildren();
	const networks =
		Array.isArray(content.networks) && content.networks.length
			? content.networks
			: [
					{ name: "Coffee_Free_Wifi", signal: currentLanguage === "id" ? "Kuat" : "Strong", secured: false },
					{ name: "Campus_Guest", signal: currentLanguage === "id" ? "Baik" : "Good", secured: true },
					{ name: "Starbucks", signal: currentLanguage === "id" ? "Sedang" : "Fair", secured: true },
					{ name: "Free_Public_WiFi", signal: currentLanguage === "id" ? "Lemah" : "Weak", secured: false }
			  ];

	networks.forEach((network) => {
		if (typeof network === "string") {
			network = { name: network };
		}

		const row = document.createElement("div");
		row.className = "wifi-network";

		const icon = document.createElement("span");
		icon.className = "wifi-network-icon";
		icon.setAttribute("aria-hidden", "true");
		icon.textContent = "ᯤ";

		const name = document.createElement("strong");
		name.className = "wifi-network-name";
		name.textContent = network.name ||
			(currentLanguage === "id" ? "Jaringan tidak dikenal" : "Unknown network");

		const meta = document.createElement("span");
		meta.className = "wifi-network-meta";
		meta.textContent = network.signal || "";

		const lock = document.createElement("span");
		lock.className = "wifi-lock";
		lock.setAttribute("aria-hidden", "true");
		lock.textContent =
			network.secured === false || network.locked === false ? "" : "🔒";

		row.append(icon, name, meta, lock);
		networkList.appendChild(row);
	});
}

export const renderWiFi = renderWifi;
