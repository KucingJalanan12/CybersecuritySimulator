export const scenarios = [
	{
		id: 4,
		template: "whatsapp",
		isScam: false,
		content: {
			en: {
				title: "Package Delivery",
				setup: "Three days ago you ordered a phone case from an online shop with cash on delivery, meaning you pay when the package arrives. This morning the app shows it's out for delivery with a courier named Budi. Around noon, a number you haven't saved messages you. Your house has a green gate.",
				prompt: "Review the WhatsApp message alongside your order details. Decide whether the sender should be trusted and what you would do next.",
				redFlags: [
					"You're expecting this package today.",
					"The courier's name matches the one shown in your app.",
					"He asks for payment, which is normal for cash on delivery. He doesn't ask for codes, links or files.",
				],

				safeActions: [
					"Check the amount in your app, pay that amount, then confirm the delivery.",
					"If a courier asks for extra payment, a code or an app install, stop and check with the shop."
				],
				whyDidThisWork: {
					summary: "Why might this look suspicious?",
					text: "It comes from an unknown number, asks you to come out and mentions payment. Here, the details match your order, and paying on delivery is what you chose.",
				},
				"debrief-correct": "Well judged! This matched an order you were expecting, and paying on delivery was part of it.",
				"debrief-incorrect": "Being careful is good, but this one was safe. You were expecting the package, the name matched your app, and paying the courier is how cash on delivery works.",

				sender: "+62 8XX-XXXX-XXXX",
				avatar: "?",
				messages: [
					"Good afternoon, this is Budi, the courier with your package 📦",
					"I'm in front of the house with the green gate. Please come out to claim the package and pay for it."
				]
			},
			id: {
				title: "Pengantaran Paket",
				setup: "Tiga hari lalu kamu memesan casing HP dari toko online dengan COD (cash on delivery), artinya kamu membayar saat paket tiba. Pagi ini, aplikasi menunjukkan paketmu sedang diantar oleh kurir bernama Budi. Sekitar tengah hari, ada pesan dari nomor yang belum disimpan. Rumahmu berpagar hijau.",
				prompt: "Baca pesan WhatsApp ini dan bandingkan dengan detail pesanan. Tentukan apakah pengirimnya bisa dipercaya dan apa yang akan dilakukan selanjutnya.",
				redFlags: [
					"Kamu memang sedang menunggu paket hari ini.",
					"Nama kurirnya sama dengan yang tertera di aplikasi.",
					"Dia meminta bayaran, wajar untuk COD. Dia tidak meminta kode, tautan, atau file.",
				],
				safeActions: [
					"Cek jumlahnya di aplikasi, bayar sesuai jumlah itu, lalu konfirmasi pesanan diterima.",
					"Kalau kurir meminta bayaran tambahan, kode, atau menyuruh pasang aplikasi, berhenti dan tanyakan ke tokonya."
				],
				whyDidThisWork: {
					"summary": "Kenapa ini bisa terlihat mencurigakan?",
					"text": "Pesannya dari nomor tak dikenal, menyuruhmu keluar, dan menyebut pembayaran. Di sini, detailnya cocok dengan pesananmu, dan kamu memang memilih bayar di tempat.",
				},
				"debrief-correct": "Benar! Ini cocok dengan pesanan yang ditunggu, dan bayar di tempat memang bagian dari pesanannya.",
				"debrief-incorrect": "Berhati-hati itu bagus, tapi yang ini aman. Kamu memang menunggu paket, nama kurirnya cocok, dan membayar ke kurir memang cara kerja COD.",
				sender: "+62 8XX-XXXX-XXXX",
				avatar: "?",
				messages: [
					"Selamat siang, saya Budi, kurir yang antar paketnya 📦",
					"Saya sudah di depan rumah pagar hijau. Tolong keluar untuk mengambil paket dan membayarnya."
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
				title: "E-Mail from the School",
				setup: "It's the second week of the school holiday, and teachers are slow to reply. You use the school portal to check grades and announcements at northwood.edu. While scrolling through your phone, you get an email from School Administration.",
				prompt: "Review the email alongside what you know about your school. Decide whether it should be trusted and what you would do next.",
				redFlags: [
					"The address is northwood.edu-portal.com, not the school's real northwood.edu.",
					"The link asks for your password on a website you don't know."
				],

				safeActions: [
					"Don't click the link. Type the school's real address yourself and look for the announcement.",
					"Not there? Check the school's official social media or ask your class group.",
					"Already logged in through the link? Change your password right away and tell the school."
				],
				whyDidThisWork: {
					summary: "Why did this work?",
					text: "The email seems to come from your school, and students are used to following what the school says. It sounds calm and routine, and during the holiday it's harder to ask a teacher.",
				},
				"debrief-correct": "Well spotted! This email wasn't from your school. The link leads to a lookalike website made to steal your password.",
				"debrief-incorrect": "This one looked official, but it wasn't from your school. The link leads to a lookalike website made to steal your password. Always check the address before you log in.",

				sender: "School Administration",
				address: "office@northwood.edu-portal.com",
				subject: "Our student portal has moved",
				body: [
					"Dear student,",
					"We have moved to a new student portal. Please log in when you have a moment to keep your access:",
					"northwood.edu-portal.com/login",
					"Thank you,",
					"School Administration"
				]
			},
			id: {
				title: "Email dari Sekolah",
				setup: "Ini minggu kedua libur sekolah, dan guru-guru lambat membalas pesan. Kamu biasa memakai portal sekolah di smaharapanbangsa.sch.id untuk melihat nilai dan pengumuman. Saat sedang main HP, masuk email dari Tata Usaha Sekolah.",
				prompt: "Baca email ini dan bandingkan dengan yang kamu tahu tentang sekolahmu. Tentukan apakah email ini bisa dipercaya dan apa yang akan kamu lakukan selanjutnya.",
				redFlags: [
					"Alamatnya berakhiran .sch-id.com, bukan .sch.id milik sekolah yang asli.",
					"Tautannya meminta kata sandimu di situs yang tidak kamu kenal."
				],
				safeActions: [
					"Jangan klik tautannya. Ketik sendiri alamat asli sekolah dan cari pengumumannya.",
					"Tidak ada? Cek media sosial resmi sekolah atau tanya di grup kelas.",
					"Sudah login lewat tautan itu? Segera ganti kata sandimu dan beri tahu pihak sekolah."
				],
				whyDidThisWork: {
					"summary": "Kenapa cara ini berhasil?",
					"text": "Email itu seolah-olah dari sekolahmu, dan siswa terbiasa mengikuti apa kata sekolah. Nadanya santai seperti pengumuman biasa, dan saat libur lebih sulit bertanya ke guru.",
				},
				"debrief-correct": "Teliti sekali! Email ini bukan dari sekolahmu. Tautannya menuju situs tiruan yang dibuat untuk mencuri kata sandimu.",
				"debrief-incorrect": "Kelihatannya resmi, tapi ini bukan dari sekolahmu. Tautannya menuju situs tiruan yang dibuat untuk mencuri kata sandimu. Selalu cek alamatnya sebelum login.",
				sender: "Tata Usaha Sekolah",
				address: "office@smaharapanbangsa.sch-id.com",
				subject: "Portal siswa kita sudah pindah",
				body: [
					"Yth. Siswa/Siswi,",
					"Kami telah pindah ke portal siswa yang baru. Silakan login saat ada waktu luang agar aksesmu tetap aktif:",
					"smaharapanbangsa.sch-id.com/login",
					"Terima kasih,",
					"Tata Usaha Sekolah"
				]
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
					"The sender's mail.belajarku.id is part of belajarku.id, the same real website as the link.",
					"It only lets you choose a new password. It doesn't ask you to send anything back."
				],

				safeActions: [
					"Use the link to set a new, strong password.",
					"If a reset email arrives that you didn't ask for, don't click it. Check your account from the app."
				],
				whyDidThisWork: {
					summary: "Why might this look suspicious?",
					text: "It has a link, a short time limit and a security warning, which scams often use too. The difference is that you started it, and the addresses belong to the real website.",
				},
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "Well judged! You requested this email, and it came from the app's real address.",
				"debrief-incorrect": "Being careful is good, but this one was safe. You requested it, and both the sender and link matched the app's real website.",

				sender: "BelajarKu",
				address: "no-reply@mail.belajarku.id",
				subject: "Reset your password",
				body: [
					"Hi,",
					"We received a request to reset the password for your BelajarKu account. Use this link within 10 minutes:",
					"belajarku.id/reset-password",
					"If you didn't ask for this, secure your account immediately. Your password won't change.",
					"BelajarKu Team"
				]
			},
			id: {
				title: "Atur Ulang Kata Sandi",
				setup: "Kamu mau masuk ke BelajarKu, aplikasi belajar yang kamu pakai untuk mengerjakan PR, tapi kamu lupa kata sandinya. Situs aplikasinya adalah belajarku.id. Kamu menekan \"Lupa kata sandi\", dan sekitar satu menit kemudian email ini masuk.",
				prompt: "Baca email ini dan ingat apa yang baru saja kamu lakukan. Tentukan apakah email ini bisa dipercaya dan apa yang akan kamu lakukan selanjutnya.",
				redFlags: [
					"Kamu sendiri yang meminta email ini, baru semenit yang lalu.",
					"Alamat pengirim mail.belajarku.id adalah bagian dari belajarku.id, situs asli yang sama dengan tautannya.",
					"Email ini hanya memintamu membuat kata sandi baru, bukan mengirimkan sesuatu."
				],
				safeActions: [
					"Pakai tautannya untuk membuat kata sandi baru yang kuat.",
					"Kalau ada email atur ulang yang tidak kamu minta, jangan diklik. Cek akunmu lewat aplikasi."
				],
				whyDidThisWork: {
					"summary": "Kenapa ini bisa terlihat mencurigakan?",
					"text": "Ada tautan, batas waktu yang singkat, dan peringatan keamanan, yang juga sering dipakai penipu. Bedanya, kamu sendiri yang memulainya, dan alamatnya milik situs asli.",
				},
				"debrief-correct": "Penilaianmu tepat! Kamu yang meminta email ini, dan pengirimnya alamat asli aplikasi.",
				"debrief-incorrect": "Berhati-hati itu bagus, tapi yang ini aman. Kamu yang memintanya, dan pengirim serta tautannya cocok dengan situs asli aplikasi.",
				sender: "BelajarKu",
				address: "no-reply@mail.belajarku.id",
				subject: "Atur ulang kata sandimu",
				body: [
					"Halo,",
					"Kami menerima permintaan untuk mengatur ulang kata sandi akun BelajarKu kamu. Gunakan tautan ini dalam 10 menit:",
					"belajarku.id/reset-password",
					"Kalau kamu tidak memintanya, amankan akun anda sekarang. Kata sandimu tidak akan berubah.",
					"Tim BelajarKu"
				]
			}
		}
	},
	{
		id: 1,
		template: "whatsapp",
		isScam: true,
		content: {
			en: {
				title: "Ride-Booking Driver Chat",
				setup: "It's 8:30 PM and you're waiting at the station's south entrance. Your ride app shows your driver, in a blue sedan (ABC 1234). His car has stopped a few streets away. Then you get a WhatsApp message.",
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
					"Good evening, this is your driver. Blue sedan, ABC 1234 🙏",
					"Sorry, my app is acting up and I can't see your pickup point.",
					"You should get a 6-digit code by SMS. Can you send it to me so I can reload your booking? I'm nearly at the south entrance."
				]
			},
			id: {
				title: "Chat dari Driver",
				setup: "Pukul 20.30, kamu sedang menunggu di pintu selatan stasiun. Aplikasimu menunjukkan driver dengan Toyota Avanza biru (B 1234 XY). Mobilnya berhenti beberapa jalan dari tempatmu. Lalu masuk pesan WhatsApp.",
				prompt: "Baca percakapan WhatsApp ini dan bandingkan dengan informasi pemesanan resmimu. Tentukan apakah pengirimnya bisa dipercaya dan apa yang akan kamu lakukan selanjutnya.",
				redFlags: [
					"Driver tidak pernah butuh kode verifikasi akunmu.",
					"Data mobil yang benar bukan bukti bahwa permintaannya aman.",
					"Mobil yang berhenti dan waktu yang mepet mendorongmu untuk cepat membalas."
				],
				safeActions: [
					"Jangan kirim kodenya. Batalkan pesanan dan laporkan driver lewat aplikasi.",
					"Sudah terlanjur kirim? Amankan akunmu dan cek apakah ada perjalanan atau tagihan yang tidak kamu kenal."
				],
				whyDidThisWork: {
					"summary": "Kenapa cara ini berhasil?",
					"text": "Penipu membuat masalah kecil yang mendesak, lalu menawarkan cara cepat untuk menyelesaikannya. Saat menunggu jemputan, kamu ingin membantu, jadi kamu bertindak sebelum berpikir. Berhenti sebentar dan tanyakan: kenapa dia butuh ini dariku?"
				},
				"debrief-correct": "Jeli! Ini memang driver aslimu yang pura-pura tidak bisa menemukanmu. Dengan nomor HP-mu dan kode itu, dia bisa masuk ke akunmu. Data mobil yang benar tidak pernah membuktikan bahwa permintaannya aman.",
				"debrief-incorrect": "Yang ini memang menjebak. Ini driver aslimu yang pura-pura tidak bisa menemukanmu. Dengan nomor HP-mu dan kode itu, dia bisa masuk ke akunmu. Data mobil yang benar tidak membuat permintaannya aman, jadi jangan pernah bagikan kode verifikasi.",
				sender: "Driver",
				avatar: "D",
				messages: [
					"Selamat malam, saya drivernya. Avanza biru, B 1234 XY 🙏",
					"Maaf, aplikasi saya lagi error, titik jemputnya tidak kelihatan.",
					"Nanti ada kode 6 angka masuk lewat SMS. Boleh kirim ke saya biar pesanannya bisa saya muat ulang? Saya sudah dekat pintu selatan."
				]
			}
		}
	},
	{
		id: 5,
		template: "qris",
		isScam: true,
		content: {
			en: {
				title: "Paying with a QR Code",
				setup: "It's lunchtime and you've just finished a meal at Green Café, a small café near your school. The owner is busy serving a long line of customers. You scan the QR code taped to the counter, and this screen appears.",
				prompt: "Check the payment screen against where you are. Decide whether it's safe to pay and what you would do next.",
				redFlags: [
					"The screen says \"Greeen Caffe\", with extra letters. You're paying Green Café.",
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
					text: "A QR code looks the same to our eyes whoever it belongs to. A name that's almost right is easy to accept, especially with a line behind you.",
				},
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "Sharp eyes! Someone had stuck their own QR code over the café's real one, so your money would have gone to them.",
				"debrief-incorrect": "This one is easy to miss. Someone had stuck their own QR code over the café's real one. Always read the merchant name before you pay.",

				merchant: "Greeen Caffe",
				avatar: "B",
				"merchant-id": "ACC10XXXXXXXXXXX",
				qrSeed: 10100,
				amount: "$26.00",
				"amount-label": "",
				status: "",
				note: "",
				footer: "Scan to Pay",
				"qr-code": "B"
			},
			id: {
				title: "Bayar Pakai QRIS",
				setup: "Jam makan siang, kamu baru selesai makan di Warung Bu Sari, warung kecil dekat sekolahmu. Pemiliknya sedang sibuk melayani antrean panjang. Kamu memindai kode QRIS yang ditempel di meja kasir, lalu muncul layar ini.",
				prompt: "Cocokkan layar pembayaran ini dengan tempatmu berada. Tentukan apakah aman untuk membayar dan apa yang akan kamu lakukan selanjutnya.",
				redFlags: [
					"Layarnya menampilkan \"Warung Ibu Sary\", padahal kamu membayar di Warung Bu Sari.",
					"Siapa saja bisa menempel kode QR miliknya di atas kode yang asli.",
					"Tulisan \"Secure payment\" di layar tidak membuktikan uangmu sampai ke orang yang benar."
				],
				safeActions: [
					"Jangan bayar dulu. Tunjukkan nama merchant ke pemilik warung dan tanyakan apakah itu miliknya.",
					"Kalau bukan, minta pemiliknya mengecek kode QR-nya, dan bayar dengan cara lain.",
					"Sudah terlanjur bayar? Simpan bukti transaksi, beri tahu pemilik warung, dan hubungi bank atau e-wallet kamu."
				],
				whyDidThisWork: {
					"summary": "Kenapa cara ini berhasil?",
					"text": "Di mata kita, semua kode QR terlihat sama, siapa pun pemiliknya. Nama yang hampir benar gampang diterima, apalagi saat ada antrean di belakangmu.",
				},
				"debrief-correct": "Matamu tajam! Ada orang yang menempel kode QR-nya di atas kode asli warung, jadi uangmu akan masuk ke dia.",
				"debrief-incorrect": "Yang ini gampang terlewat. Ada orang yang menempel kode QR-nya di atas kode asli warung. Selalu baca nama merchant sebelum membayar.",
				merchant: "Warung Ibu Sary",
				avatar: "B",
				"merchant-id": "ID10XXXXXXXXXXX",
				qrSeed: 10100,
				amount: "Rp26.000",
				"amount-label": "Jumlah",
				status: "QR Pembayaran",
				note: "",
				footer: "Pindai untuk Membayar",
				"qr-code": "B"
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
					"The name includes \".pdf\", but it really ends in .scr, which is a Windows program.",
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
						name: "FINISHED-PROJECT.pdf.scr",
						size: "4 MB",
						filetype: "SCR",
						caption: "Here's the final version"
					},
					"Open it on your laptop, it doesn't work on phones",
					"Then send it to the others so they can check too"
				]
			},
			id: {
			title: "Kiriman Dokumen",
			setup: "Kamu dan Muni sedang mengerjakan tugas kelompok yang harus dikumpulkan minggu ini. Nomornya tersimpan di kontakmu, dan kalian biasa membahas tugas di situ. Sore ini, dia mengirim sebuah file.",
			prompt: "Baca pesannya dan perhatikan baik-baik file yang dia kirim. Tentukan apakah aman untuk dibuka dan apa yang akan kamu lakukan selanjutnya.",
			redFlags: [
				"Namanya mengandung \".pdf\", tapi sebenarnya berakhiran .scr, yaitu program Windows.",
				"Kamu disuruh membukanya di komputer, tempat program itu bisa berjalan.",
				"Kamu diminta meneruskannya ke semua orang, sehingga file itu makin menyebar."
			],
			safeActions: [
				"Jangan buka atau teruskan file itu.",
				"Telepon Muni atau tanya langsung. Bisa jadi akunnya diretas.",
				"Sudah terlanjur dibuka? Putuskan internet, minta bantuan orang dewasa, dan ganti kata sandimu dari perangkat lain."
			],
			whyDidThisWork: {
				summary: "Kenapa cara ini berhasil?",
				text: "File itu datang dari nomor asli teman sekelompok, soal tugas yang memang kamu tunggu. Karena percaya pada pengirimnya, kamu mungkin tidak memperhatikan filenya."
			},
			"debrief-correct": "Hebat! Akun Muni sudah diambil alih, dan \"PDF\" itu ternyata program yang bisa merusak komputermu.",
			"debrief-incorrect": "Yang ini licik. Akun Muni sudah diambil alih, dan \"PDF\" itu ternyata sebuah program. Cek jenis filenya, meskipun kamu percaya pengirimnya.",
			sender: "Muni",
			avatar: "M",
			messages: [
				"Hai, akhirnya tugas kita selesai juga",
				{
					type: "document",
					name: "FINISHED-PROJECT.pdf.scr",
					size: "4 MB",
					filetype: "SCR",
					caption: "Ini versi finalnya"
				},
				"Bukanya di laptop ya, di HP nggak bisa",
				"Abis itu kirim ke yang lain biar mereka cek juga"
			]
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
				setup: "You're at Kopi Senja, a cafe near your school, to finish an assignment. The cashier says every customer can use the Wi-Fi, and the password is printed on your receipt. You open your Wi-Fi settings and see three networks.",
				prompt: "You're about to tap the first network, since its signal is stronger. Decide whether joining it is safe and what you would do next.",
				redFlags: [
					"The cafe gave you a password, but this network doesn't ask for one.",
					"Anyone can name a hotspot \"Free\" or copy a cafe's name.",
					"A strong signal only means it's close, not that it's trustworthy."
				],

				safeActions: [
					"Check the exact network name with the staff, then join it with the password on your receipt.",
					"Already joined the other one? Disconnect and forget the network.",
					"Typed a password while connected? Change it using a connection you trust."
				],
				whyDidThisWork: {
					summary: "Why did this work?",
					text: "The cafe's name, \"Free\", \"5G\" and a strong signal make it look like the best choice, and there's no password to type. Not every open network is dangerous, but when there's a trusted one, like the cafe's own, choose that instead.",
				},
				"debrief-correct": "Well done! The cafe's Wi-Fi has a password, so this open network wasn't the one they offered.",
				"debrief-incorrect": "It looked convenient, but this wasn't the cafe's Wi-Fi. Someone else could be running it, so ask the staff for the right network.",

				heading: "",
				networks: [
					{ name: "Kopi Senja 5G Free", signal: "Strong", secured: false },
					{ name: "Kopi Senja", signal: "Good", secured: true },
					{ name: "Kopi Senja Guest", signal: "Good", secured: true}
				]
			},
			id: {
				title: "Wi-Fi Gratis di Kafe",
				setup: "Kamu ada di Kopi Senja, kafe dekat sekolahmu, untuk menyelesaikan tugas. Kasir bilang semua pelanggan boleh pakai Wi-Fi, dan kata sandinya tercetak di struk. Kamu membuka pengaturan Wi-Fi dan melihat tiga jaringan.",
				prompt: "Kamu hampir menekan jaringan pertama karena sinyalnya lebih kuat. Tentukan apakah aman untuk tersambung dan apa yang akan kamu lakukan selanjutnya.",
				redFlags: [
					"Kafe memberimu kata sandi, tapi jaringan ini tidak memintanya.",
					"Siapa saja bisa menamai hotspot \"Gratis\" atau meniru nama kafe.",
					"Sinyal kuat cuma berarti jaraknya dekat, bukan berarti bisa dipercaya."
				],
				safeActions: [
					"Tanyakan nama jaringan yang tepat ke pegawai, lalu sambungkan dengan kata sandi di struk.",
					"Sudah terlanjur tersambung ke yang satunya? Putuskan dan lupakan jaringan itu.",
					"Sempat mengetik kata sandi saat tersambung? Ganti lewat koneksi yang kamu percaya."
				],
				whyDidThisWork: {
					summary: "Kenapa cara ini berhasil?",
					text: "Nama kafe, kata \"Gratis\", \"5G\", dan sinyal yang kuat membuatnya terlihat seperti pilihan terbaik, apalagi tidak perlu mengetik kata sandi. Tidak semua jaringan terbuka berbahaya, tapi kalau ada yang tepercaya, seperti milik kafe, pilih yang itu.",
				},
				"debrief-correct": "Bagus! Wi-Fi kafe pakai kata sandi, jadi jaringan terbuka ini bukan yang mereka tawarkan.",
				"debrief-incorrect": "Kelihatannya praktis, tapi ini bukan Wi-Fi kafe. Bisa saja orang lain yang mengelolanya, jadi tanyakan jaringan yang benar ke pegawai.",
				heading: "",
				networks: [
					{ name: "Kopi Senja 5G Gratis", signal: "Kuat", secured: false },
					{ name: "Kopi Senja", signal: "Baik", secured: true },
					{ name: "Kopi Senja Tamu", signal: "Baik", secured: true}
				]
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
				setup: "At lunch today, your classmate Charissa forgot her wallet, so you paid $25.00 for her meal. She promised to pay you back tonight. Her number is saved in your contacts, and you've been chatting there all year. After school, she messages you.",
				prompt: "Review the WhatsApp conversation alongside what happened at lunch. Decide whether it's safe to reply with what she asks for.",
				redFlags: [
					"The message comes from Charissa's saved number, in your usual chat.",
					"It matches something that really happened at lunch.",
					"A payment handle or account number is used to receive money. She isn't asking for a PIN, password or code.",
					"She's in a hurry, but that alone doesn't make it a scam. Check what she's actually asking for.",
				],

				safeActions: [
					"Send your payment handle or account number, then check in your banking app that the money arrived.",
					"Never share your PIN, password or SMS code, even with friends."
				],
				whyDidThisWork: {
					summary: "Why might this look suspicious?",
					text: "It's about money and payment details, so it can feel risky. But sharing a payment handle or account number to get paid is normal. If something didn't match, like a new number or a story you don't remember, check with her first."
				},
				correctReasoning: [],
				misconceptions: [],
				"debrief-correct": "Well judged! You knew the sender and the reason, and a payment handle or account number is fine to share here.",
				"debrief-incorrect": "Being careful is good, but this one was safe. It was Charissa's usual number, the lunch really happened, and she only needed your payment handle or account number to pay you.",

				sender: "issa",
				avatar: "C",
				messages: [
					"Hii, thanks for saving me at lunch today!",
					"I want to pay you back the $25.00. What's your payment handle or account number, and which app or bank?",
					"Can you send your account number now? I want to transfer before I forget 😭 It's for the fried rice!"
				]
			},
			id: {
				title: "Pembayaran dari Teman",
				setup: "Waktu makan siang tadi, teman sekelasmu, Charissa, lupa bawa dompet, jadi kamu membayari makanannya Rp25.000. Dia janji akan menggantinya malam ini. Nomornya tersimpan di kontakmu, dan kalian sudah sering chat di situ sepanjang tahun. Sepulang sekolah, dia mengirim pesan.",
				prompt: "Baca percakapan WhatsApp ini dan ingat apa yang terjadi saat makan siang. Tentukan apakah aman untuk memberikan apa yang dia minta.",
				redFlags: [
					"Pesannya dari nomor Charissa yang tersimpan, di chat yang biasa kalian pakai.",
					"Isinya cocok dengan kejadian nyata saat makan siang.",
					"Nomor rekening dipakai untuk menerima uang. Dia tidak meminta PIN, kata sandi, atau kode.",
					"Dia terburu-buru, tapi itu saja belum berarti penipuan. Perhatikan apa yang sebenarnya dia minta.",
				],
				safeActions: [
					"Kirim nomor rekeningmu, lalu cek di aplikasi bank apakah uangnya sudah masuk.",
					"Jangan pernah bagikan PIN, kata sandi, atau kode SMS, bahkan ke teman."
				],
				whyDidThisWork: {
					summary: "Kenapa ini bisa terlihat mencurigakan?",
					text: "Ini soal uang dan data rekening, jadi wajar terasa berisiko. Tapi memberi nomor rekening supaya dibayar itu hal biasa. Kalau ada yang tidak cocok, misalnya nomor baru atau cerita yang tidak kamu ingat, pastikan dulu ke orangnya."
				},
				"debrief-correct": "Penilaianmu tepat! Kamu kenal pengirim dan alasannya, dan nomor rekening aman dibagikan di sini.",
				"debrief-incorrect": "Berhati-hati itu bagus, tapi yang ini aman. Ini nomor Charissa yang biasa, makan siangnya memang terjadi, dan dia cuma butuh nomor rekeningmu untuk membayar.",
				sender: "issa",
				avatar: "C",
				messages: [
					"Haii, makasih ya udah nyelamatin aku pas makan siang tadi!",
					"Aku mau ganti yang Rp25.000. Nomor rekeningmu berapa, bank apa?",
					"Bisa tolong kirim sekarang ga? Mau kirim sebelum aku lupa 😭 Untuk nasi goreng tadi!"
				]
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
				setup: "Saat kamu memakai situs ini, tiba-tiba sebuah kotak menutupi halaman. Isinya bilang verifikasimu gagal dan memintamu menekan tombol agar bisa terus memakai situs. Padahal kamu tidak memulai verifikasi apa pun.",
				prompt: "Ingat lagi apa yang kamu lakukan saat kotak itu muncul, dan apa yang akan kamu lakukan kalau ini terjadi di situs yang tidak kamu kenal.",
				redFlags: [
					"Muncul kesalahan verifikasi untuk sesuatu yang tidak pernah kamu mulai.",
					"Halamannya ditutup supaya kamu terdorong menekan tombol.",
					"Tidak dijelaskan siapa yang memverifikasimu, atau untuk apa."
				],
				safeActions: [
					"Jangan tekan tombolnya. Di dunia nyata, tutup seluruh tab, karena tombol X palsu juga bisa jadi jebakan.",
					"Jangan pernah ikuti pop-up yang menyuruhmu mengunduh, mengetik perintah, atau memasukkan kata sandi."
				],
				whyDidThisWork: {
					summary: "Kenapa cara ini berhasil?",
					text: "Cek verifikasi sudah biasa ditemui, jadi orang mengkliknya karena kebiasaan. Saat halaman tertutup, menekan tombol terasa seperti satu-satunya jalan."
				},
				"debrief-correct": "Bagus! Kamu menutupnya, bukan menuruti permintaannya.",
				"debrief-incorrect": "Tombol itulah jebakannya. Pada pop-up palsu sungguhan, menekannya bisa membawamu ke halaman atau unduhan berbahaya."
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
				setup: "Saat kamu menjelajahi situs ini, muncul panel di tepi halaman. Tampilannya seperti iklan biasa, masing-masing dengan tombol informasi kecil di sudutnya. Panel itu gampang tertekan, sengaja maupun tidak.",
				prompt: "Ingat lagi bagaimana kamu menghadapi panel itu, dan bagaimana kamu akan menyikapi iklan seperti ini di situs yang tidak kamu kenal.",
				redFlags: [
					"Sebagian besar panel adalah tautan ke tempat yang tidak bisa kamu cek dulu.",
					"Iklan bisa dibuat menyerupai bagian dari situs.",
					"Iklannya menjanjikan hadiah kejutan atau menampilkan peringatan menakutkan supaya kamu mengklik."
				],
				safeActions: [
					"Jangan klik iklan mencurigakan. Laporkan kalau ada cara yang tepercaya.",
					"Sudah terlanjur diklik? Tutup tabnya, dan jangan unduh atau isi apa pun."
				],
				whyDidThisWork: {
					summary: "Kenapa cara ini berhasil?",
					text: "Iklan ada di mana-mana, jadi kita berhenti memperhatikannya. Cukup satu ketukan karena penasaran atau tidak sengaja."
				},
				"debrief-correct": "Mantap! Kamu melaporkan iklannya, bukan mengkliknya.",
				"debrief-correct-ignored": "Bagus! Kamu mengabaikan iklan tersebut, alih-alih mengkliknya.",
				"debrief-incorrect": "Menekan panel dihitung sebagai mengklik iklan. Sebagian iklan mengarah ke halaman palsu atau berbahaya, jadi lihat dulu sebelum menekan."
			}
		}
	}
];
