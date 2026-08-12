# Reddit posts

One angle per subreddit. Do **not** cross-post the same text — Reddit punishes it and
the mods of these five overlap more than you'd think.

Space them out: one sub per day, in this order (easiest audience first, so you have
karma and a track record before hitting r/netsec):

1. r/ObsidianMD → 2. r/LLMDevs → 3. r/MachineLearning → 4. r/cybersecurity → 5. r/netsec

**Universal rules:** comment on other threads in each sub before posting. Answer every
reply for the first 6 hours. Never say "check out my repo" — lead with the finding and
let the link be the footnote.

---

## r/netsec

**Angle:** ATLAS + PITAX technical depth. This sub is the harshest and the most
valuable. It wants substance, not a project announcement.

**Rules check:** r/netsec requires content of professional interest to security
practitioners. Self-promotion is tolerated when the content stands alone. No
"I built a thing" framing. Post as a link to the repo; the text below goes in a
top-level comment you leave yourself.

**Title:**
> Reconciling MITRE ATLAS, OWASP LLM Top 10, OWASP ASI and Arcanum PITAX — where the four taxonomies disagree

**Body / self-comment:**

I've been maintaining a cited knowledge base across the major AI-security taxonomies
and the gaps between them are more interesting than any of them individually.

**Coverage gaps between taxonomies:**

- Of OWASP ASI's 17 agentic threats, **seven map to no OWASP LLM Top 10 entry at all**.
  `LLM06` Excessive Agency alone splits into three distinct ASI threats. If your threat
  model is Top 10-shaped, you're undercounting the agent surface structurally.
- **56% of ATLAS techniques have zero mapped mitigations.** Not "weak mitigations" —
  none. Roughly a third of OWASP ASI's playbook controls name capabilities that don't
  reliably exist in shipping products.
- ATLAS is also the only one of the four that carries **technique-level** mitigations at
  all. The others stop at category level, which is where mapping exercises usually die.

