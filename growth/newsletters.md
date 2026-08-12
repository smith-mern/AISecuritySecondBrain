# Newsletter pitches

Newsletters are the highest-leverage channel for this repo. A tl;dr sec mention reaches
more qualified people than a front-page HN post, and the audience is exactly right:
practitioners who care whether a claim is checkable.

**Do not mass-send.** Curators talk to each other and recognise a template. Send one at a
time, personalised, and lead with the finding rather than the repo.

**Timing:** pitch *after* the HN or Reddit post has some traction. "This got N points on
HN last week" is a much easier yes than a cold link, because it pre-validates the
audience interest for them.

**Do not fabricate contact details.** Every outlet below lists a submission link or
contact in its footer or about page — use that. Where I've noted a channel, confirm it's
current before sending.

---

## Primary pitch — tl;dr sec

Clint Gibler's newsletter. The single best target: security-practitioner audience, covers
AI security regularly, and has an explicit submissions channel. Check the newsletter
footer or tldrsec.com for the current suggestion form; DMing him on X/LinkedIn is the
common fallback.

**Subject:** `AI-security knowledge base — where ATLAS, OWASP ASI and the EU AI Act disagree`

**Body:**

Hi Clint,

Short pitch, and a finding you can use whether or not you link the thing.

I've been maintaining a cited AI-security knowledge base — 92 pages built from 437 source
documents — with one rule that made it worth doing: every source gets reconciled against
the entire existing corpus at ingest, so contradictions between frameworks surface instead
of getting smoothed over.

The most useful thing that fell out:

**All four major taxonomies independently point at the agentic and retrieval surface.**
Arcanum PITAX's six purely-indirect techniques all target agent infrastructure rather than
the model. MITRE ATLAS tags 114 techniques as Agentic AI — its largest category. OWASP
spends 3 of 10 entries on agent and retrieval plumbing. But **seven of OWASP ASI's 17
agentic threats map to no Top 10 entry at all**, and LLM06 Excessive Agency splits into
three when you actually look at it. Meanwhile EU AI Act Art 15(5), law since 2024, names
none of it.

Two more from the control side: telemetry is the only control ATLAS, CoSAI, Microsoft,
OWASP ASI and AI Act Art 12 all demand independently — stronger agreement than anything
the attack taxonomies share. And 56% of ATLAS techniques have zero mapped mitigations,
with roughly a third of OWASP ASI's playbook controls naming capabilities that don't
reliably exist.

Every claim there cites a source file and page, and all 437 sources ship with the repo so
any of it is checkable. There's also a "what to distrust" section listing where it's
weakest — ~33 unverifiable citations, some second-hand measurements, no detection content
at all.

https://github.com/smith-mern/AISecuritySecondBrain

Free, no signup, nothing to sell. Happy to write a couple of sentences in your house
style if that's easier than reading the README.

Thanks either way — the newsletter is a big part of how half this vault's sources got
found.

[name]

---

## Short DM variant

For X/LinkedIn/Slack, where the email above is far too long:

> Built a cited AI-security knowledge base — 92 pages, 437 sources, every claim traceable
> to a file and page. The finding that made it worth it: all four major taxonomies
> (ATLAS, OWASP Top 10, OWASP ASI, PITAX) independently converge on the agentic surface,
> but 7 of ASI's 17 agentic threats map to no Top 10 entry, and EU AI Act Art 15(5) names
> none of it. Might be a fit for the newsletter:
> https://github.com/smith-mern/AISecuritySecondBrain

---

## Target outlets

Ordered by fit. Personalise the hook column — that's the part that gets it read.

| # | Outlet | Fit | Lead with |
|---|---|---|---|
| 1 | **tl;dr sec** (Clint Gibler) | ★★★ Best target | The cross-taxonomy convergence + the ASI/Top 10 gap |
| 2 | **OWASP GenAI Security Project** (community channels/newsletter) | ★★★ | That the vault maps ASI against the Top 10 and found 7 unmapped threats — directly useful to them |
| 3 | **Unsupervised Learning** (Daniel Miessler) | ★★★ | The method — write-time reconciliation vs. RAG. He writes about AI + personal knowledge systems constantly |
| 4 | **Simon Willison's blog/newsletter** | ★★★ | Prompt injection specifically: PITAX's purely-indirect techniques, and context poisoning with no attacker present |
| 5 | **Return on Security** (Mike Privette) | ★★ | The governance gap — EU AI Act vs. what four frameworks agree on. Compliance-adjacent audience |
| 6 | **Risky Business / Risky Biz News** | ★★ | 56% of ATLAS techniques having zero mitigations. Newsworthy framing, they like uncomfortable numbers |
| 7 | **Import AI** (Jack Clark) | ★★ | Policy angle: binding regulation not describing the surface the security community converged on |
| 8 | **Detection Engineering Weekly** (Zack Allen) | ★ Weak — pitch honestly | The agent log schema, *and* that the vault has no detection content. Frame as "here's the gap, help wanted" — that's a more interesting pitch to that audience than pretending coverage exists |
| 9 | **CloudSecList** (Marco Lancini) | ★ Weak | Only if you can tie it to cloud/agent infra deployment. Otherwise skip |

**Also worth trying, non-newsletter but same effort:**
- The OWASP GenAI / AI Security Slack and Discord communities — post the ASI-vs-Top-10
  mapping as a contribution, not a link drop. Highest-quality audience available.
- MITRE ATLAS's GitHub — the "56% with zero mitigations" figure is arguably an issue worth
  filing, and filing it is more valuable than any newsletter mention.

---

## Sequencing

1. Post to HN and Reddit first. Get a number you can cite.
2. Week 1: tl;dr sec + OWASP GenAI channels.
3. Week 2: Unsupervised Learning + Simon Willison.
4. Week 3: the rest, only if 1–2 landed. If nothing landed, the pitch is wrong, not the
   list — rewrite the hook before sending more.

## What to track

| Outlet | Sent | Channel | Response | Featured |
|---|---|---|---|---|
| tl;dr sec | | | | |
| OWASP GenAI | | | | |
| Unsupervised Learning | | | | |
| Simon Willison | | | | |
| Return on Security | | | | |
| Risky Business | | | | |
| Import AI | | | | |
| Detection Eng Weekly | | | | |

---

## The one rule

Every one of these curators can check your citations in about ninety seconds, and the
entire pitch rests on the claim that they're checkable. So before sending: pick three
claims from the pitch at random and verify them against `raw/` yourself. If any one
doesn't hold, fix the vault before sending the email — a curator finding a bad citation
in a pitch about citation discipline is unrecoverable.
