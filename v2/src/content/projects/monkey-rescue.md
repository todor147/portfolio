---
title: Monkey Rescue
tagline: A conservation nonprofit site, rebuilt accessibility-first
description: A four-page marketing site for a fictional rainforest-conservation charity — a portfolio demo. Originally a first-year group project; rebuilt solo in 2026 into a modern, fully responsive and accessible static site — tokenised design system, optimised images, strict security headers, interactive donation demo. No frameworks, no build step.
image: project-1.png
tags: ["html", "css", "javascript", "accessibility"]
stack: ["HTML5", "CSS3", "Vanilla JS", "Netlify"]
githubUrl: https://github.com/todor147/monkey-rescue
liveUrl: https://monkey-rescue.netlify.app/
featured: true
order: 4
problem: "Our first-year-of-college group version had four duplicated stylesheets, deprecated markup, fixed pixel units, and zero accessibility consideration. Returning to it four years on, on my own, the question was: how do I rebuild it with what I know now — without abandoning the original design language?"
approach: "Consolidated four duplicated stylesheets into one design system driven by CSS custom properties (color, spacing, shadow, type scale). Replaced deprecated markup with semantic HTML5 landmarks. Switched to mobile-first responsive layout with CSS Grid, Flexbox, and fluid clamp() typography. Added vanilla JavaScript as progressive enhancement — hamburger menu, animated impact counters, scroll-reveal sections, and an interactive donation widget with a live impact estimate."
contribution: "The 2022 original was a four-person group project for the CS4012 module at the University of Limerick (Alexey Sidorov, Todor Aleksandrov, Michael Beletsky and David Thorne). The 2026 rebuild was done solo by me — design, code, accessibility and performance."
learnings: "Returning to our first-year group project let me see how much my thinking had matured — from physical cm units and copy-pasted stylesheets to a maintainable design system, semantic markup, and an accessibility-first mindset. The biggest lesson was treating CSS as architecture rather than decoration."
---

The website for a fictional charity (a portfolio demo, not a real organisation) focused on rainforest reforestation, research, rehabilitation and education. The 2022 original was a group project for CS4012 at the University of Limerick; the 2026 rebuild is my solo work. It kept the original feel but replaced almost everything underneath: four duplicated stylesheets became one tokenised design system, deprecated markup became semantic HTML5, fixed pixel units became fluid `clamp()` typography. Interactive touches were added in vanilla JavaScript as progressive enhancement — the site still works with scripts disabled.

## Key features

- **Tokenised design system** — one stylesheet powered by CSS custom properties (color, spacing, shadow, type scale), replacing four duplicated files.
- **Mobile-first responsive layout** — CSS Grid + Flexbox + fluid `clamp()` typography.
- **Accessibility-focused** — semantic landmarks, skip link, ARIA labelling, keyboard-operable nav and modal, visible focus rings, `prefers-reduced-motion` support, and a `<noscript>` fallback.
- **Interactive donation widget** — preset and custom amounts, one-time vs. monthly toggle, a live impact-estimate readout, and an accessible thank-you modal.
- **Subtle motion** — animated stat counters and scroll-reveal sections via `IntersectionObserver`.
- **Progressive enhancement** — every page is fully usable with JavaScript disabled.
- **Fast images and fonts** — AVIF/WebP responsive images via `<picture>`, and self-hosted variable fonts.
- **Privacy-friendly video** — click-to-load YouTube facade (youtube-nocookie), so nothing loads from YouTube until you press play.
- **Locked down** — a strict Content-Security-Policy with Trusted Types, plus other security headers set through `netlify.toml`.
- **SEO and polish** — canonical URLs, Open Graph tags, JSON-LD, a sitemap, `robots.txt`, a custom 404 page and an SVG favicon.
- **WCAG fixes** — colour-contrast and focus-visibility corrections, checked with axe-core and Lighthouse.
- **Zero dependencies** — no framework, no build step; deploys straight to Netlify on every push.

## Project metadata

- **Type** — Front-end / responsive web design
- **Role** — 2022: team member (group project, CS4012, University of Limerick); 2026: sole designer & developer
- **Timeline** — Originally 2022; rebuilt 2026
- **Measured** — Lighthouse on the live home page (mobile, November 2026): Performance 97, Accessibility 100, Best Practices 100, SEO 100
- **Tooling** — Git + GitHub, Netlify CI (auto-deploy on push)
