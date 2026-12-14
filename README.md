# AI Charting Comfort Guide

A friendly, beginner-friendly manual and static website that helps nurses, licensed practical nurses, and certified nursing assistants (healthcare aides) use AI to make charting and documentation easier.

**Education only — never medical advice.**

Published by Asdale Dynamics, LLC. Copyright (c) 2026 Asdale Dynamics, LLC.

## Who this is for

This guide is written for nurses, LPNs, and CNAs who finish long shifts and still have charting to do. If you've ever stayed late (or taken notes home) trying to remember exactly what happened at 2 p.m. on a busy shift, this guide is for you.

It assumes no experience with AI. Everything is written in plain English, step by step, like a friend would explain it — never condescending, never rushed.

## Why this exists

Charting after a long shift is hard. It's easy to forget details, mix up times, or leave gaps when you're tired. AI can't do your charting for you, and it should never make clinical decisions. But it can help you turn rough shift notes into clear, complete documentation faster — so you can finish charting and get home to your family.

## What this is

- Plain-English prompts for common charting tasks (progress notes, handoffs, tone fixes, body-system organization)
- Printable note templates (daily progress note, end-of-shift handoff, incident/observation note, CNA daily care log)
- A one-page printable cheat sheet to keep at your workstation
- Safety guidance: never enter real patient details, follow your facility's policy, AI is not a clinician
- A static HTML site you can open in any browser, no internet required after download
- The full manual in Markdown under `docs/`

## What this is not

This guide is not medical advice and does not replace your facility's policies, your nurse practice act, or your clinical judgment. Never use AI to make diagnoses, treatment decisions, or medication recommendations.

## Usage

Open the static site in any browser:

```bash
# Option 1: open the home page directly
open site/index.html

# Option 2: with xdg-open (Linux)
xdg-open site/index.html

# Option 3: serve locally with Python (no install needed)
python3 -m http.server --directory site 8000
# then visit http://localhost:8000 in your browser

# Option 4: serve locally with Node.js (if Node is installed)
npx serve site
# then visit the address shown in your terminal
```

Read the manual in Markdown:

```bash
# See what's available
ls docs
# then open any file, for example:
# open docs/02-safe-ai-use.md
```

Start with **Safe AI Use** (`docs/02-safe-ai-use.md`) before you type anything into an AI tool.

Run the automated tests:

```bash
# With Node.js (built-in test runner, no dependencies)
node --test

# Or with npm
npm test
```

Print the cheat sheet (`site/cheat-sheet.html` or `docs/05-cheat-sheet.md`) and keep it nearby at work.

## Contents

```
ai-charting-comfort-guide/
├── README.md
├── LICENSE
├── idea.md
├── STATUS.md
├── docs/
│   ├── 01-getting-started.md
│   ├── 02-safe-ai-use.md
│   ├── 03-charting-prompts.md
│   ├── 04-note-templates.md
│   ├── 05-cheat-sheet.md
│   └── 06-disclaimers.md
├── site/
│   ├── index.html
│   ├── safety.html
│   ├── prompts.html
│   ├── templates.html
│   ├── cheat-sheet.html
│   └── disclaimers.html
│   └── assets/
│       ├── css/style.css
│       └── js/main.js
├── tests/
│   └── project.test.js
└── package.json
```

## Safety reminders

- Never type real patient names, birth dates, medical record numbers, or room numbers into an AI tool.
- Use de-identified labels like Patient A or Resident 1.
- Check that your facility allows AI use before charting with AI.
- Review every AI-generated word before you sign off on a note.
- AI is for wording and organization only — never clinical decisions.

## About Asdale Dynamics, LLC

This guide is published by Asdale Dynamics, LLC, a beginner-friendly AI education company founded by Dylan Asdale, a registered nurse turned AI author. Dylan explains AI "like a friend would" — plain English, step by step, never condescending — in his book *The Massive AI Manual* and on his hub site dylanasdale.github.io.

Asdale Dynamics, LLC focuses on practical, tested tools and guides that nurses, authors, and small-business owners can actually use. Copyright (c) 2026 Asdale Dynamics, LLC.

## License

MIT License. See LICENSE.
