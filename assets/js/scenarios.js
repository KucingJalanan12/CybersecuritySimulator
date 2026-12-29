export const scenarios = [
	{
		id: 4,
		template: "whatsapp",
		isScam: true,
		content: {
			en: {
				title: "A Chat from an Old Friend",
				setup: "It's a quiet Saturday afternoon when a WhatsApp message arrives from a number you haven't saved. The profile name is Alex, a friend from middle school. You were close back then, but you haven't talked in years.",
				prompt: "Review the WhatsApp conversation and think about what you can actually confirm. Decide whether the sender should be trusted and what you would do next.",
				redFlags: [
					"An unsaved number claims to be someone you know.",
					"A friendly chat quickly turns into a request for money.",
					"The money goes to an account with someone else's name."
				],

				safeActions: [
					"Don't send money yet. Contact Alex on a number or account you already trust.",
					"No old contact? Ask a mutual friend to confirm it's really Alex.",
					"Already sent it? Keep the proof and contact your bank or e-wallet right away."
				],
				whyDidThisWork: {
					summary: "Why did this work?",
					text: "Happy memories make you lower your guard, and it feels rude to doubt a friend. A small amount with a believable reason is easy to say yes to."
				},
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "Nice catch! This wasn't really Alex. Knowing your school doesn't prove who someone is, because that can often be found online.",
				"debrief-incorrect": "This one felt personal, but it wasn't really Alex. Scammers can find your school online. Always confirm who you're talking to before sending money.",

				sender: "Alex",
				avatar: "A",
				messages: [
					"Heyy, it's Alex from middle school! This is my new number 😄",
					"I saw your post the other day. Feels like forever since we were in class together haha",
					"Sorry to ask this out of nowhere, but my e-wallet is locked and I need to pay for my transport home.",
					"Could you send Rp150.000 to this one? 0812-XXXX-XXXX, under Rizky P. I'll pay you back tonight 🙏"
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
				setup: "It's the second week of the school holiday, and teachers are slow to reply. You use the school portal to check grades and announcements at smaharapanbangsa.sch.id. While scrolling through your phone, you get an email from School Administration.",
				prompt: "Review the email alongside what you know about your school. Decide whether it should be trusted and what you would do next.",
				redFlags: [
					"The address ends in -sch.com, not the school's real .sch.id.",
					"\"Log in by Friday or lose access\" rushes you into acting before checking.",
					"The link asks for your password on a website you don't know."
				],

				safeActions: [
					"Don't click the link. Type the school's real address yourself and look for the announcement.",
					"Not there? Check the school's official social media or ask your class group.",
					"Already logged in through the link? Change your password right away and tell the school."
				],
				whyDidThisWork: {
					summary: "Why did this work?",
					text: "The email seems to come from your school, and students are used to following what the school says. It also arrives during the holiday, when it's harder to ask a teacher before the deadline."
				},
				"debrief-correct": "Well spotted! This email wasn't from your school. The link leads to a lookalike website made to steal your password.",
				"debrief-incorrect": "This one looked official, but it wasn't from your school. The link leads to a lookalike website made to steal your password. Always check the address before you log in.",

				sender: "School Administration",
				address: "office@smaharapanbangsa-sch.com",
				subject: "Our student portal has moved",
				body: [
					"Dear student,",
					"We have moved to a new student portal. Please log in before Friday to keep your access:",
					"smaharapanbangsa-sch.com/login",
					"Thank you,",
					"School Administration"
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
				setup: "You're in your last year of high school and still deciding where to study. University costs have been on your mind, and you haven't sent any applications yet. Tonight, an email arrives from the Admissions Office of Cakrawala Mandiri University.",
				prompt: "Review the email and compare its offer with your own situation. Decide whether it should be trusted and what you would do next.",
				redFlags: [
					"You're offered a scholarship you never applied for.",
					"A \"free\" scholarship asks you to pay a fee first.",
					"A 2-day deadline pushes you to pay before checking."
				],
				safeActions: [
					"Don't pay or send any documents.",
					"Look up the university's official website yourself and contact it there.",
					"Already paid? Keep the proof and contact your bank right away."
				],
				whyDidThisWork: {
					summary: "Why did this work?",
					text: "A full scholarship is something many students hope for. The fee looks small next to the prize, and with only a few spots left, you're afraid someone else will take yours."
				},
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "Good catch! You never applied, yet they offered you a scholarship and asked for money. That's a scam.",
				"debrief-incorrect": "This one was tempting. But you never applied, and they asked for money before giving you anything. Check any surprise offer with the university first.",

				sender: "Admissions Office, Cakrawala Mandiri University",
				address: "admissions@cakrawalamandiri-scholarship.com",
				subject: "Your Full Scholarship Offer",
				body: [
					"Dear Student,",
					"Based on your academic record, you have been selected for a 100% scholarship at Cakrawala Mandiri University.",
					"Only 3 spots are left. To secure yours, please pay the Rp250.000 administration fee. It will be refunded when you enroll.",
					"Your offer letter is attached.",
					"Congratulations,",
					"Admissions Office"
				],
				attachments: [
					"Scholarship_Offer_Letter.pdf"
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
				setup: "It's lunchtime and you've just finished a meal at Warung Bu Sari, a small food stall near your school. The owner is busy serving a long line of customers. You scan the QRIS code taped to the counter, and this screen appears.",
				prompt: "Check the payment screen against where you are. Decide whether it's safe to pay and what you would do next.",
				redFlags: [
					"The merchant name doesn't match the stall you're paying.",
					"Anyone can stick their own QR code over the real one.",
					"\"Secure payment\" on screen doesn't prove the money goes to the right person."
				],

				safeActions: [
					"Don't pay yet. Show the merchant name to the owner and ask if it's theirs.",
					"If it isn't, ask them to check the code, and pay another way.",
					"Already paid? Save the receipt, tell the owner, and contact your bank or e-wallet."
				],
				whyDidThisWork: {
					summary: "Why did this work?",
					text: "A QR code looks the same to our eyes whoever it belongs to. When there's a line behind you, it's easy to scan and pay without reading the name."
				},
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "Sharp eyes! Someone had stuck their own QR code over the stall's real one, so your money would have gone to them.",
				"debrief-incorrect": "This one is easy to miss. Someone had stuck their own QR code over the stall's real one. Always read the merchant name before you pay.",

				merchant: "Berkah Jaya Store",
				avatar: "B",
				"merchant-id": "ID10XXXXXXXXXXX",
				qrSeed: 10100,
				amount: "Rp26.000",
				"amount-label": "",
				status: "",
				note: "",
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
				setup: "You and Muni are working on a school group project that's due this week. She's saved in your contacts, and you usually chat about your tasks there. This evening, she sends you a file.",
				prompt: "Review the message and look closely at the file she sent. Decide whether it's safe to open and what you would do next.",
				redFlags: [
					"The file ends in .exe, so it's a program and not a PDF.",
					"You're told to open it on a computer, where the program can run.",
					"You're asked to forward it to everyone, which would spread it further."
				],

				safeActions: [
					"Don't open or forward the file.",
					"Call Muni or ask her in person. Her account may be hacked.",
					"Already opened it? Disconnect from the internet, ask an adult for help, and change your passwords from another device."
				],
				whyDidThisWork: {
					summary: "Why did this work?",
					text: "It comes from a teammate's real number, about a project you're expecting. You trust the sender, so you may not look closely at the file."
				},
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "Great catch! Muni's account had been taken over, and the \"PDF\" was really a program that could harm your computer.",
				"debrief-incorrect": "This one was sneaky. Muni's account had been taken over, and the \"PDF\" was really a program. Check the file's ending, even when you trust the sender.",

				sender: "Muni",
				avatar: "M",
				messages: [
					"Hii, I finally finished our project",
					{
						type: "document",
						name: "FINISHED-PROJECT.pdf",
						size: "4 MB",
						filetype: "EXE",
						caption: "Here's the final version"
					},
					"Open it on your laptop, it doesn't work on phones",
					"Then send it to the others so they can check too"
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
				title: "Free Cafe Wi-Fi",
				setup: "You're at Kopi Senja, a cafe near your school, to finish an assignment. The cashier says every customer can use the Wi-Fi, and the password is printed on your receipt. You open your Wi-Fi settings and see two networks.",
				prompt: "You're about to tap the first network, since its signal is stronger. Decide whether joining it is safe and what you would do next.",
				redFlags: [
					"The cafe gave you a password, but this network doesn't ask for one.",
					"Anyone can name a hotspot \"FREE WIFI\" or copy a cafe's name.",
					"A strong signal only means it's close, not that it's trustworthy."
				],

				safeActions: [
					"Join the network that matches the cafe's name and password. Ask the staff if unsure.",
					"Already joined the other one? Disconnect and forget the network.",
					"Typed a password while connected? Change it using a connection you trust."
				],
				whyDidThisWork: {
					summary: "Why did this work?",
					text: "\"Free\", \"5G\" and a strong signal make it look like the best choice, and there's no password to type. Not every open network is dangerous, but when there's a trusted one, like the cafe's own, choose that instead."
				},
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "Well done! The cafe's Wi-Fi has a password, so this open network wasn't the one they offered.",
				"debrief-incorrect": "It looked convenient, but this wasn't the cafe's Wi-Fi. Someone else could be running it, so ask the staff for the right network.",

				heading: "",
				networks: [
					{ name: "FREE WIFI 5G CAFE", signal: "Strong", secured: false },
					{ name: "Kopi Senja", signal: "Good", secured: true }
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
				setup: "You're doing homework when your banking app shows an incoming transfer of Rp500.000 from a name you don't recognise. A few minutes later, a WhatsApp message arrives from a number you haven't saved. You check your balance, and the money is really there.",
				prompt: "Review the WhatsApp conversation alongside what you saw in your banking app. Decide whether the sender should be trusted and what you would do next.",
				redFlags: [
					"You're asked to send the money to a different account from the one it came from.",
					"A stranger pushes you to hurry with an emergency story.",
					"You're asked to settle it privately, without involving your bank."
				],

				safeActions: [
					"Don't send it yourself, and don't spend it. Contact your bank through its official app or number.",
					"Let the bank check the transfer and handle any return.",
					"Already sent it? Keep the proof and report it to your bank right away."
				],
				whyDidThisWork: {
					summary: "Why did this work?",
					text: "The money is real, so the story feels real too. Most people want to be honest and help, especially when someone sounds desperate."
				},
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "Smart move! Real money can still be part of a scam. It may come from another victim or a loan you never wanted, so let the bank handle it.",
				"debrief-incorrect": "This one is tricky because the money was real. But it may come from another victim or a loan you never wanted. Don't send it back yourself; let the bank handle it.",

				sender: "+62 8XX-XXXX-XXXX",
				avatar: "?",
				messages: [
					"Hello, sorry to bother you 🙏 I accidentally sent Rp500.000 to your account.",
					"It's for my mother's medicine. Could you please send it to this e-wallet instead? 0857-XXXX-XXXX",
					"Please hurry, and no need to call the bank, it takes too long 😢"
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
				setup: "While you were using this website, a box suddenly covered the page. It said your verification could not be completed, and asked you to press a button to keep using the site. You hadn't started any verification yourself.",
				prompt: "Think back to what you did when it appeared, and what you would do if this happened on a website you didn't know.",
				redFlags: [
					"A verification error appeared for something you never started.",
					"It blocked the page to push you into pressing the button.",
					"It didn't say who was verifying you, or why."
				],
				safeActions: [
					"Don't press the button. In real life, close the whole tab, since a fake X can also be a trap.",
					"Never follow a pop-up that asks you to download, type commands or enter passwords."
				],
				whyDidThisWork: {
					summary: "Why did this work?",
					text: "Verification checks are common, so people click through them out of habit. When the page is blocked, pressing the button feels like the only way forward."
				},
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "Well done! You closed it instead of doing what it asked.",
				"debrief-incorrect": "That button was the trap. On a real fake pop-up, pressing it could lead you to a harmful page or download."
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
				setup: "While you were browsing this website, panels appeared along the sides of the page. They looked like ordinary advertisements, each with a small information button in the corner. They were easy to tap, on purpose or by accident.",
				prompt: "Think back to how you dealt with the panel, and how you would treat an ad like this on a website you didn't know.",
				redFlags: [
					"Most of the panel is a link that leads somewhere you can't check first.",
					"Ads can be made to look like part of the website.",
					"It promises a surprise prize or shows a scary warning to make you click."
				],
				safeActions: [
					"Don't click suspicious ads. Report them if there's a trusted way to do it.",
					"Already clicked? Close the tab, and don't download or type anything."
				],
				whyDidThisWork: {
					summary: "Why did this work?",
					text: "Ads are everywhere, so we stop examining them. One curious or accidental tap is all it takes."
				},
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "Nice! You reported the ad instead of clicking through it.",
				"debrief-correct-ignored": "Nice! You ignored the ad instead of clicking through it.",
				"debrief-incorrect": "Tapping the panel counted as clicking the ad. Some ads lead to fake or harmful pages, so look before you tap."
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
				"debrief-correct": "",
				"debrief-correct-ignored": "Bagus! Kamu mengabaikan iklan tersebut, alih-alih mengkliknya.",
				"debrief-incorrect": ""
			}
		}
	}
];
