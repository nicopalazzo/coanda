# Decisions

The main choices behind Coanda: what was decided, when, and why. Dates come from the git log. Where no reason was written down at the time, this file says "reason not recorded".

## 2026-11-13: a fresh plugin for the Claude desktop app

- **What:** Coanda is a mod (plugin) for the Claude desktop app, drawn as a band above the prompt. It started as a new repository, seeded from an earlier prototype that had the working name "Intent".
- **Why:** the app's mod surface lets a plugin draw above the prompt, which is where the person already looks. The rename and the fresh start came because another agent product is already called Intent, and renaming in place would have carried the old plugin id and stored data along. The new plugin starts with an empty store: nothing old is migrated.

## 2026-11-13: a pure core and an app shell

- **What:** files under `plugins/coanda/hooks/` are split in two lists in `imports.check.mjs`. Core files are pure: no calls to the app, no clock, no files. Shell files talk to the app. `band.ts` is the one function that decides what the band shows; `render.tsx` draws that decision and reads nothing. Only `state.ts` touches the app's state, only `model.ts` calls the model, only `register.tsx` sends a message to the chat.
- **Why:** each rule puts one kind of risk in one file, so a check can prove it. The core can be tested without the app. A fuller reason is not recorded.

## 2026-11-13: one way to the model, with a quiet default

- **What:** one call to Haiku per reply, in `model.ts` only, through the person's own Claude account, with a 15-second limit. When the call gets no answer, Coanda uses a quiet default (no guessed question). A question found this way is marked "inferred", and a decision card from Claude always wins over it.
- **Why:** one door makes it easy to see and limit what is sent. The 2026-11-22 README change says what the call carries (3,000 characters of the message, 6,000 of the reply), because the earlier README said Coanda sent no data. Why Haiku and why 15 seconds: reason not recorded.

## 2026-11-13: answers name the choice

- **What:** the `ask_decision` tool refuses a bare "go", "ok" or "proceed" option. Each answer has a label and its consequence. Tool permissions stay with the app.
- **Why:** carried over from the earlier prototype's display rules: a button must say what happens when you press it.

## 2026-11-14: goals in one plain Markdown file

- **What:** goals live in `~/.claude/goals.md` (in `$CLAUDE_CONFIG_DIR` when set). Coanda only reads it. Claude writes it in the chat, and a proposal is saved only after "Save these".
- **Why:** one file, found from every project. The earlier Setup asked the person to type a path, and that was hard to get right. A plain file stays the person's own and readable without Coanda.

## 2026-11-14: test pages kept but not registered

- **What:** the stage, light and lab pages stay in the code but are not registered as commands. `/coanda-specimen` and `/coanda-grid` stay registered, as design checks.
- **Why:** they were early experiments for the Setup light animation. The lab page once trapped scrolling in the band. Why the code was kept rather than deleted: reason not recorded.

## 2026-11-14: licence, first for testers

- **What:** a LICENSE with all rights reserved, Nicolas Palazzo 2026, for a private test.
- **Why:** the repository was private and testers were added one by one.

## 2026-11-22: PolyForm Noncommercial 1.0.0

- **What:** the licence became PolyForm Noncommercial 1.0.0 and the repository went public.
- **Why:** Coanda went public for a talk in December, under the same licence as Mirror (the author's other tool).

## 2026-11-22: shutdown only on explicit words (0.1.62)

- **What:** the shutdown question ("What's tomorrow's first step?") shows only when the whole message is "Nico out" or "shutdown", or on `/coanda-shutdown`. The same words inside a sentence do not count.
- **Why:** an 18:30 clock rule opened the question while nobody had ended the day.

## 2026-11-22: the band contract with Mirror (0.1.64)

- **What:** Coanda writes a heartbeat to `band.json` in Mirror's folder every 30 seconds, and shows Mirror's held-message nudge for this session. Each press is written back to `band.json`. Nothing is written when Mirror's folder is not there, and the file is replaced in one step with `mv`.
- **Why:** the heartbeat tells Mirror the band is there; when it goes stale, Mirror falls back to the chat. Coanda never makes Mirror's folder, so a person without Mirror gets no new files. The one-step write means Mirror never reads half a file.

## 2026-11-22 and 2026-12-07: the breathing circle (0.1.63, 0.1.65)

- **What:** during a run longer than 30 seconds, a breathing circle (first added 2026-11-14) now sits centred under the Working line, larger (60 px), with the phase words in step. "Turn off" hides it; `/coanda-breathe` brings it back. 0.1.65 added a blank row under the Working line and moved the circle 3 px lower.
- **Why:** in the first version the steps, the circle and its caption all sat on one row. The owner wanted the steps on top and the breathing exercise in the centre of the band. Why a breathing circle at all: reason not recorded, beyond its own line, "A little mindful moment while you wait".

## 2026-12-07: private research kept out of the public repository (0.1.66)

- **What:** the working journal (`STATUS.md`) and the project handover (`docs/handover-coanda.md`) are no longer tracked and are listed in `.gitignore`. They stay on the owner's computer. Links to private pages were removed from the design prototypes.
- **Why:** they held private folder paths, private page links and personal working notes. They are still in the git history; whether to rewrite the history is a separate decision for the owner.

## 2026-12-07: layout and demo are shell files (0.1.66)

- **What:** `layout.tsx` and `demo.tsx` are now listed as shell files in `imports.check.mjs`, and `render.tsx` may import `layout`. A new rule checks that `layout.tsx` stays placing math: type imports only, no app call, no clock.
- **Why:** the check had failed since these files were added on 2026-11-14 (4 problems). Both draw through `render.tsx` (they import its types or `renderBand`), so they cannot be core. `layout.tsx` only works out rows, cells and the line image, so `render.tsx` still reads no state, no file and no setting. The rules for state, files and settings did not change.

## 2026-12-07: a check on GitHub (0.1.66)

- **What:** `.github/workflows/check.yml` runs the import check on each push and pull request.
- **Why:** the import check had been failing without anyone seeing it. `claude plugin test` and `claude plugin validate` need the Claude CLI and an account, so they still run only on the maintainer's computer.

## 2026-12-08: day-one checks (0.1.67)

- **What:** `scripts/check-repo.mjs` runs on GitHub with the import check; `scripts/check-local.sh` runs everything on the maintainer's machine; the pull request template lists the definition of done.
- **Why:** fix #12 was merged with no version bump or CHANGELOG line, and a type error sat on `main` unseen. The type check and plugin tests cannot run on GitHub: they need the types the Claude app generates (git-ignored) and a signed-in Claude CLI. The repo check is in Node, not Python, because Node is on the approved tools list.
