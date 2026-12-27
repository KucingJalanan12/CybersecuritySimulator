const whatsappStylesheetUrl = new URL("../../css/templates/whatsapp.css", import.meta.url).href;

if (
	typeof document !== "undefined" &&
	!Array.from(document.styleSheets).some(
		(stylesheet) => stylesheet.href === whatsappStylesheetUrl
	)
) {
	const link = document.createElement("link");
	link.rel = "stylesheet";
	link.href = whatsappStylesheetUrl;
	document.head.appendChild(link);
}

export function renderWhatsApp(container, content) {
	const currentLanguage = document.documentElement.lang === "id" ? "id" : "en";
	container.querySelector('[data-field="avatar"]').textContent = content.avatar;
	container.querySelector('[data-field="sender"]').textContent = content.sender;

	const messages = container.querySelector('[data-field="messages"]');
	const documentTemplate = container.querySelector(
		'[data-template="document-message"]'
	);
	messages.replaceChildren();

	content.messages.forEach((messageData) => {
		if (typeof messageData === "string") {
			const message = document.createElement("p");
			message.className = "whatsapp-message";
			message.textContent = messageData;
			messages.appendChild(message);
			return;
		}

		if (messageData.type === "document") {
			if (!documentTemplate) return;

			const message = documentTemplate.content.firstElementChild.cloneNode(true);
			const fileName = messageData.name ||
				(currentLanguage === "id" ? "Dokumen" : "Document");
			const extension = messageData.filetype;

			message.querySelector('[data-field="caption"]').textContent =
				messageData.caption || "";
			message.querySelector('[data-field="file-icon"]').textContent =
				extension.slice(0, 4);
			message.querySelector('[data-field="file-name"]').textContent = fileName;
			message.querySelector('[data-field="file-meta"]').textContent =
				[messageData.size, messageData.fileType || extension]
					.filter(Boolean)
					.join(" - ");

			messages.appendChild(message);
			return;
		}

		if (messageData.type === "text" || messageData.text) {
			const message = document.createElement("div");
			message.className = "whatsapp-message";
			message.textContent = messageData.text;
			messages.appendChild(message);
		}
	});
}
