export const scenarios = [
	{
		id: 4,
		template: "whatsapp",
		isScam: true,
		content: {
			en: {
				title: "A Chat from an Old Friend",
				sender: "Alex",
				avatar: "A",
				messages: [
					"Hey! Do you remember me? We were friends in middle school!",
					"I sent you an important document. Download it from this link:",
					"notscampleaseopen.com"
				]
			}
		}
	},
	{
		id: 2,
		template: "email",
		isScam: true,
		content: {
			en: {
				title: "",
			}
		}
	},
	{
		id: 3,
		template: "email",
		isScam: true,
		content: {
			en: {
				title: "BULL"
			}
		}
	},
	{
		id: 1,
		template: "whatsapp",
		isScam: true,
		content: {
			en: {
				title: "Gojek Driver Chat",
				sender: "Driver",
				avatar: "D",
				messages: [
					"Good morning! I'm here to pick you up.",
					"Could I have your phone number? The Gojek app is glitching."
				]
			}
		}
	},
	{
		id: 5,
		template: "qris",
		isScam: true,
	},
	{
		id: 6,
		template: "whatsapp",
		isScam: true,
		content: {
			en: {
				title: "Document Message",
				sender: "Muni",
				avatar: "M",
				messages: [
					"Hi! I finished our project in this PDF",
					"Forward it to everyone for verification. Please open it on a computer.",
					{
						type: "document",
						name: "FINISHED-PROJECT.pdf",
						size: "4 MB",
						filetype: "EXE",
						caption: "Open the file before the deadline!"
					}
				]
			}
		}
	},
	{
		id: 7,
		template: "wifi",
		isScam: true,
		content: {

		}
	},
	{
		id: 8,
		template: "whatsapp",
		isScam: true,
		content: {
			en: {
				title: "Money Transfer Notification",
				sender: "Anonymus",
				avatar: "A",
				messages: [
					"Hey! I accidentally sent Rp1.000.000 to your account.",
					"Please hurry! It's an emergency!"
				]
			}
		}
	}
];
