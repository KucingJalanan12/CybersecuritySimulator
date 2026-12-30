# KucingJalanan's Cybersecurity Simulator

A scam-detection game, made mainly for Indonesian students. Look at 10 everyday situations and decide: **safe** or **scam**?

**[Play it here](https://kucingjalanan12.github.io/CybersecuritySimulator/)** (English and Bahasa Indonesia)

## How it works

1. Rate your own scam-spotting skill from 1 to 10.
2. Play through 10 scenarios, including WhatsApp chats, e-mails, QRIS payments and Wi-Fi networks.
3. Read the explanation after each one to learn what to look for.

Some scenarios use simulated pop-ups and ads. They are part of the game: nothing is downloaded or verified.

## Data and privacy

Sharing is optional. If you choose "Yes", your self-rating, score, the date and a random ID are saved to a Google Sheet. No name or e-mail is recorded, and data can't be removed after sending.

The game also uses your browser's storage to remember your progress and settings.

## Built with

HTML, CSS and JavaScript, hosted on GitHub Pages. Results are sent through Google Apps Script.

## Run it on your computer

```bash
git clone https://github.com/kucingjalanan12/CybersecuritySimulator.git
cd CybersecuritySimulator
python -m http.server 8000
```

Then open http://localhost:8000. Opening the HTML files by double-clicking won't work properly, because browsers block the scripts that load the scenarios.

If you test with "Yes" selected, your results go to the real Google Sheet.