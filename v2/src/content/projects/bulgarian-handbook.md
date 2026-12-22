---
title: Bulgarian Handbook
tagline: A free Bulgarian course for English speakers, in one web page
description: A free, installable Bulgarian course written by a native speaker for English speakers — a 17-module, 165-lesson path from the alphabet to C2, with an alphabet trainer, quizzes, flashcards, a sentence builder and spaced-repetition review. A single-file vanilla HTML/CSS/JS app that works offline and keeps your progress in your own browser.
image: project-bulgarian-handbook.png
tags: ["html", "css", "javascript", "pwa", "accessibility"]
stack: ["HTML5", "CSS3", "Vanilla JS", "Service Worker", "IndexedDB", "Netlify"]
githubUrl: https://github.com/todor147/bulgarian-handbook
liveUrl: https://bulgarian-handbook.netlify.app/
featured: true
order: 5
problem: "Most Bulgarian learning material is either aimed at Bulgarians or hides behind accounts, subscriptions and trackers. As a native speaker I wanted a free, structured course for English speakers that explains the sounds in plain English respellings, needs no sign-up, and keeps working with no connection."
approach: "Built the whole app as one self-contained page in vanilla HTML, CSS and JavaScript — no frameworks and no build step. Lessons, the alphabet trainer, quizzes, flashcards, a sentence builder and a spaced-repetition review queue all run client-side, with progress kept in localStorage and mirrored to IndexedDB. A service worker makes it installable and usable offline, and the browser's own speech voices read the Bulgarian aloud."
contribution: "Sole author — I wrote the course content and respellings as a native Bulgarian speaker, and designed and built the app, from the learning features to the accessibility, security and offline work."
learnings: "Keeping everything in one file made the app easy to ship and to reason about, but it also meant any change had to respect people's saved progress: storage keys, the backup format and lesson ids can never be casually renamed. The hardening pass taught me that accessibility is partly a content problem too — marking every Cyrillic word with its language so screen readers pronounce it properly mattered as much as focus handling."
---

> A free Bulgarian course for English speakers, in one web page — written by a native speaker, with no account, no tracking and no sign-up.

Bulgarian Handbook takes a learner from reading Cyrillic letter by letter through to real conversation and C2-level reading. Every word comes with its pronunciation in a simple English respelling (for example *dob-RE dosh-LA*), so you can say it without knowing the alphabet first. It is a single-file vanilla HTML, CSS and JavaScript app with no frameworks and no build step, and your progress stays in your own browser.

## Key features

- **Course path** — 17 modules and 165 lessons, from the alphabet to C2, including dialogues.
- **Bulgaria through time** — 14 short history chapters, from the Thracians to the euro, each with a story, simple Bulgarian sentences and practice.
- **Alphabet trainer** — all 30 letters with sounds and example words, plus a letter quiz.
- **Practice** — quizzes, flashcards and a sentence builder.
- **Spaced-repetition review** — words come back just before you would forget them.
- **Daily lessons** — a short daily session of about 10 to 15 minutes.
- **Progress and level checks** — streaks, XP and a check for each level.
- **Phrasebook** — about 2,000 words and phrases, searchable, with a guide and settings.
- **Spoken Bulgarian** — uses the speech voices on your own device.
- **Dark mode** and a responsive layout.
- **Backup and restore** — save a backup file or copy a backup code to move progress between devices.
- **Installable and offline** — a service worker lets it work offline and install as an app after the first visit.
- **Private by design** — no account, no cookies, no analytics, no ads; progress stays in localStorage with a second copy in IndexedDB.

## Hardening pass (November 2026)

- **Accessibility** — Cyrillic text is tagged with `lang="bg"` so assistive technology pronounces it correctly, with focus handling, modal sheets and dark-mode contrast fixed.
- **Security** — a strict Content-Security-Policy that allows only the app's own inline script and style, identified by SHA-256 hashes, plus security headers via `netlify.toml`.
- **Offline** — a service worker that serves the app without a connection.
- **Saved-progress compatibility** — storage keys, the backup format and lesson ids were kept stable, and moved ids are mapped so learners keep their review history.
- **Content review** — Bulgarian text, stress marks and respellings were reviewed and corrected.

## Project metadata

- **Type** — Progressive web app / language learning
- **Role** — Sole author, designer & developer
- **Timeline** — Built 2026; published November 2026
- **Tooling** — Git + GitHub, Netlify (auto-deploy on push)
