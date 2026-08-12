# Show HN

Post to https://news.ycombinator.com/submit
Best window: Tue–Thu, 8–10am ET. Submit, then post the first comment immediately.

---

## Title

Pick one. First is the recommendation — it leads with the mechanism, not the topic.

1. **Show HN: An AI-security knowledge base where every claim cites its source**
2. Show HN: 92 interlinked AI-security pages, every claim traceable to a document
3. Show HN: I made an AI-security vault that states contradictions instead of resolving them

Title rules that matter here: no "awesome", no "curated list", no emoji, under 80 chars.
"Awesome list" in the title is the single fastest way to get this read as link-dumping
and ignored — the whole differentiator is that it is not a list of links.

---

## Body

> HN's Show HN submissions are URL-only — this text goes in the **first comment**,
> posted right after submission. The section below is written to be that comment.
> If you submit as a text post instead, use it as the body verbatim.

I kept re-reading the same AI-security papers. Every few months a new taxonomy would
land — OWASP LLM Top 10, MITRE ATLAS, OWASP ASI, the EU AI Act — and I'd read it,
half-remember it, then re-read it the next time it mattered. Nothing compounded.

So I built the opposite: an Obsidian vault where sources go in once and come out as
interlinked pages. 437 source documents, 92 pages, 1,405 links between pages. Claude
Code reads each source in full and reconciles it against everything already in the
vault at the moment it arrives.

The part I actually care about is the citation discipline, because it's what makes the
thing safe to act on:

- **Every factual claim names its source**, with a page number where the source has one.
- **Contradictions are stated, not smoothed over.** Where two sources disagree, both
  readings appear and the disagreement is named — because which one is right is usually
  the actual finding.
- **Inference is labelled.** Where a page reasons past its sources, it says so. You
  always know whether you're reading the source or a conclusion drawn from it.
- **Source defects are recorded.** A framework that references a risk matrix it never
  supplies gets logged, so the flaw travels with the claim.
- **Absence of a control is a finding, not a pass.** 56% of ATLAS techniques have zero
  mapped mitigations. That's written down, not glossed.

The reconciliation is where it stops being a summary. One example, which no single
source states: all four major taxonomies independently point at the agentic and
retrieval surface. PITAX's six purely-indirect techniques all target agent
infrastructure. ATLAS tags 114 techniques as Agentic AI, its largest category. OWASP
gives three of ten entries to agent and retrieval plumbing. And of OWASP ASI's 17
agentic threats, seven map to no Top 10 entry at all. Meanwhile EU AI Act Article 15(5),
law since 2024, names none of it.

There's also a "What to distrust" section in the README, which is the honest backlog:
about 33 citations can't be verified mechanically, some measurements are second-hand
and flagged as such, one source arrived as a broken 46-word clipping, and there's no
detection content or cost data anywhere in it.

Repo: https://github.com/smith-mern/AISecuritySecondBrain

Clone it, open the folder in Obsidian, start at `wiki/index.md`. Nothing to install
or build. Contributions welcome — the "What to distrust" list is all open invitations.

---

## First comment (if you used the body above as the post text)

Use this instead as the follow-up, for extra context:

Some notes on how it's built, since that's the part HN usually asks about:

The workflow is deliberately slow. A source goes into `raw/`, I say "ingest it," and
Claude Code reads the whole document — not a chunk, not an embedding, the document —
then talks through the takeaways before writing anything. Then it writes a source page,
updates every concept page it touches, wires the wikilinks, updates the collection
index, and appends to an append-only log recording what changed and why. One source
routinely touches 10–15 pages.

No RAG, no vector store, no chunking. That's the point: chunk-and-retrieve gives you
the passage that matches your query. It cannot tell you that the passage contradicts
something on page 3 of a different PDF you ingested in March. Reconciliation has to
happen at write time, against the whole corpus, or it doesn't happen.

`raw/` stays immutable and ships with the repo (~37 MB, 437 third-party documents) so
every citation is checkable against the exact text a page was written from. Those stay
under their original copyright — cite the original publisher, never this repo. If a
rights-holder wants something out, that request wins.

Happy to answer questions about the ingest loop, the lint pass, or where it's wrong —
and it is wrong in places I've tried to name in the README rather than hide.

---

## Handling the predictable comments

**"This is just an awesome list."**
> It's the opposite of a link list — there are no links to read elsewhere. The 437
> sources are in the repo and the 92 pages are written from them, with citations back
> to specific pages of specific files. The value is the reconciliation between sources,
> which a list can't do by construction.

**"How do I know the LLM didn't hallucinate all of this?"**
> You don't have to take it on faith — that's why `raw/` ships with the repo. Every
> claim names its source file and page. Pick any claim and check it. I'd genuinely
> rather someone find a bad citation than star it; there's a note in the README saying
> about 33 citations can't be verified mechanically.

**"Why Obsidian and not a static site / wiki / Notion?"**
> Plain markdown files in a git repo, readable without any of it. Obsidian is just a
> good reader for wikilinks and graph view. There's an open question about publishing
> it as a browsable site — if that'd be useful to you, say so.

**"Content is stale already, the field moves too fast."**
> Fair, and it's why every page carries a last-updated date and every collection has a
> log. Staleness is visible rather than silent. The reconciliation step is also what
> catches it — a new source arriving is what surfaces which existing claims it made stale.
