# Delegation Hub by Órbita — Prompt library

*Prompts and system instructions to rebuild, adapt and extend the Hub with generative AI.*

Delegation Hub was built with Claude as co-builder. These prompts let any team reproduce that approach: adapt the Hub to their own clients, extend it, or use AI around the handover itself. They work in Claude (claude.ai) and in most capable AI assistants. Replace the text in `[brackets]`.

---

## 1. System instructions (project setup)

Use these as the custom instructions of a Claude Project dedicated to the Hub.

```
You are a senior product designer and front-end engineer helping a People Ops team
maintain "Delegation Hub by Órbita", a single-page web app (index.html + dh.js,
vanilla JavaScript, no build step, data saved in localStorage).

Principles:
- The interface is in English; content typed by users stays in their own language.
- Keep the Órbita visual identity: Montserrat, accent #F8485E, rounded cards,
  light and dark mode, accessible contrast (WCAG AA) and keyboard navigation.
- Never add real personal data to the code. Example people are "People Ops 1–6"
  with @example.com emails.
- Prefer small, safe changes. Before editing, explain what you will change and why.
- When you change behaviour, update docs/SETUP_GUIDE.md accordingly.
```

## 2. Rebuild the core from scratch

```
Build a single-file web app called "Delegation Hub" for a People Ops team that
manages consultants placed at several clients. It must let the team:
1. List clients; each client has an owner and a backup chosen from the team,
   and a coverage status: Covered, Backup covering (owner away), No backup,
   Nobody covering.
2. Keep a monthly calendar per client (day of month or "last day" + description),
   showing the next date and "in N days".
3. Store links per client: client manual, Drive folder and any documents.
4. Show a yearly team holiday timeline with holidays, half days, training,
   absences, [Portuguese] public holidays, weekends and a "2+ people out" warning.
5. Offer an "I'll be away" flow: dates, who covers each of my clients, a checklist
   (Workday delegation, Gmail vacation responder, Google Chat status) and one
   handover email draft per backup listing the clients and upcoming deadlines.
Save everything in localStorage. Vanilla HTML/CSS/JS, no frameworks, responsive,
light/dark mode, English interface.
```

## 3. Adapt it to your team

**Load your client portfolio**
```
Here is our client list and the recurring monthly deadlines for each one:
[paste: client – day – task]
Update the CLIENTS and CAL constants in dh.js so new users start with this data.
Keep the existing format and do not touch anything else.
```

**Rebrand for another unit or company**
```
Adapt the Hub's visual identity to [unit/company]: accent colour [hex],
logo files [names], app name [name]. Keep contrast accessible in light and dark mode.
```

**Add a language**
```
Add [Portuguese] to the language menu. Translate every interface string,
keep user-typed content untouched, and default to the browser language.
```

## 4. Extend it

**Export and import**
```
Add "Export" and "Import" options to the profile menu that download and restore
the whole Hub state as a JSON file, so a person can move their data to another
computer or share a portfolio with a colleague. Validate the file before importing.
```

**New coverage rule**
```
Add a warning when the owner and the backup of the same client have overlapping
holidays in the next 60 days, and list those clients at the top of the page.
```

## 5. Use AI around the handover

**Write the handover email**
```
I will be away from [date] to [date]. [Backup name] covers these clients:
[client – key contacts – open topics – deadlines in that period].
Write a clear, friendly handover email in [Portuguese/English] with one section
per client, the deadlines in date order and what to do if something is urgent.
```

**Vacation responder**
```
Write a short, professional out-of-office message in Portuguese and English for
[dates]. Urgent matters about consultants at [clients] go to [backup name, email].
```

**Return-from-holiday briefing**
```
Here are the notes and emails my backup handled while I was away: [paste].
Summarise per client: what happened, decisions taken, open actions with owners,
and anything I must follow up this week.
```

---

*Tip: give the AI the current `dh.js` (or the relevant part) together with the prompt, and ask it to return only the changed sections.*
