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
				title: "Driver Chat",
				setup: "You have an active booking for 08:30. The official booking screen shows driver Dimas, a blue Toyota Avanza, plate B 1234 XY, and pickup at the south entrance of the station. The app provides an in-app chat and a verified driver profile. You receive an unsolicited message in personal WhatsApp from a profile named \"Dimas - Driver\" that ends in 7721.",
				prompt: "Review the WhatsApp conversation alongside the official booking context. Decide whether the sender should be trusted and what you would do next.",
				knownFacts: [
					"Your official booking lists Dimas, a blue Toyota Avanza with plate B 1234 XY.",
					"The booking has an in-app chat option and a verified driver profile.",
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
						description: "The sender asks for the phone number associated with your account and for information that should not be needed for pickup.",
						weight: "strong",
						note: "A legitimate pickup normally does not require the passenger to send account credentials or identification details through a personal chat."
					},
					{
						type: "suspicious",
						label: "Verification code request",
						description: "The sender instructs you to send an app verification code too if the app sends one.",
						weight: "strong",
						note: "Verification codes authenticate you or a login attempt and should not be shared, even if someone claims to be a driver or support staff."
					},
					{
						type: "context",
						label: "Vague app problem",
						description: "The sender says the app passenger list is unavailable but gives no specific error or verifiable problem.",
						weight: "medium",
						note: "Do not accept an unsupported technical claim as a reason to bypass official channels or share information."
					}
				],
				safeActions: [
					"Do not send account details, passwords, PINs, or verification codes.",
					"Continue through the official in-app chat or use the verified driver contact shown in the booking.",
					"Confirm the vehicle and plate in person and report the WhatsApp contact through the app if it is not the verified driver.",
					"If account information or a verification code was already sent, review account security and contact official support through the app."
				],
				"debrief-correct": "The correct approach is to verify through the booking app and not move account or authentication information into personal WhatsApp.",
				"debrief-incorrect": "Correct trip details may come from leaked or observed information and do not prove identity. Verify through the booking app and never share verification codes.",

				sender: "Dimas - Driver",
				avatar: "D",
				messages: [
					"Good morning. I am Dimas, the driver for your 08:30 trip.",
					"I am having trouble seeing the passenger list in the app and do not want to miss the pickup.",
					"Please send me the phone number registered to your account so I can confirm your booking. If the app sends a verification code, send that code too.",
					"Please continue here rather than the app chat; I need to confirm this before I arrive at the south entrance."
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
