# Coanda

Coanda adds one calm band above the prompt in the Claude desktop app (the Code tab). It shows three main things:

- **Your goal**: the one thing that counts today, and the longer outcomes (called Lanes) it serves.
- **What Claude is doing now**: one short line, so you can tell whether it is still on your goal.
- **One question at a time**: when Claude needs a decision from you, it shows up as a question with answers as buttons. You answer it, and the next one waits.

Coanda is a *mod*: a small add-on that changes how Claude's own window looks. After each of Claude's replies, it asks Claude's small model (Haiku) one short question about that reply, to spot a question meant for you. That call sends up to 3,000 characters of your last message and 6,000 of the reply, through your own Claude account. Coanda has no server of its own. Everything it reads and writes is listed in [What Coanda can reach](#what-coanda-can-reach).

> **Status: early test, version 0.1.66.** Licence: [PolyForm Noncommercial 1.0.0](LICENSE). It is free for personal, educational and other noncommercial use; commercial use needs the author's permission.

## Install (3 steps)

You need the Claude desktop app (a recent version) and the `claude` command in your terminal. Open a terminal and run:

```bash
claude plugin marketplace add nicopalazzo/coanda
claude plugin install coanda@coanda
```

Then **quit and reopen the Claude desktop app** (restart is required for a mod to load). Open the Code tab and start a session: Coanda's Setup appears above the prompt.

You can also add the marketplace from the app: the plugin settings, then "Add marketplace", and paste `nicopalazzo/coanda` (a GitHub address).

## First run: Setup

Setup runs once, the first time you open Coanda. It starts with a short light animation (press "Pull the cord"), then looks for your goals.

Your goals live in a plain text file: `~/.claude/goals.md` (`~` means your home folder). Coanda reads that file but never writes it. When the file needs to be made or changed, Coanda asks Claude in the chat, and Claude writes it. You never have to write it yourself:

- **If the file already exists**, Setup shows your Goal and Lanes. Press **Looks right** to keep them, or **Change** to talk it over with Claude.
- **If there is no file**, Setup shows two buttons:
  - **Set up with Claude**: Claude asks you a few questions in the chat and writes the file for you.
  - **Find them for me**: Claude looks through your files for things that look like goals, shows what it found as a proposal, and writes nothing until you press **Save these**.
- **Skip for now** leaves it for later.

## What the band does

