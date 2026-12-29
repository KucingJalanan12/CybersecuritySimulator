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
				redFlags: [],

				safeActions: [],
				whyDidThisWork: {
					summary: "",
					text: ""
				},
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
				redFlags: [],

				safeActions: [],
				whyDidThisWork: {
					summary: "",
					text: ""
				},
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
				redFlags: [],

				safeActions: [],
				whyDidThisWork: {
					summary: "",
					text: ""
				},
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
				redFlags: [],

				safeActions: [],
				whyDidThisWork: {
					summary: "",
					text: ""
				},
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
				redFlags: [],

				safeActions: [],
				whyDidThisWork: {
					summary: "",
					text: ""
				},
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
				redFlags: [],

				safeActions: [],
				whyDidThisWork: {
					summary: "",
					text: ""
				},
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
				setup: "It's 8:30 PM and you're waiting at the station's south entrance. Your app shows your driver, in a blue Toyota Avanza (B 1234 XY). His car has stopped a few streets away. Then you get a WhatsApp message.",
				prompt: "Review the WhatsApp conversation alongside the official booking context. Decide whether the sender should be trusted and what you would do next.",
				redFlags: [
					"A driver never needs your account verification code.",
					"Correct car details don't prove a request is safe.",
					"The stopped car and time pressure push you to reply quickly."
				],
				safeActions: [
					"Don't send the code. Cancel and report the driver in the app.",
					"Already sent it? Secure your account and check for unfamiliar trips or charges."
				],
				whyDidThisWork: {
					summary: "Why did this work?",
					text: "Scammers create a small, urgent problem and offer you a quick way to fix it. When you're waiting for a ride, you want to help, so you act before thinking. Pause and ask: why would they need this from me?"
				},
				"debrief-correct": "Nice catch! This was your real driver, pretending to be lost. With your phone number and that code, they could log in to your account. The correct car details were never proof that the request was safe.",
				"debrief-incorrect": "This one was tricky. This was your real driver, pretending to be lost. With your phone number and that code, they could log in to your account. Correct car details don't make a request safe, so never share a verification code.",

				sender: "Driver",
				avatar: "D",
				messages: [
					"Good evening, this is your driver. Blue Avanza, B 1234 XY 🙏",
					"Sorry, my app is acting up and I can't see your pickup point.",
					"You should get a 6-digit code by SMS. Can you send it to me so I can reload your booking? I'm nearly at the south entrance."
				]
			},
			id: {
				title: "",
				setup: "",
				prompt: "",
				redFlags: [],

				safeActions: [],
				whyDidThisWork: {
					summary: "Mengapa ini berhasil?",
					text: "Penipu menciptakan masalah kecil yang mendesak dan menawarkan cara cepat untuk memperbaikinya. Saat menunggu kendaraan, Anda ingin membantu, sehingga bertindak sebelum berpikir. Berhentilah sejenak dan tanyakan: mengapa mereka membutuhkan ini dari saya?"
				},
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
				redFlags: [],

				safeActions: [],
				whyDidThisWork: {
					summary: "",
					text: ""
				},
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
				redFlags: [],

				safeActions: [],
				whyDidThisWork: {
					summary: "",
					text: ""
				},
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
				redFlags: [],

				safeActions: [],
				whyDidThisWork: {
					summary: "",
					text: ""
				},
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
				redFlags: [],

				safeActions: [],
				whyDidThisWork: {
					summary: "",
					text: ""
				},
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
				redFlags: [],

				safeActions: [],
				whyDidThisWork: {
					summary: "",
					text: ""
				},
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
				redFlags: [],

				safeActions: [],
				whyDidThisWork: {
					summary: "",
					text: ""
				},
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
				redFlags: [],

				safeActions: [],
				whyDidThisWork: {
					summary: "",
					text: ""
				},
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
				redFlags: [],

				safeActions: [],
				whyDidThisWork: {
					summary: "",
					text: ""
				},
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
				redFlags: [],

				safeActions: [],
				whyDidThisWork: {
					summary: "",
					text: ""
				},
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "",
				"debrief-incorrect": ""
			},
			id: {
				title: "Verifikasi Halaman Web",
				setup: "",
				prompt: "",
				redFlags: [],

				safeActions: [],
				whyDidThisWork: {
					summary: "",
					text: ""
				},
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
				redFlags: [],

				safeActions: [],
				whyDidThisWork: {
					summary: "",
					text: ""
				},
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "",
				"debrief-incorrect": ""
			},
			id: {
				title: "Iklan Online",
				setup: "",
				prompt: "",
				redFlags: [],

				safeActions: [],
				whyDidThisWork: {
					summary: "",
					text: ""
				},
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "",
				"debrief-incorrect": ""
			}
		}
	}
];
