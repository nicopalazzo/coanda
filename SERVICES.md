# Outside services

Coanda has no server of its own. It leans on the things below. For each: what Coanda uses it for, and what happens when it is missing or fails.

## The Claude desktop app (the plugin host)

- **Used for:** everything. Coanda is a mod: the app loads it, draws the band, runs its hooks, keeps its plugin store, and gives it the clock, files and the model.
- **If it fails or changes:** the band does not show. The mod surface is new (October 2026) and its interface can change between app releases, so an app update can break the band until Coanda is updated.

## Haiku, through your own Claude account

- **Used for:** after each of Claude's replies, one short call to spot a question meant for you and the next step (`hooks/model.ts`). It sends up to 3,000 characters of your last message and 6,000 of the reply.
- **If it fails** (no answer, an error, or more than 15 seconds): Coanda uses a quiet default. No guessed question shows for that reply, and nothing else changes. Decision cards from Claude (`ask_decision`), your goals and Setup still show, because they do not need this call.

## Mirror (optional)

- **Used for:** a held-message nudge in the band, and a heartbeat file so Mirror knows the band is there (`~/.mirror/`, or `$MIRROR_HOME`).
- **If Mirror is not installed** (its folder is not there): Coanda writes nothing and shows no nudge. If a write fails, the heartbeat goes stale and Mirror falls back to the chat.

## GitHub

- **Used for:** install and updates. `claude plugin marketplace add nicopalazzo/coanda` fetches this repository.
- **If GitHub is down:** you cannot install or update. An installed Coanda keeps working; it does not call GitHub while it runs.

## Your goals file (`~/.claude/goals.md`)

Not a service, but the one file Coanda needs.

- **Missing:** Setup offers "Set up with Claude" or "Find them for me", and Claude writes the file after you agree. Until then the goal row says "no Primary set". Everything else works.
- **Unreadable** (wrong format, or no permission): the goal row says "Focus file not readable", and Setup offers "Ask Claude to fix it".
