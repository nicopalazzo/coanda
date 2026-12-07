# Security and privacy

## Report a problem privately

If you find a security or privacy problem in Coanda, please do not open a public issue. Write to the maintainer instead:

- **Maintainer:** Nicolas Palazzo (GitHub: nicopalazzo)
- **Contact:** https://nicolaspalazzo.com/en/contact

Say which version you use (`claude plugin list`), what you found, and how to see it. You will get an answer as soon as possible. This is a one-person project, so there is no fixed delay.

## What data Coanda stores, and where

Everything stays on your computer, except the Haiku call below.

| What | Where | When |
|---|---|---|
| Setup, decision cards, today's goal, the shutdown answer, wins, KPI counts (counts only, no words), language choice | The Claude app's plugin store for Coanda (expected in `~/.claude/plugins/data/coanda/`) | While you use Coanda |
| Sample goals and a backup of your data | `~/.claude/plugins/data/coanda/demo/` | Only while `/coanda-demo` runs |
| Wins journal | `<folder of your goals file>/journal/wins-YYYY-MM.md` | Only when you press "Save to journal" |
| Heartbeat and your answers to Mirror nudges | `~/.mirror/band.json` (or `$MIRROR_HOME`) | Every 30 s, only if Mirror's folder exists |

Coanda reads your goals file (`~/.claude/goals.md`) but never writes it; Claude writes it in the chat when you ask.

**Sent outside your computer:** after each of Claude's replies, up to 3,000 characters of your last message and 6,000 of the reply go to Claude's Haiku model, through your own Claude account. Coanda has no server and sends nothing anywhere else.

The full list of what Coanda reads, writes and runs is in the README, under "What Coanda can reach".
