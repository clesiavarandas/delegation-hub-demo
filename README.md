<div align="center">

# Delegation Hub · by Órbita

**Business continuity for People Ops, in one click.**

*Public demo with fictitious data*

*Who owns each client · who covers when they're away · what's due this month · where the knowledge lives · how to hand over before a holiday.*

![Status](https://img.shields.io/badge/status-in%20use-2ea44f)
![Built with Claude](https://img.shields.io/badge/built%20AI--first%20with-Claude-D97757)
![Stack](https://img.shields.io/badge/stack-vanilla%20JS%20·%20no%20build-555)
![Innovation Marketplace](https://img.shields.io/badge/Devoteam%20Innovation%20Marketplace-Tier%201%20·%20HR%20Accelerator-0b5cad)

### [▶ Try the live demo](https://clesiavarandas.github.io/delegation-hub-demo/)

![Delegation Hub overview](docs/screenshots/01-overview.png)

</div>

---

## In 30 seconds

Delegation Hub is the **first published module of Órbita**, a People Ops operating system I'm designing and building at Devoteam Portugal with generative AI as my co-builder.

It solves one very concrete problem: **when a People Ops partner is away, client knowledge shouldn't go on holiday with them.** The Hub turns what usually lives in inboxes, scattered files and people's heads into a shared, always-current map of ownership, deadlines and documents, plus a guided handover for the day you leave.

| | |
|---|---|
| **Role** | Problem owner, product designer and builder (end to end) |
| **Users** | People Ops partners managing consultants placed at client accounts |
| **Built with** | Claude as co-builder: UX, information architecture, code, copy, docs |
| **Time to first version** | Days, not months |
| **Recognition** | Published on Devoteam's Innovation Marketplace (Dec 2026 · Tier 1 – Local · HR / Accelerator) |

---

## The problem

People Ops at a consulting company is a portfolio job. Each partner looks after a set of clients and dozens of consultants, with recurring obligations every single month: timesheets, on-call and overtime reporting, monthly closes, client-specific processes.

When someone goes on holiday or is suddenly absent:

- **Ownership is implicit.** Nobody is sure who covers which client.
- **Deadlines are tacit.** They live in one person's calendar and memory.
- **Knowledge is scattered.** Client manuals, Drive folders, contacts and templates are spread across tools.
- **Handovers are improvised.** A rushed email the day before, different every time.

The cost is invisible until it isn't: consultants waiting for answers, deadlines slipping, and clients noticing.

## The solution

A single page that answers the five questions every backup needs:

| Question | Feature | What it does |
|---|---|---|
| *Who owns this client, and who covers?* | **Ownership & backup** | Owner and backup per client, with a live coverage status: *Covered · People covering · No backup · Nobody covering* |
| *What's due, and when?* | **Monthly calendar** | Recurring deadlines per client (timesheets, on-call / overtime, monthly closes) with "in N days" countdowns |
| *Where is the knowledge?* | **Client knowledge base** | Client manual, Drive folder and any number of documents (processes, contacts, templates) per client |
| *Where are our shared tools?* | **People Operations hub** | Shared resources and Service Desk ticket shortcuts for the whole team |
| *Who's out, and is it safe?* | **Team holiday timeline** | Yearly view with holidays, half days, training, absences, Portuguese public holidays, weekends, "2+ people out" alerts and allowance per person |
| *How do I hand over properly?* | **"I'll be away" flow** | Pick your dates → choose who covers each client → follow a 3-step checklist (Workday delegation, Gmail vacation responder, Google Chat status) → generate one handover email per backup |

Plus the details that make a tool pleasant to use every day: **Ctrl K search**, **light & dark mode**, **English / French interface** and a **responsive layout**.

<table>
<tr>
<td width="33%"><img src="docs/screenshots/03-client.png" alt="Client knowledge base"><br><sub><b>Client view</b> · ownership, deadlines, documents</sub></td>
<td width="33%"><img src="docs/screenshots/04-away.png" alt="I'll be away handover"><br><sub><b>"I'll be away"</b> · guided handover</sub></td>
<td width="33%"><img src="docs/screenshots/05-dark.png" alt="Dark mode"><br><sub><b>Dark mode</b></sub></td>
</tr>
</table>

---

## Design decisions

The interesting part of this project isn't the code; it's the choices that make it adoptable in a corporate environment with zero IT support.

| Decision | Why |
|---|---|
| **No build, no server, no dependencies** | Anyone can open `index.html` in Chrome or Edge. No installation request, no approval cycle, no cost. |
| **Data stays in the browser** (`localStorage`) | No personal data leaves the machine, so it's privacy-friendly by design and needs no security review to try it. |
| **Handover emails via `mailto:`** | Uses each person's own email client and signature. Nothing is sent on their behalf. |
| **Coverage status as a traffic light** | A single glance tells the Team Leader where the risk is, without reading a spreadsheet. |
| **Checklist mirrors the real systems** (Workday, Gmail, Google Chat) | The handover maps to the actual steps people forget, not to an abstract process. |
| **English UI, user content in any language** | Ready for an international group; people still write notes the way they think. |
| **Fictitious team by default** ("People Ops 1–6", `@example.com`) | Safe to demo and share; each team personalises it in minutes. |

---

## How I build with AI

Delegation Hub is a deliberate experiment in a different way of working: **the person who feels the problem every day designs and builds the solution**, with AI closing the gap between *idea* and *working software*.

```mermaid
flowchart LR
    A[Daily friction<br/>in People Ops] --> B[Frame the problem<br/>& the users]
    B --> C[Design the flow<br/>with Claude]
    C --> D[Generate & refine<br/>the code]
    D --> E[Use it with<br/>the team]
    E --> F[Feedback &<br/>iteration]
    F --> C
    E --> G[Package & share<br/>Innovation Marketplace]
```

My working principles:

1. **Start from a real, recurring pain**, not from the technology.
2. **AI as co-builder, not autopilot.** I own the problem, the decisions and the quality bar; Claude accelerates research, UX, code and documentation.
3. **Ship small, use it for real, iterate.** The Hub was in daily use before it was polished.
4. **Make it reproducible.** The [prompt library](docs/PROMPT_LIBRARY.md) documents the system instructions and prompts so any team can adapt or extend the Hub the same way.
5. **Privacy and simplicity first.** If it needs a server or an approval to try, adoption dies.

---

## What's next

Delegation Hub is the first piece of **Órbita**, a larger People Ops project I'm building with the same AI-first approach. More modules will be shared here, one at a time.

The goal behind all of them: **less time chasing information, more time with people.**

---

## Quick start

No build, no server, no dependencies.

1. **Try it online:** [clesiavarandas.github.io/delegation-hub-demo](https://clesiavarandas.github.io/delegation-hub-demo/), or clone / download this repository and open `index.html` in Chrome or Edge.
2. Explore with the example team and fictitious clients.
3. Open the profile menu (top right) to rename the example team, then assign owners and backups to your clients.

Everything is saved in your browser (`localStorage`), so each person keeps their own copy. See [`docs/SETUP_GUIDE.md`](docs/SETUP_GUIDE.md) for the full guide.

## Repository structure

```
index.html              App shell and styles
dh.js                   All application logic (state, rendering, holidays, handover)
docs/
├── SETUP_GUIDE.md      How to install, configure and run it
├── PROMPT_LIBRARY.md   Prompts to adapt and extend the Hub with Claude
└── screenshots/        Example output
```

## Data & privacy

- This is a **public demo**: the team, clients (Client A, B, C…), emails, holidays and document links are **fictitious examples**.
- The production version runs internally with real clients and internal resources, which are not part of this repository.
- **No data leaves the browser.** Handover emails open in your own email app (`mailto:`).

---

<div align="center">

**Clésia Varandas** · People Ops, Innovative Tech · Devoteam Portugal<br/>
*Designing People Ops tools with AI, from the problem to the product.*

[GitHub](https://github.com/clesiavarandas)

</div>