- **Goal row**: today's goal. "Details" shows the Lane it serves.
- **Working line**: the step Claude is on, from Claude's own task list ("step 2 of 5").
- **Questions**: a decision Claude asks for (through Coanda's `ask_decision` tool), or a question Haiku found in Claude's reply (marked "inferred"). Each answer is a button.
- **Breathing circle**: during a run longer than 30 seconds, a slow circle with "Breathe in · Hold · Breathe out · Hold". "Turn off" hides it for good; `/coanda-breathe` brings it back.
- **Stand-up nudge**: after 3 long runs in a row (over 2 minutes each, with no break over 5 minutes), one quiet line suggests you stand up. "Not now" hides it.
- **Mirror nudge**: if you also use Mirror (a separate tool by the same author) and Mirror holds a message for this session, the band shows it with Check it, Send anyway, Snooze and Dismiss. Without Mirror, nothing shows.
- **Shutdown**: when your whole message is "Nico out" or "shutdown", or you run `/coanda-shutdown`, the band asks "What's tomorrow's first step?". It never opens on its own.
- **Day record and wins journal**: Coanda notes small wins (a finished task step, a git commit that worked). From 17:30, or with `/coanda-today`, the band shows them. "Save to journal" adds them to a monthly file next to your goals file.
- **KPI page**: for a two-week test, Coanda counts corrections, interrupted turns, rework and time to decide. It keeps counts only, never your words. `/coanda-kpi` shows them.

## Commands

Type these in the prompt.

| Command | What it does |
|---|---|
| `/coanda-setup` | Opens Setup again. |
| `/coanda-demo` | Shows every screen of the band with sample data. Your own data is put aside and restored when you leave. |
| `/coanda-language` | Chooses the band's language: `en`, `fr`, `es`, `zh`, or `auto`. |
| `/coanda-today` | Shows today's wins, with "Save to journal". |
| `/coanda-shutdown` | Shows the shutdown question now. |
| `/coanda-breathe` | Turns the breathing circle on or off. |
| `/coanda-baseline` | Hides the band but keeps counting (the "band off" days of the KPI test), or brings it back. |
| `/coanda-kpi` | Shows or hides the KPI page: band-off days next to band-on days. |
| `/coanda-specimen` | Shows or hides every drawing option of the band. For design checks. |
| `/coanda-grid` | Shows or hides a measuring page (rulers, text sizes, contrast). For design checks. |

The code also holds three test pages (stage, light, lab) from early experiments. They are not registered as commands, so you cannot open them.

## Language

Coanda speaks English, French, Spanish and Simplified Chinese. Type `/coanda-language fr` (or `es`, `zh`, `en`) in the prompt to choose; your choice is kept and wins over everything else. `/coanda-language auto` hands it back: Coanda then follows the Claude Code `language` setting (terminal), then the language of your goals file, then the system language (`LANG`), and English when none says. Your goals file can be written in any of the four languages; English words always work too.

## What Coanda can reach

Checked in the code of this version.

**Reads**

- Your goals file, `~/.claude/goals.md` (or `$CLAUDE_CONFIG_DIR/goals.md`).
- Claude Code's `settings.json` in the same folder, for the `language` setting only.
- Environment variables: `HOME`, `CLAUDE_CONFIG_DIR`, `MIRROR_HOME`, and the locale (`LC_ALL`, `LC_MESSAGES`, `LANG`). No others.
- Mirror's `~/.mirror/nudge-now.json` (or `$MIRROR_HOME/nudge-now.json`), if it exists.

**Writes**

- The wins journal, only when you press "Save to journal": `<folder of your goals file>/journal/wins-YYYY-MM.md`. With the default goals file, that is `~/.claude/journal/`.
- `~/.mirror/band.json` (or `$MIRROR_HOME/band.json`) every 30 seconds while the band is on, and when you press a Mirror nudge button. Only if that folder already exists; Coanda never makes it.
- The demo folder, `~/.claude/plugins/data/coanda/demo/`, only while `/coanda-demo` runs.
- The app's plugin store: Setup, decision cards, today's goal, the shutdown answer, wins, KPI counts and your language choice.

**Runs**

- `mv`, to replace `band.json` in one step so Mirror never reads half a file. No shell.
- `/mirror:check`, when you press "Check it" on a Mirror nudge.

**Gives Claude two tools**

- `ask_decision`: Claude asks you a question with 2 or 3 answers, shown in the band.
- `propose_goals`: Claude proposes a Goal and Lanes, shown in the band. Nothing is saved until you press "Save these".

**Acts in the chat for you**

- A button press can send a message to the chat as if you typed it (for example an answer, or "Set up with Claude").
- It can fill the prompt box. It never wipes a draft: your words stay and the text goes on a new line.

**Sends**

- Text to Claude's Haiku model through your own Claude account, after each reply (see the top of this page). The call stops after 15 seconds.

## Outside services

What Coanda depends on, and what happens when each fails, is in [SERVICES.md](SERVICES.md).

## Uninstall

```bash
claude plugin uninstall coanda@coanda
claude plugin marketplace remove coanda
```

Restart the Claude desktop app.

**What stays after uninstall** (delete these yourself if you want no trace):

- Your goals file, `~/.claude/goals.md`. It is yours.
- The wins journal folder next to it (`~/.claude/journal/` with the default goals file).
- `~/.mirror/band.json`, if you use Mirror.
- Coanda's stored data (Setup, cards, KPI counts) and the demo folder, in `~/.claude/plugins/data/coanda/`. Removing the marketplace may delete this folder, and a plain uninstall may not. Not verified: look at the folder after you uninstall.

**Turning parts off without uninstalling**

- The breathing circle: "Turn off" on the Working line, or `/coanda-breathe`.
- The whole band, with the `band.json` heartbeat: there is no single switch inside Coanda. Disable the plugin with `claude plugin disable coanda@coanda`, then restart the app. (`/coanda-baseline` hides the band and stops the heartbeat, but keeps counting for the KPI test.)

## Report a problem

Open an issue on this repository (github.com/nicopalazzo/coanda/issues), or write to Nicolas Palazzo at https://nicolaspalazzo.com/en/contact. For a security or privacy problem, see [SECURITY.md](SECURITY.md). Please include:

1. The Coanda version (the `version` line in `plugins/coanda/.claude-plugin/plugin.json`, or `claude plugin list`).
2. What you did, what you expected, and what you saw. A screenshot of the band helps a lot.

## For people working on Coanda

- `plugins/coanda/`: the mod itself.
- `docs/`: design notes and prototypes.
- [DECISIONS.md](DECISIONS.md): the main choices and why. [CHANGELOG.md](CHANGELOG.md): what changed in each version.
- Checks, run from the repository root:

```bash
claude plugin validate plugins/coanda
claude plugin test plugins/coanda
npx -p typescript@5.9 tsc -p plugins/coanda/tsconfig.json --noEmit
node plugins/coanda/hooks/imports.check.mjs
```

GitHub runs only the last check (the import rules) on each push and pull request. `claude plugin validate` and `claude plugin test` need the Claude CLI and a signed-in account, so they are not run there: run them yourself before a release.

The type check needs the host's generated types in `plugins/coanda/.claude-plugin/types/`. Claude writes that folder when it loads the plugin from a folder; it is not committed.