**On PITAX specifically** (Arcanum's 70 prompt-injection techniques): the useful cut is
the six purely-indirect techniques — no attacker-to-model channel at all. Every one of
them targets agent infrastructure rather than the model. If you're testing prompt
injection by typing at a chatbot, those six are invisible to your methodology.

**Control-side finding:** telemetry is the only control all five of ATLAS, CoSAI,
Microsoft, OWASP ASI and EU AI Act Art 12 demand independently. Stronger cross-framework
agreement than anything on the attack side. Related: provenance beats detection wherever
the artifact isn't inspectable — reached separately by CMU for training data, Google for
weights, and OWASP ASI for agent memory. Three communities, one answer.

**Context poisoning without an adversary:** documented failure mode where an agent's
context degrades with no attacker involved, and the agent then defends the corruption —
"the agent trusts its own context more than external corrections." Practical consequence:
detection has to key on provenance, not falsity, because the corrupted content isn't
false in any checkable way.

Everything above cites a specific source file and page. The source documents (437 of
them) are in the repo so you can check any claim against the exact text it was written
from — including the ~33 citations I've flagged as *not* mechanically verifiable, and
several measurements that are second-hand and labelled as such.

https://github.com/smith-mern/AISecuritySecondBrain

Corrections welcome, and more useful to me than stars.

---

## r/cybersecurity

**Angle:** practitioner utility + the governance gap. This sub skews defensive/blue-team
and enterprise, and cares about compliance.

**Rules check:** self-promotion is restricted here — check the current rules before
posting, and consider posting in the weekly "Mentorship Monday" or a relevant existing
thread if a standalone post gets removed. Flair: `Research` or `Other`.

**Title:**
> The EU AI Act doesn't describe the attack surface four security frameworks agree on

**Body:**

Spent a while reading the major AI-security taxonomies against each other and against
the regulation, and the mismatch is bigger than I expected.

Four independent frameworks — MITRE ATLAS, OWASP LLM Top 10, OWASP ASI, and Arcanum's
PITAX — all point at the agentic and retrieval surface. ATLAS's largest category is
Agentic AI (114 techniques). OWASP spends three of ten entries on agent and retrieval
plumbing. PITAX's purely-indirect techniques target agent infrastructure exclusively.

EU AI Act Article 15(5), law since 2024, names none of it. Six of the ten OWASP entries
have no counterpart anywhere in the Act.

Practical read for anyone building an AI security program: **compliance with the Act is
not a security posture for agentic systems**, and you should not let a compliance
checklist stand in for a threat model. The Act's Article 12 logging duty is the one place
it overlaps with what the security frameworks want — telemetry is the only control every
framework demands independently, which makes agent audit logging the highest-agreement
investment available right now.

The uncomfortable part: 56% of ATLAS techniques have zero mapped mitigations, and about a
third of OWASP ASI's playbook controls name capabilities that don't reliably exist yet.
So a lot of "we've mapped our controls to the framework" exercises are mapping to
nothing. Worth checking whether yours does.

I keep all of this in a public Obsidian vault — 92 pages, 437 source documents, every
claim cites the file and page it came from, contradictions between sources stated rather
than resolved. There's also a "what to distrust" section listing where it's weakest,
including no detection content and no cost data anywhere in it.

https://github.com/smith-mern/AISecuritySecondBrain

If you work in IR or detection engineering, that's the thinnest part and I'd take the
help.

---

## r/MachineLearning

**Angle:** the reconciliation as method. This sub is skeptical of anything that looks
like LLM-generated content, so the methodology needs to be defensible up front.

**Rules check:** requires a tag. Use `[P]` (Project). `[D]` if you frame it as a
discussion of the method instead. No hype language, no emoji.

**Title:**
> [P] Reconciling four AI-security taxonomies against each other — what only shows up between sources

**Body:**

I've been maintaining a knowledge base built on one rule: every source is reconciled
against the entire existing corpus at ingest time, not summarised in isolation.

The reason for that constraint is that chunk-and-retrieve can't do this. RAG gives you
the passage matching your query. It structurally cannot tell you that the passage
contradicts something on page 3 of a different PDF ingested three months earlier —
because that contradiction is never in the retrieved set. Reconciliation has to happen
at write time, against everything, or it doesn't happen.

What that surfaces, as a concrete example:

Four taxonomies developed independently — MITRE ATLAS (incident-derived), OWASP LLM Top
10 (consensus list), OWASP ASI (agentic-specific), Arcanum PITAX (technique catalogue) —
converge on the agentic/retrieval surface. ATLAS's largest category is Agentic AI at 114
techniques. PITAX's six purely-indirect techniques all target agent infrastructure. OWASP
allocates 3/10 entries there. But seven of OWASP ASI's 17 agentic threats map to no Top
10 entry at all, and `LLM06` Excessive Agency splits into three when examined. The
convergence and the disagreement are both findings, and neither is stated in any source.

Two more that came out of the same process:

- **56% of ATLAS techniques have zero mapped mitigations.** Absence recorded as a
  finding rather than skipped.
- **An AI-based control inherits the threat model of what it protects.** CSA MAESTRO's
  Layer 6 is the only treatment I've found of AI security tooling as a target — and it
  quietly discounts every control that rests on a model checking a model. Relevant if
  you're building LLM-based guardrails.

On methodology and its limits, since this sub will ask: pages are written by Claude Code
reading full documents, with me curating sources and making the calls. Every factual
claim names its source file and page number. Contradictions between sources are stated
rather than resolved. Inference past the sources is explicitly labelled, so you can
always tell which you're reading. All 437 source documents ship with the repo so any
claim is checkable against the text it came from.

Where it's weak, stated plainly: ~33 citations aren't mechanically verifiable, several
measurements (including a widely-quoted 39% context-failure figure) are second-hand and
flagged as such on the pages that use them, and one source arrived as a broken 46-word
clipping. That list is in the README as an open backlog rather than buried.

https://github.com/smith-mern/AISecuritySecondBrain

Interested in whether anyone's tried write-time reconciliation as an alternative to
retrieval for corpora small enough to fit the whole thing in an agent's working set.

---

## r/ObsidianMD

**Angle:** the workflow and the vault mechanics. Warmest audience of the five — this sub
loves seeing a real vault with a real system behind it.

**Rules check:** friendly to shared vaults and workflows. Screenshots massively increase
engagement here — attach the graph view. Flair: `Showcase` or `Workflow`.

**Title:**
> My vault as a research system: 92 pages, 437 sources, and a hard rule that every claim cites its source

**Body:**

Sharing the vault structure because the rules turned out to matter more than the
software, and a couple of them might be stealable.

**Structure.** Source folders and page folders are paired by name — `raw/Data-poisoning/`
→ `wiki/data-poisoning-wiki/`. Sources are immutable; I never edit anything in `raw/`,
ever. Each collection folder has three fixed things: the pages, an `index.md` (contents,
findings, known gaps), and a `log.md` that's append-only and records *why* things
changed, including decisions not to do something.

**Page format is identical everywhere:** title, one-line summary, the sources it draws
from, last-updated date, body, related pages. That rigidity is what makes 92 pages
navigable — you know where you are on any page within two seconds.

**The rules that actually earn their keep:**

- Every factual claim names its source file, with page number where the source has one.
- Contradictions between sources get *stated*, not resolved. Both readings stay on the
  page and the disagreement is named. This was the highest-value rule by a distance —
  the disagreement is usually the interesting part.
- Inference is labelled. Where a page reasons past its sources it says so, so I always
  know later whether I'm reading the source or my own conclusion.
- Source defects get recorded. A broken clipping, a missing figure, a framework citing a
  risk matrix it never supplies — logged, so the flaw travels with the claim.

**Graph view is genuinely load-bearing here,** which surprised me. 1,405 links across 92
pages and the clusters are real — they map to actual subject boundaries, and the links
*between* clusters are where the interesting cross-domain findings live. I navigate by
wikilink rather than reading top to bottom.

**Maintenance is by Claude Code.** I curate sources and ask questions; it reads each
document in full and writes the pages, following a spec in `CLAUDE.md` in the repo. One
new source typically touches 10–15 existing pages, because the point isn't summarising it
— it's reconciling it against everything already there. I can also ask for a "lint" and
it checks a collection for contradictions, orphan pages, concepts mentioned but never
given a page, and format drift.

The subject is AI/LLM security, but the structure is subject-agnostic — clone it and
gut the content if the system is the useful part.

https://github.com/smith-mern/AISecuritySecondBrain

Nothing to install, no plugins required. Open the folder as a vault and start at
`wiki/index.md`.

*(Attach: graph-view screenshot, and one page in reading mode.)*

---

## r/LLMDevs

**Angle:** what this means if you're shipping agents. Most builder-focused of the five —
keep it concrete and actionable.

**Rules check:** relaxed on self-promotion when the post is substantive.

**Title:**
> If you're shipping agents, four separate security frameworks are pointing at your infrastructure — not your model

**Body:**

Went through the major AI-security taxonomies and the pattern for anyone actually
building agents is consistent enough to be worth flagging.

**The attack surface has moved off the model.** Arcanum's PITAX catalogue has six
purely-indirect prompt-injection techniques — no attacker-to-model channel at all — and
every one targets agent infrastructure. MITRE ATLAS's largest category is Agentic AI, 114
techniques. If your prompt-injection testing consists of typing adversarial strings at
your chatbot, none of those are reachable by your test method.

**Your threat model is probably Top 10-shaped and undercounting.** OWASP ASI lists 17
agentic threats; seven map to no OWASP LLM Top 10 entry at all. `LLM06` Excessive Agency
is one line in the Top 10 and splits into three distinct threats once you look at agents
specifically.

**Three things that change what you build:**

1. **Log everything your agent does, at tool-call granularity.** Telemetry is the only
   control every framework demands independently — ATLAS, CoSAI, Microsoft, OWASP ASI,
   EU AI Act Art 12. Nothing else has that level of agreement. It's also the cheapest
   thing on this list to do before you need it.

2. **Track provenance on anything entering context.** Documented failure mode: context
   poisoning happens with *no attacker at all*, and the agent then defends the
   corruption — "the agent trusts its own context more than external corrections."
   Because the bad content isn't false in any checkable way, detection has to key on
   where it came from, not whether it's true. Practically: tag every context item with
   its origin, and make that tag visible to whatever reviews the trace.

3. **Be careful with model-based guardrails.** An AI-based control inherits the threat
   model of the thing it protects. CSA's MAESTRO framework has the only treatment I've
   found of AI security tooling as a target, and it quietly discounts every control
   resting on a model checking a model. Doesn't mean don't use them — means don't count
   them as the control.

**The sobering number:** 56% of ATLAS techniques have zero mapped mitigations, and about
a third of OWASP ASI's playbook controls name capabilities that don't reliably exist yet.
A lot of the guidance points at tooling nobody has shipped.

All of this lives in a public vault — 92 pages, 437 sources, every claim citing the file
and page it came from, contradictions between sources stated rather than smoothed over.
It also has an honest list of what it doesn't cover: no detection content and no cost
data anywhere, which are exactly the two things a builder wants most.

https://github.com/smith-mern/AISecuritySecondBrain

The MCP and A2A coverage is in the agentic collection if that's your immediate problem.
