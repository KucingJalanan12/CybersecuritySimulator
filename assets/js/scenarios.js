export const scenarios = [
	{
		id: 4,
		template: "whatsapp",
		isScam: false,
		content: {
			en: {
				title: "Package Delivery",
				setup: "Three days ago you ordered a phone case from an online shop and paid for it in the app. This morning the app shows it's out for delivery with a courier named Budi. Around noon, a number you haven't saved messages you. Your house has a green gate.",
				prompt: "Review the WhatsApp message alongside your order details. Decide whether the sender should be trusted and what you would do next.",
				redFlags: [
					"You're expecting this package today.",
					"The courier's name matches the one shown in your app.",
					"He doesn't ask for money, codes, links or files."
				],

				safeActions: [
					"Meet him or tell him where to leave the package, then confirm it in the app.",
					"If a courier asks for extra payment, a code or an app install, stop and check with the shop."
				],
				whyDidThisWork: {
					summary: "Why might this look suspicious?",
					text: "It comes from an unknown number, and some scammers pretend to be couriers. Here, the details match your order and nothing risky is asked of you."
				},
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "Well judged! This matched an order you were expecting, and he only needed to hand it over.",
				"debrief-incorrect": "Being careful is good, but this one was safe. You were expecting the package, the name matched your app, and nothing risky was asked.",

				sender: "+62 8XX-XXXX-XXXX",
				avatar: "?",
				messages: [
					"Good afternoon, this is Budi, the courier with your package 📦",
					"I'm in front of the house with the green gate. Is this the right one, or should I leave it with a neighbor?"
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
		isScam: false,
		content: {
			en: {
				title: "Password Reset",
				setup: "You're trying to log in to BelajarKu, a study app you use for homework, but you've forgotten your password. The app's website is belajarku.id. You tap \"Forgot password\", and about a minute later this email arrives.",
				prompt: "Review the email alongside what you just did. Decide whether it should be trusted and what you would do next.",
				redFlags: [
					"You asked for this email yourself, just a minute ago.",
					"The sender and the link both use belajarku.id, the app's real website.",
					"It only lets you choose a new password. It doesn't ask you to send anything back."
				],

				safeActions: [
					"Use the link to set a new, strong password.",
					"If a reset email arrives that you didn't ask for, don't click it. Check your account from the app."
				],
				whyDidThisWork: {
					summary: "Why might this look suspicious?",
					text: "It has a link and a time limit, which scams often use too. The difference is that you started it, and the address is the real one."
				},
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "Well judged! You requested this email, and it came from the app's real address.",
				"debrief-incorrect": "Being careful is good, but this one was safe. You requested it, and both the sender and link matched the app's real website.",

				sender: "BelajarKu",
				address: "no-reply@belajarku.id",
				subject: "Reset your password",
				body: [
					"Hi,",
					"We received a request to reset the password for your BelajarKu account. Use this link within 30 minutes:",
					"belajarku.id/reset-password",
					"If you didn't ask for this, you can ignore this email. Your password won't change.",
					"BelajarKu Team"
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
		isScam: false,
		content: {
			en: {
				title: "Paying You Back",
				setup: "At lunch today, your classmate Charissa forgot her wallet, so you paid Rp25.000 for her meal. She promised to pay you back tonight. Her number is saved in your contacts, and you've been chatting there all year. After school, she messages you.",
				prompt: "Review the WhatsApp conversation alongside what happened at lunch. Decide whether it's safe to reply with what she asks for.",
				redFlags: [
					"The message comes from Charissa's saved number, in your usual chat.",
					"It matches something that really happened at lunch.",
					"An account number is for receiving money. She isn't asking for a PIN, password or code."
				],

				safeActions: [
					"Send your account number, then check in your banking app that the money arrived.",
					"Never share your PIN, password or SMS code, even with friends."
				],
				whyDidThisWork: {
					summary: "Why might this look suspicious?",
					text: "It's about money and bank details, so it can feel risky. But sharing an account number to get paid is normal. If something didn't match, like a new number or a story you don't remember, check with her first."
				},
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "Well judged! You knew the sender and the reason, and an account number is fine to share here.",
				"debrief-incorrect": "Being careful is good, but this one was safe. It was Charissa's usual number, the lunch really happened, and she only needed your account number to pay you.",

				sender: "issa",
				avatar: "C",
				messages: [
					"Hii, thanks for saving me at lunch today!",
					"I want to pay you back the Rp25.000. What's your account number and which bank?"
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
				setup: "While you were browsing this website, panels appeared along the sides of the page. They looked like orCharissary advertisements, each with a small information button in the corner. They were easy to tap, on purpose or by accident.",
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
