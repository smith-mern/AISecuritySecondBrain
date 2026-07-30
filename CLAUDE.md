# LLM Wiki

A personal knowledge base maintained by Claude Code.
Based on Andrej Karpathy's LLM Wiki pattern.

## Purpose

This wiki is a structured, interlinked knowledge base specifically for AI security'
Claude maintains the wiki. The human curates sources, asks questions, and guides the analysis.

## Folder structure

One subfolder per audit. Sources and pages are paired by name:

```
raw/<audit-name>/            -- source documents for one audit (immutable -- never modify)
wiki/index.md                -- root index: lists every audit
wiki/<audit-name>-wiki/      -- pages for that audit, maintained by Claude
wiki/<audit-name>-wiki/index.md  -- table of contents for that audit
wiki/<audit-name>-wiki/log.md    -- append-only operation log for that audit
```

Example: `raw/axelar-audit/` sources map to `wiki/axelar-audit-wiki/` pages.

When starting a new audit, create `wiki/<audit-name>-wiki/` with its own `index.md`
and `log.md`, and add a bullet for it in the root `wiki/index.md`.

## Ingest workflow

When the user adds a new source to `raw/<audit-name>/` and asks you to ingest it
(all paths below are inside that audit's `wiki/<audit-name>-wiki/` folder):

1. Read the full source document
2. Discuss key takeaways with the user before writing anything
3. Create a summary page named after the source
4. Create or update concept pages for each major idea or entity
5. Add wiki-links ([[page-name]]) to connect related pages
6. Update that audit's `index.md` with new pages and one-line descriptions
7. Append an entry to that audit's `log.md` with the date, source name, and what changed
8. If this is a new audit, also add it to the root `wiki/index.md`

A single source may touch 10-15 wiki pages. That is normal.

## Page format

Every wiki page should follow this structure:

```markdown
# Page Title

**Summary**: One to two sentences describing this page.

**Sources**: List of raw source files this page draws from.

**Last updated**: Date of most recent update.

---

Main content goes here. Use clear headings and short paragraphs.

Link to related concepts using [[wiki-links]] throughout the text.

## Related pages

- [[related-concept-1]]
- [[related-concept-2]]
```

## Citation rules

- Every factual claim should reference its source file
- Use the format (source: filename.pdf) after the claim
- If two sources disagree, note the contradiction explicitly
- If a claim has no source, mark it as needing verification

## Question answering

When the user asks a question:

1. Read the root `wiki/index.md`, then the relevant audit's `index.md`, to find relevant pages
2. Read those pages and synthesize an answer
3. Cite specific wiki pages in your response
4. If the answer is not in the wiki, say so clearly
5. If the answer is valuable, offer to save it as a new wiki page

Good answers should be filed back into the wiki so they compound over time.

## Lint

When the user asks you to lint or audit the wiki, scope it to the relevant audit's
`wiki/<audit-name>-wiki/` folder (or all audits if unspecified):

- Check for contradictions between pages
- Find orphan pages (no inbound links from other pages)
- Identify concepts mentioned in pages that lack their own page
- Flag claims that may be outdated based on newer sources
- Check that all pages follow the page format above
- Report findings as a numbered list with suggested fixes

## Rules

- Never modify anything in the `raw/` folder
- Always update the relevant audit's `index.md` and `log.md` after changes (and the root `wiki/index.md` when adding an audit)
- Keep page names lowercase with hyphens (e.g. `machine-learning.md`)
- Write in clear, plain language
- When uncertain about how to categorize something, ask the user
