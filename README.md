# ISO/IEC 42001:2023 — Lead Auditor Exam Simulator

Browser-based practice exam for the PECB ISO/IEC 42001 AI Management System Lead Auditor certification.

## Features

- **145 questions** across 14 topics (Clauses 3–10, Annex A, Audit Domains 3–7)
- **16 scenario blocks** with named organizations and multi-question audit situations
- **Build Mode** with 4 artifact-building exercises for classification, risk register, and impact assessment practice
- **Study mode** with instant explanations and **Mock exam mode** with timer
- **EU AI Act regulatory context** toggle showing crosswalk to ISO 42001 clauses
- **Adaptive focus** prioritizing weak areas based on past performance
- **Progress tracking** via localStorage — no backend needed
- Mobile-friendly (iPhone/iPad)

## Live Demo

**https://andyzet.github.io/iso42001-exam-simulator/**

## Run locally

```bash
python3 -m http.server 8000
# Open http://localhost:8000/
```

## Question Difficulty Levels

- **Standard questions** (Q1–Q125): Foundation-level, testing recall and understanding
- **PECB-style hard questions** (Q126–Q145): Scenario-based with close distractors, testing application and evaluation

## Architecture

- `index.html` — single-page app shell
- `question-bank.js` — all questions, topics, and scenarios
- `app.js` — session logic, adaptive weighting, EU AI Act crosswalk matching, Build Mode interactions
- `styles.css` — responsive styles
- `data/` — EU AI Act ↔ ISO 42001 crosswalk CSV

No dependencies. No build step. Pure vanilla JS.
