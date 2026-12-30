const qrisStylesheetUrl = new URL("../../css/templates/qris.css", import.meta.url).href;

if (
	typeof document !== "undefined" &&
	!Array.from(document.styleSheets).some(
		(stylesheet) => stylesheet.href === qrisStylesheetUrl
	)
) {
	const link = document.createElement("link");
	link.rel = "stylesheet";
	link.href = qrisStylesheetUrl;
	document.head.appendChild(link);
}

export function renderQris(container, content = {}) {
	const field = (name) => container.querySelector(`[data-field="${name}"]`);
	const currentLanguage = document.documentElement.lang === "id" ? "id" : "en";
	const merchant = content.merchant || content.merchantName ||
		(currentLanguage === "id" ? "Pedagang tidak dikenal" : "Unknown merchant");

	const template = container.querySelector(".qris-template");
	const appName = container.querySelector(".qris-app-name");
	const merchantLabel = container.querySelector(".qris-merchant-details small");
	const merchantId = container.querySelector(".qris-nm-id");
	const protectedLabel = container.querySelector(".qris-protected");

	if (currentLanguage === "en") {
		if (template) template.setAttribute("aria-label", "QR code payment");
		if (appName) appName.lastElementChild.textContent = "Scan to Pay";
		if (merchantLabel) merchantLabel.textContent = "Merchant";
		if (merchantId) merchantId.firstChild.textContent = "Account ID: ";
		if (protectedLabel) {
			protectedLabel.textContent = "Secure payment";
			protectedLabel.setAttribute("aria-label", "Protected payment");
		}
	}

	const scenarioTitle = document.getElementById("scenario-title");
	if (scenarioTitle) {
		scenarioTitle.textContent = content.title ||
			(currentLanguage === "id" ? "Bayar dengan QRIS" : "Paying with a QR Code");
	}

	field("merchant").textContent = merchant;
	field("avatar").textContent =
		content.avatar || merchant.trim().charAt(0).toUpperCase() || "?";
	field("merchant-id").textContent =
		content["merchant-id"] ??
		content.merchantId ??
		content.nmid ??
		content.id ??
		"";
	field("amount").textContent = content.amount || "";
	field("amount-label").textContent =
		content["amount-label"] ?? content.amountLabel ??
		(currentLanguage === "id" ? "Jumlah" : "Amount");
	field("status").textContent = content.status ||
		(currentLanguage === "id" ? "QR Pembayaran" : "Payment QR");
	field("note").textContent = content.note || content.description || "";
	field("footer").textContent = content.footer ||
		(currentLanguage === "id" ? "Pindai untuk membayar" : "Scan to pay");

	const qrCode = field("qr-code");
	qrCode.replaceChildren();
	qrCode.textContent = "QR";
}

export const renderQRIS = renderQris;
