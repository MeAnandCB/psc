# Kerala PSC Police Study

A study app for the Kerala PSC Police Constable and uniformed-force exams. It runs on your own computer and needs only [Node.js](https://nodejs.org) 18 or newer.

## Start

Double-click `start.command` (macOS), or run:

```bash
node server.mjs
```

Then open <http://localhost:4173>. Keep the terminal window open while you study. If the app was already running, close it and start it again after an update.

Open the app this way, not by opening an `index.html` file.

## Looks and works like a phone app

One screen at a time, tabs at the bottom, a back button at the top, and the main buttons of a lesson or quiz fixed at the bottom. On a computer it appears as a phone-shaped window. Chrome can also install it: use the install icon in the address bar.

## Online version

The app is also published on Vercel, which builds it again after every push to `main`. `vercel.json` publishes only the `public/` folder, and the two files in `api/` read the news and PSC pages there. Open the published address on a phone and add it to the home screen. Progress stays in that browser.

## Language

The app opens in **Malayalam**. The button at the top right switches to English and back, even in the middle of a test. News headlines also follow the language. English grammar questions stay in English, as in the real paper.

## Use it every day

1. **Today** shows four tasks: one lesson or section test, 20 practice questions, the news, and your workout.
2. **Study** has 30 sections in three stages: Foundation, Intermediate and Advanced. Read every lesson, then score 70% in the section test. Only then does the next section open.
3. Wrong answers come back under **Practice → Revision** after 1, 3, 7, 14 and 30 days.
4. **Mock test** (100 questions, 90 minutes, −1/3 for a wrong answer) opens after Stage 1.
5. **Notifications** reads the open posts from keralapsc.gov.in and checks your age and height.
6. **Fitness** gives a 12-week plan and tracks the 8 physical test events. You need to pass 5.
7. **Previous papers** (on Today and Practice) has the police constable papers of 2026, 2025 and 2024: 288 questions. PSC deleted the other 12. Practise with instant answers, or sit a paper as a timed 90-minute exam. Each study section also lists the past questions on its topic.

Set your profile and reminder times in **More → Settings**.

## Reminders

Browser notifications work only while the app is open. For alarms when it is closed, use **Settings → Download calendar reminders** and open the file on your phone or computer.

## On your phone

```bash
node server.mjs --lan
```

Open the address it prints on a phone on the same Wi-Fi. Use this only on a network you trust.

- To put an icon on the home screen: on an iPhone open the address in Safari, then **Share → Add to Home Screen**; it then opens full screen. On Android use Chrome's menu, **Add to Home screen**; over this Wi-Fi address it is only a shortcut that opens in Chrome.
- The computer must stay on with the app running.
- The phone keeps its own progress. Move it with **Settings → Download backup** and **Restore backup**.
- If the computer's address changes, the phone starts empty again, so keep a backup.
- Browser notifications do not work over this address. Use the calendar file.

## Your progress

Progress is saved in your browser, not in this folder. Clearing browser data erases it. Download a backup from Settings every week.

## Limits you should know

- The Malayalam notes and translations were written by an AI and have **not been proofread by a native speaker or teacher**. If something reads oddly or looks wrong, switch to English and check an official source.
- Lessons, the current-affairs questions and the notification details were checked on **18 December 2026**. Headlines and the list of open posts are live; the fixed material is not updated by itself.
- 90 minutes and −1/3 marking are from the instructions on the 2026 paper (58/2026). Check your own hall ticket.
- The section and mock test questions were written for this app. The **Previous papers** questions are the real ones, copied by hand from the papers and PSC final answer keys published on [kpschub.in](https://kpschub.in/plus-two-level/civil-police-officer/), a private site. The official source is [keralapsc.gov.in](https://www.keralapsc.gov.in/previous-question-papers). Questions on repealed law are marked.
- Laws and facts can change. If the app and an official source differ, trust the official source.

## Check the code

```bash
node --test
```

## Where things are

| Path | What it holds |
| --- | --- |
| `public/js/data/` | Lessons, questions, syllabus, notifications, workout plan |
| `public/js/data/ml/` | Malayalam notes and questions, one file per section |
| `public/js/data/pyq/` | Previous question papers and answer keys |
| `public/js/` | App screens, progress and locking rules, quizzes, reminders |
| `server.mjs`, `lib/feeds.mjs` | Local server, news and PSC page reading |
| `api/`, `vercel.json` | The published version on Vercel |
| `test/` | Tests |
