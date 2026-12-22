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
	const merchant = content.merchant || content.merchantName || "Unknown merchant";

	const scenarioTitle = document.getElementById("scenario-title");
	if (scenarioTitle) {
		scenarioTitle.textContent = content.title || "Paying with QRIS";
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
		content["amount-label"] ?? content.amountLabel ?? "Amount";
	field("status").textContent = content.status || "Payment QR";
	field("note").textContent = content.note || content.description || "";
	field("footer").textContent = content.footer || "Scan to pay";

	const qrCode = field("qr-code");
	qrCode.replaceChildren();
	qrCode.textContent = "QR";
}

export const renderQRIS = renderQris;
