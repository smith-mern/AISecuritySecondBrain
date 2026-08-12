# X / Twitter thread

Angle: teach the cross-taxonomy finding. The repo is the CTA at the end, not the premise.
People screenshot and quote-tweet findings; they scroll past repo announcements.

Best window: Tue–Thu, 9–11am ET. Reply to your own tweet to chain.
Tweet 1 is the whole bet — if it doesn't land, nothing after it gets read.

---

## The thread (8 tweets)

**1/**
Four major AI-security taxonomies were written by four different groups who weren't
coordinating.

They all independently point at the same attack surface.

Nobody says this out loud because nobody reads all four side by side. Here's what
falls out when you do. 🧵

---

**2/**
Start with Arcanum PITAX — 70 prompt-injection techniques, organised into families.

Six of them are *purely indirect*: the attacker never talks to the model.

All six target agent infrastructure. Not the model. The plumbing around it.

---

**3/**
MITRE ATLAS, built from real incidents, tags 114 techniques as Agentic AI.

That is its single largest category.

Two taxonomies, different methodologies — adversarial technique catalogue vs. incident
corpus — converging on the same surface.

---

**4/**
OWASP LLM Top 10 gives three of its ten entries to agent and retrieval plumbing.

Three out of ten, in the list that defines the vocabulary everyone else borrows.

That's three independent sources now.

---

**5/**
Then OWASP ASI, the agentic-specific list: 17 agentic threats.

**Seven of them map to no Top 10 entry at all.**

And LLM06 "Excessive Agency" — one entry — splits into three separate ASI threats when
you actually look at it.

The general list is undercounting by construction.

---

**6/**
Now the part that should worry you.

EU AI Act Article 15(5) has been law since 2024. It names none of this.

Six of the ten OWASP entries have no counterpart anywhere in it.

Four security communities converged on a surface the binding regulation doesn't
describe.

---

**7/**
One more, from the mitigation side rather than the attack side:

Telemetry is the only control every framework demands independently — ATLAS, CoSAI,
Microsoft, OWASP ASI, and AI Act Art 12.

Stronger agreement than anything the *attack* taxonomies share. Log your agents.

---

**8/**
None of that is in any single source. It only appears when each new document gets
reconciled against everything already read.

That's the whole method, and it's a public repo — 92 pages, 437 sources, every claim
cites the file and page it came from.

👉 https://github.com/smith-mern/AISecuritySecondBrain

---

## Alternate opener (test this one if #1 underperforms)

**1/**
"56% of MITRE ATLAS techniques have zero mapped mitigations."

I only found that because I made a rule: absence of a control gets written down as a
finding, not skipped as a pass.

Here's what else shows up when you read four AI-security taxonomies against each
other. 🧵

---

## Notes for posting

- Tweet 5 and tweet 6 are the screenshot-able ones. If you make one image, make it the
  ASI-vs-Top-10 gap (7 of 17 unmapped).
- Attach the Obsidian graph-view screenshot to tweet 8, not tweet 1. Visual proof at the
  CTA converts; visual noise at the hook doesn't.
- Don't put the link before tweet 8. Early links suppress reach.
- If you quote-tweet yourself later, lead with tweet 6 (the regulation gap) — it's the
  one that travels outside security circles.
- Reply to anyone who pushes back with the specific citation. The whole credibility of
  this thread is that the numbers are checkable.

## LinkedIn variant

Same content, one post instead of eight, no thread numbering. Open with tweet 6's
finding (the EU AI Act gap) — the compliance angle outperforms the technical angle on
that platform. Close with the repo link and one line about contributions being welcome.
