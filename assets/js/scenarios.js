export const scenarios = [
	{
		id: 4,
		template: "whatsapp",
		isScam: true,
		content: {
			en: {
				title: "A Chat from an Old Friend",
				setup: "",
				prompt: "",
				knownFacts: [],
				evidence: [],
				safeActions: [],
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "",
				"debrief-incorrect": "",

				sender: "Alex",
				avatar: "A",
				messages: [
					"Hey! Do you remember me? We were friends in middle school!",
					"I sent you an important document. Download it from this link:",
					"notscampleaseopen.com"
				]
			},
			id: {
				title: "",
				setup: "",
				prompt: "",
				knownFacts: [],
				evidence: [],
				safeActions: [],
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "",
				"debrief-incorrect": "",

				sender: "",
				avatar: "",
				messages: []
			}
		}
	},
	{
		id: 2,
		template: "email",
		isScam: true,
		content: {
			en: {
				title: "E-Mail from the School",
				setup: "pepepepe",
				prompt: "pepepepep",
				knownFacts: [],
				evidence: [],
				safeActions: [],
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "",
				"debrief-incorrect": "",

				sender: "School Administration",
				address: "office@school-support-mail.com",
				subject: "Urgent: Verify your School Email",
				body: [
					"Dear student, our school website has been relocated. Please log in to the new site at:",
					"realschoolpage.site",
					"Verify your account immediately or your account will be suspended.",
					"Thank you."
				]
			},
			id: {
				title: "",
				setup: "",
				prompt: "",
				knownFacts: [],
				evidence: [],
				safeActions: [],
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "",
				"debrief-incorrect": "",

				sender: "",
				address: "",
				subject: "",
				body: []
			}
		}
	},
	{
		id: 3,
		template: "email",
		isScam: true,
		content: {
			en: {
				title: "Scholarship Information",
				setup: "",
				prompt: "",
				knownFacts: [],
				evidence: [],
				safeActions: [],
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "",
				"debrief-incorrect": "",

				sender: "Science and Chemistry Amazing Masters Uni",
				address: "scamu@gmail.com",
				subject: "Congrats on a 100% Scholarship!",
				body: "You've earned a 100% Scholarship to S.C.A.M.U! Log into your account and claim before it's too late!",
				attachments: [
					"FREE SCHOLARSHIP"
				]
			},
			id: {
				title: "",
				setup: "",
				prompt: "",
				knownFacts: [],
				evidence: [],
				safeActions: [],
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "",
				"debrief-incorrect": "",

				sender: "",
				address: "",
				subject: "",
				body: "",
				attachments: []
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
				setup: "You have an active Gojek booking for 08:30. The official booking screen shows driver Dimas, a blue Toyota Avanza, plate B 1234 XY, and pickup at the south entrance of the station. The app has an in-app chat button and shows Dimas's verified profile, but it does not ask you to move to another messaging app or share account details. The WhatsApp profile shown below is named \"Dimas - Gojek\" and ends in 7721.",
				prompt: "Before deciding, compare the personal WhatsApp conversation with the official booking context. Consider the communication channel, whether any requested detail is necessary for pickup, whether the claimed problem is consistent with the booking app, and what the safest next step would be. Do not assume that a correct name or vehicle detail proves a caller is legitimate.",
				knownFacts: [
					"Your official Gojek booking lists Dimas, a blue Toyota Avanza with plate B 1234 XY.",
					"The booking has an in-app chat option and a verified driver profile.",
					"The official app does not ask you to move to WhatsApp for this pickup.",
					"The message comes from a personal WhatsApp profile that may differ from Dimas's verified account.",
					"The sender knows part of the trip context and can therefore be using a plausible pretext."
				],
				evidence: [
					{
						type: "supporting-legitimacy",
						label: "Trip details",
						description: "The sender correctly names Dimas and the blue Avanza with plate B 1234 XY.",
						weight: "weak",
						note: "Booking details can be guessed, copied from a forwarding chain, or visible to someone who observed the pickup."
					},
					{
						type: "suspicious",
						label: "Channel mismatch",
						description: "The sender asks you to continue on personal WhatsApp although the official booking provides an in-app chat.",
						weight: "strong",
						note: "A request to move outside an official app is not automatically proof of fraud, but it removes the protections and verification trail provided by the platform."
					},
					{
						type: "suspicious",
						label: "Sensitive information request",
						description: "The sender asks for the number associated with your Gojek account and then pressures you to send it quickly.",
						weight: "strong",
						note: "A driver should not need your account password or one-time code. An account number alone can also enable account or social-engineering abuse."
					},
					{
						type: "context",
						label: "Vague app problem",
						description: "The sender says the Gojek app is malfunctioning but gives no specific error or verifiable problem.",
						weight: "medium",
						note: "Do not accept an unsupported technical claim as a reason to bypass official channels."
					}
				],
				safeActions: [
					"Do not send account details, passwords, PINs, or verification codes.",
					"Continue through the official Gojek in-app chat or use the verified driver number shown in the booking.",
					"Confirm the vehicle and plate in person and report the WhatsApp contact through the app if it is not the verified driver.",
					"If the account number or other information was already sent, review account security and contact Gojek through official support channels."
				],
				"debrief-correct": "",
				"debrief-incorrect": "",

				sender: "Dimas - Gojek",
				avatar: "D",
				messages: [
					"Good morning. I am Dimas, the driver for your 08:30 trip.",
					"I saw the blue Avanza and plate B 1234 XY in the booking. I am near the south entrance.",
					"Could you send me the phone number registered to your Gojek account? The app is showing an error and I need it to find you in the system.",
					"Please send it here quickly; I have only a few minutes before the next ride."
				]
			},
			id: {
				title: "",
				setup: "",
				prompt: "",
				knownFacts: [],
				evidence: [],
				safeActions: [],
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "",
				"debrief-incorrect": "",

				sender: "",
				avatar: "",
				messages: []
			}
		}
	},
	{
		id: 5,
		template: "qris",
		isScam: true,
		content: {
			en: {
				title: "Paying with QRIS",
				setup: "",
				prompt: "",
				knownFacts: [],
				evidence: [],
				safeActions: [],
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "",
				"debrief-incorrect": "",

				merchant: "Random Guy",
				avatar: "R",
				"merchant-id": "123456789",
				qrSeed: 10100,
				amount: "Rp260.000",
				"amount-label": "",
				status: "FAKE",
				note: "The store you're buying from!",
				footer: "Scan to Pay",
				"qr-code": "B"
			},
			id: {
				title: "",
				setup: "",
				prompt: "",
				knownFacts: [],
				evidence: [],
				safeActions: [],
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "",
				"debrief-incorrect": "",

				merchant: "",
				avatar: "",
				"merchant-id": "",
				qrSeed: "",
				amount: "",
				"amount-label": "",
				status: "",
				note: "",
				footer: "",
				"qr-code": ""
			}
		}
	},
	{
		id: 6,
		template: "whatsapp",
		isScam: true,
		content: {
			en: {
				title: "Document Message",
				setup: "",
				prompt: "",
				knownFacts: [],
				evidence: [],
				safeActions: [],
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "",
				"debrief-incorrect": "",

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
			},
			id: {
				title: "",
				setup: "",
				prompt: "",
				knownFacts: [],
				evidence: [],
				safeActions: [],
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "",
				"debrief-incorrect": "",

				sender: "",
				avatar: "",
				messages: []
			}
		}
	},
	{
		id: 7,
		template: "wifi",
		isScam: true,
		content: {
			en: {
				title: "Free Cafe Wi-fi",
				setup: "",
				prompt: "",
				knownFacts: [],
				evidence: [],
				safeActions: [],
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "",
				"debrief-incorrect": "",

				heading: "WIFIIII",
				networks: [
					{
						name: "FREE WIFI 5G CAFE NO SIGNIN",
						signal: "Strong",
						secured: false
					}
				]
			},
			id: {
				title: "",
				setup: "",
				prompt: "",
				knownFacts: [],
				evidence: [],
				safeActions: [],
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "",
				"debrief-incorrect": "",

				heading: "",
				networks: []
			}
		}
	},
	{
		id: 8,
		template: "whatsapp",
		isScam: true,
		content: {
			en: {
				title: "Money Transfer Notification",
				setup: "",
				prompt: "",
				knownFacts: [],
				evidence: [],
				safeActions: [],
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "",
				"debrief-incorrect": "",

				sender: "Anonymus",
				avatar: "A",
				messages: [
					"Hey! I accidentally sent Rp1.000.000 to your account.",
					"Please hurry! It's an emergency!"
				]
			},
			id: {
				title: "",
				setup: "",
				prompt: "",
				knownFacts: [],
				evidence: [],
				safeActions: [],
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "",
				"debrief-incorrect": "",
				
				sender: "",
				avatar: "",
				messages: []
			}
		}
	},
	{
		id: 9,
		template: "",
		isScam: true,
		content: {
			en: {
				title: "Web Page Verification",
				setup: "",
				prompt: "",
				knownFacts: [],
				evidence: [],
				safeActions: [],
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "",
				"debrief-incorrect": ""
			},
			id: {
				title: "Verifikasi Halaman Web",
				setup: "",
				prompt: "",
				knownFacts: [],
				evidence: [],
				safeActions: [],
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "",
				"debrief-incorrect": ""
			}
		}
	},
	{
		id: 10,
		template: "",
		isScam: true,
		content: {
			en: {
				title: "Online Advertisements",
				setup: "",
				prompt: "",
				knownFacts: [],
				evidence: [],
				safeActions: [],
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "",
				"debrief-incorrect": ""
			},
			id: {
				title: "Iklan Online",
				setup: "",
				prompt: "",
				knownFacts: [],
				evidence: [],
				safeActions: [],
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "",
				"debrief-incorrect": ""
			}
		}
	}
];
