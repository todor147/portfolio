---
title: Ballykeel Price Checker
tagline: "A trade parts price checker in Flask and SQLite, built as a take-home task for a job application"
description: "A Flask and SQLite web app for Ballykeel Motor Factors, the fictional parts supplier in a take-home brief. Staff upload the parts list as a CSV, check a preview and confirm it. Trade garages log in and see their own discounted price and the exact stock. Built with Claude Code in December 2026, covered by 547 automated tests and live on PythonAnywhere."
image: project-ballykeel-price-checker.png
tags: ["python", "flask", "sqlite", "testing", "security"]
stack: ["Python", "Flask", "SQLite", "Jinja", "Flask-WTF", "waitress", "pytest", "ruff", "PythonAnywhere"]
githubUrl: https://github.com/todor147/ballykeel-price-checker
liveUrl: https://todor147.pythonanywhere.com/
featured: true
order: 0
problem: "This was a technical take-home task for a job application. The brief described Ballykeel Motor Factors, a fictional parts supplier with two kinds of user. Staff upload the parts list as a CSV and must see what will change before anything is saved. Trade garages log in, search for a part and see their own price (list less 10%, 15% or 20% for Bronze, Silver or Gold) and the exact stock. The hard parts were money, messy files and making sure one garage can never see another's prices."
approach: "Three layers, and each one only calls the layer below it: pure logic in core (pricing, CSV parsing, catalogue diffs), all SQL in data, and Flask blueprints in web. Money is stored as integer cents and worked out with Decimal, rounded half up per unit, with VAT at 23% added to the rounded net price. An upload becomes a preview of new, changed, removed and skipped rows. Nothing changes until staff confirm, big changes need a ticked warning, and the catalogue can be put back to how it was before any of the last 20 applied uploads. Garage routes take no customer id at all: the garage always comes from the session."
contribution: "Sole developer, working with Claude Code. My first prompt asked it to interview me fully about the brief before any planning. The build then ran milestone by milestone through separate planner, implementer, validator and reviewer agents, with the tests kept green at each step. I made the calls where the brief was open, and the app was deployed to PythonAnywhere and checked end-to-end on the live site."
learnings: "Passing tests are not proof. The CSV parser let one unterminated quote swallow every later row without reporting them, and in replace mode those parts would have been deleted. 73 passing tests missed it, and a validator agent found it by testing broken files by hand. A second bug only showed up on the live site: HEAD requests to three forms ran their form code without a CSRF check. Both are fixed and guarded by tests now. They taught me to test the edges a happy-path suite never reaches, and to check the deployed app as well as the local one."
---

> A price checker for a fictional motor factors: 547 automated tests, a live demo, and a written record of what the AI got wrong.

Ballykeel Price Checker is a small Flask and SQLite web app. Staff at Ballykeel Motor Factors, the fictional client in the brief, upload a parts list from a CSV file. Trade garages log in and see their own discounted price and the exact stock for each part. The repository's build log records the plan, the decisions and the mistakes caught along the way.

The test logins for the live demo are in the repository's README. Other visitors use the same logins, so the demo data may have changed.

## Key features

- **Garage price search:** search by part number or description and see your own price, the list price and the exact stock. Part numbers match without dashes, dots, slashes or spaces, so `brk1042` finds `BRK-1042`.
- **Ex or inc VAT:** prices show ex VAT by default, with a toggle that adds VAT at 23%.
- **Editable discount rates:** Bronze, Silver and Gold start at 10%, 15% and 20%. Staff change them on a Rates page, and every change is recorded.
- **CSV upload with a preview:** staff choose merge or replace and see new, changed, removed and skipped rows before confirming. Bad rows are skipped and reported with the line number and the reason, and a wrong file is refused outright.
- **Warnings and restore:** big changes need a ticked box. Staff can put the catalogue back to how it was before any of the last 20 applied uploads, apart from the first import.
- **Garage accounts:** staff add garages, turn logins off or on, unlock them, and reset a password to a temporary one that must be changed at the next login.
- **Backups:** command-line backup, restore and snapshot pruning.

## Security

- **Garage isolation:** no page or URL takes a customer number, prices are worked out on the server, and tests check that one garage cannot see another's data.
- **Logins:** scrypt password hashes, one generic error message, and a 15 minute lockout after 5 wrong passwords.
- **CSRF:** every form carries a token, and a test checks that every POST route refuses a request without one.
- **Headers:** a strict Content-Security-Policy with no inline scripts or styles, `X-Frame-Options: DENY`, `no-store` on logged-in pages, and HSTS when secure cookies are on.

## How it was built

- **Tests:** 547 automated tests with pytest, and ruff for linting.
- **Agents:** Claude Code ran the plan through planner, implementer, validator and reviewer agents, and the validators found bugs the tests did not.
- **Build log:** the plan and the build record are in the repository's `docs` folder.

## Project metadata

- **Type:** Web app, a take-home task for a job application
- **Role:** Sole developer, working with Claude Code
- **Timeline:** Built 10 and 11 December 2026
- **Hosting:** the live demo runs on a free PythonAnywhere account over HTTPS. For self-hosting, the app runs on waitress behind a reverse proxy.
- **Tooling:** Git and GitHub, Claude Code, pytest, ruff
