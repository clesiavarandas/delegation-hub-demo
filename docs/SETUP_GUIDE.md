# Delegation Hub by Órbita — Setup guide

*How to install, configure and run it in 10 minutes.*

## 1. Requirements

- A modern browser: Chrome or Edge (recommended), Firefox or Safari.
- Access to the internal GitHub repository.
- Nothing else: no installation, server, database or licence.

## 2. Install

**Option A: open it locally (fastest)**

1. In the repository, click **Code → Download ZIP** (or `git clone` it).
2. Unzip the folder.
3. Double-click `index.html`. The Hub opens in your browser.

**Option B: host it for your team**

Publish the folder on any static web host your team already uses (for example GitHub Pages, if enabled for the organisation, or an internal web server). Each person still keeps their own data in their browser.

## 3. First-time configuration

| Step | Where | What to do |
|---|---|---|
| 1. Pick who you are | Profile menu (top right) | Choose your name; it drives "Your clients" in the handover |
| 2. Rename the team | Profile menu | Replace `People Ops 1–6` with your colleagues' names and emails. Set each person's yearly holiday allowance by clicking their days counter (e.g. `0/25`) in the holiday timeline |
| 3. Review the clients | Clients list | Add (**+ Client**), rename or delete clients so the list matches your portfolio |
| 4. Assign coverage | Client → **Coverage & calendar** | Set an **Owner** and a **Backup** for every client. The status turns green (**Covered**) |
| 5. Add the monthly calendar | Client → **Monthly calendar** | Add recurring deadlines, e.g. *day 19 – consultants submit timesheets*, *last day – monthly close* |
| 6. Add the essentials | Client → **Essentials / Client documents** | Paste the client manual, Drive folder and any process, contact or template links |
| 7. Book holidays | **Team holidays → + Book holiday** | Add holidays, half days, training or absences. Public holidays (PT) and weekends are shown automatically |

> Tip: the status strip above the clients shows how many clients have an owner, how many are covered and how many have no backup. Aim for zero "without backup".

## 4. Daily use

- **Find a client fast:** press `Ctrl K` and type.
- **Check coverage:** each client card shows **Covered**, **People covering** (owner away, backup active), **No backup** or **Nobody covering**.
- **See who is out:** the holiday timeline highlights today and flags days with 2+ people out.
- **Switch theme or language:** moon icon (dark mode) and language pill (English / Français).

## 5. Going on holiday: the handover flow

1. Click **I'll be away** and set your **From / To** dates.
2. Under **Your clients**, choose who covers each client (defaults to the backup).
3. Complete **Before you leave**:
   1. **Workday:** delegate inbox tasks and approvals to your backup (*My Delegations → Manage Delegations*).
   2. **Gmail:** turn on the vacation responder (a suggested message is provided).
   3. **Google Chat:** set your status.
4. Review the **Handover emails** (one draft per backup, with each client's upcoming deadlines) and click **Create Gmail drafts** / open them in your email app.

## 6. Data, backup and reset

- Data is saved automatically in your browser (`localStorage`). Using another browser or computer starts a fresh copy.
- Clearing browser data removes it. Keep your client manuals and documents in Drive; the Hub only stores links.
- **Reset** (under the page title) restores the example data.

## 7. Customise

- Default client list and monthly deadlines: `CLIENTS` and `CAL` constants in `dh.js`.
- People Operations resources and Service Desk shortcuts: `seedPO()` in `dh.js`.
- Colours: CSS variables at the top of `index.html` (`--accent`, etc.).
- To adapt it with AI, use the prompts in `PROMPT_LIBRARY.md`.

## 8. Support

Owner: Clésia Varandas, People Ops · Innovative Tech.
