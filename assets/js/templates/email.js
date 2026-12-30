const emailStylesheetUrl = new URL("../../css/templates/email.css", import.meta.url).href;

if (
	typeof document !== "undefined" &&
	!Array.from(document.styleSheets).some(
		(stylesheet) => stylesheet.href === emailStylesheetUrl
	)
) {
	const link = document.createElement("link");
	link.rel = "stylesheet";
	link.href = emailStylesheetUrl;
	document.head.appendChild(link);
}

export function renderEmail(container, content = {}) {
	const field = (name) => container.querySelector(`[data-field="${name}"]`);
	const currentLanguage = document.documentElement.lang === "id" ? "id" : "en";
	const sender = content.sender || content.from ||
		(currentLanguage === "id" ? "Pengirim tidak dikenal" : "Unknown sender");
	const address = content.address || content.email || "";
	const subject = content.subject || content.title ||
		(currentLanguage === "id" ? "(Tanpa subjek)" : "(No subject)");
	const body = content.body ?? content.message ?? "";

	field("subject").textContent = subject;
	field("sender").textContent = sender;
	field("address").textContent = address;

	const avatar = field("avatar");
	avatar.textContent = content.avatar || sender.trim().charAt(0).toUpperCase() || "?";

	const bodyElement = field("body");
	bodyElement.replaceChildren();
	const paragraphs = Array.isArray(body) ? body : String(body).split(/\n{2,}/);
	paragraphs.filter(Boolean).forEach((paragraph) => {
		const element = document.createElement("p");
		element.textContent = paragraph;
		bodyElement.appendChild(element);
	});

	const attachments = field("attachments");
	attachments.replaceChildren();
	const attachmentList = Array.isArray(content.attachments) ? content.attachments : [];
	attachmentList.forEach((attachment) => {
		const name = typeof attachment === "string" ? attachment : attachment.name;
		if (!name) return;
		const element = document.createElement("div");
		element.className = "email-attachment";

		const extension = String(name).includes(".")
			? String(name).split(".").pop().toUpperCase()
			: "FILE";
		const icon = document.createElement("span");
		icon.className = "email-attachment-icon";
		icon.setAttribute("aria-hidden", "true");
		icon.textContent = extension.slice(0, 4);
		element.appendChild(icon);

		const details = document.createElement("div");
		details.className = "email-attachment-details";
		const label = document.createElement("strong");
		label.textContent = name;
		details.appendChild(label);
		const metadata = document.createElement("small");
		metadata.textContent = typeof attachment === "object" && attachment.size
			? `${extension} · ${attachment.size}`
			: currentLanguage === "id"
				? `${extension} lampiran`
				: `${extension} attachment`;
		details.appendChild(metadata);
		element.appendChild(details);
		attachments.appendChild(element);
	});
	const validAttachmentCount = attachments.children.length;
	const attachmentSection = field("attachments-section");
	attachmentSection.hidden = validAttachmentCount === 0;
	field("attachments-count").textContent =
		currentLanguage === "id"
			? `${validAttachmentCount} berkas`
			: validAttachmentCount === 1 ? "1 file" : `${validAttachmentCount} files`;
	field("attachments-label").textContent =
		currentLanguage === "id" ? "Lampiran" : "Attachments";
}
