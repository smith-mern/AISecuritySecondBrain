# Awesome-list submissions

Five targets. Repo slugs below were verified by search; **section headings were not** —
awesome lists restructure often, so open the current README, find the section that
actually fits, and match the surrounding lines' formatting exactly. A PR that doesn't
match house style is the most common silent rejection.

**General rules for all five:**
- One entry per PR. Never bundle.
- Match the surrounding entries' punctuation exactly — trailing period or no trailing
  period is not a detail, it's the whole review.
- Keep alphabetical order if the section is alphabetised.
- PR title: `Add AI Security Second Brain`
- Read `CONTRIBUTING.md` first where one exists (awesome-llm-security has one).

---

## 1. corca-ai/awesome-llm-security

https://github.com/corca-ai/awesome-llm-security — has a `CONTRIBUTING.md`, read it first.

Sections are tool-oriented (Tools → Security/Detection, Papers, Articles). This is a
knowledge base, not a tool — target an **Articles / Resources / Blogs** section rather
than Tools. If no such section exists, propose one in the PR body rather than forcing it
into Tools.

**Entry line:**

```markdown
- [AI Security Second Brain](https://github.com/smith-mern/AISecuritySecondBrain) - An Obsidian vault reconciling OWASP LLM Top 10, MITRE ATLAS, OWASP ASI and Arcanum PITAX against each other; 92 interlinked pages, 437 sources, every claim cited to file and page.
```

**Shorter variant** if the section's entries are one-liners:

```markdown
- [AI Security Second Brain](https://github.com/smith-mern/AISecuritySecondBrain) - Cross-referenced AI/LLM security knowledge base where every claim cites its source.
```

**PR body:**

> Adds a cross-taxonomy AI-security knowledge base. It's not a tool or a paper list — it's
> 92 written pages reconciling OWASP LLM Top 10, MITRE ATLAS, OWASP ASI and Arcanum PITAX
> against each other, with all 437 source documents included so every citation is
> checkable against the text it was written from. Contradictions between frameworks are
> stated rather than resolved, and inference past the sources is labelled.
>
> Happy to move it to a different section if Articles isn't the right home.

---

## 2. gmh5225/awesome-ai-security

https://github.com/gmh5225/awesome-ai-security — "AI Security materials and resources for
Pentesters, Bug Hunters, and Security Researchers." Good fit; lead with the offensive
depth (PITAX) for this audience.

*(Alternative if that one's inactive: `brinhosa/awesome-ai-security` — same entry works.)*

```markdown
- [AI Security Second Brain](https://github.com/smith-mern/AISecuritySecondBrain) - Obsidian vault covering Arcanum PITAX's 70 prompt-injection techniques, MITRE ATLAS, OWASP LLM Top 10 and OWASP ASI, reconciled against each other with full source documents included.
```

**PR body:**

> Adds a cited AI-security knowledge base. Deepest on offensive material — the full
> Arcanum PITAX catalogue of 70 prompt-injection techniques organised by family,
> including the six purely-indirect techniques that target agent infrastructure rather
> than the model. Also carries MITRE ATLAS at technique level and the gaps between ATLAS,
> OWASP Top 10 and OWASP ASI. Every claim cites a source file and page number, and the
> 437 source documents ship with the repo.

---

## 3. awesome-mcp — read this before submitting

**Honest assessment: this is the weakest of the five and will probably be rejected.**

The main lists (`punkpeye/awesome-mcp-servers`, `appcypher/awesome-mcp-servers`) index
MCP *servers and clients* — runnable software implementing the protocol. This vault is
documentation that happens to cover MCP security. Submitting it as a server is the kind
of off-topic PR that gets closed without comment and makes the next PR from the same
account less welcome.

**Two better options:**

**(a)** Find a `Resources` / `Community` / `Reading` section, if one exists, and submit
only there:

```markdown
- [AI Security Second Brain](https://github.com/smith-mern/AISecuritySecondBrain) - Security knowledge base covering MCP and A2A threat coverage, mapped against OWASP ASI's 17 agentic threats and MITRE ATLAS.
```

**(b)** Better use of the same effort: target MCP-security-specific lists instead
(search `awesome-mcp-security`, and the OWASP GenAI security project's resource pages).
The vault's agentic collection — 21 pages, the largest — is a genuinely strong fit there,
and those lists are actively looking for exactly this content.

**Skip entirely if** neither a resources section nor an MCP-security list turns up. One
off-topic PR costs more than one extra listing gains.

---

## 4. cckuailong/awesome-gpt-security

https://github.com/cckuailong/awesome-gpt-security — note: default branch is **master**,
not main. "Security tools, experimental cases or other interesting things with LLM or GPT."
The "other interesting things" framing makes this the most permissive of the five.

Entries here tend to be tool-shaped with a short description, so keep it compact:

```markdown
- [AI Security Second Brain](https://github.com/smith-mern/AISecuritySecondBrain) - A cited knowledge base of LLM security: OWASP LLM Top 10, MITRE ATLAS, prompt injection techniques and agentic threats, cross-referenced across 92 pages.
```

**PR body:**

> Adds an LLM-security knowledge base — 92 interlinked pages built from 437 source
> documents, covering the OWASP LLM Top 10, MITRE ATLAS, 70 prompt-injection techniques
> and agentic/MCP threats. Every factual claim cites its source file and page.

---

## 5. kmaasrud/awesome-obsidian

https://github.com/kmaasrud/awesome-obsidian — "Awesome stuff for Obsidian." Mostly
plugins and themes; look for a **Vaults**, **Examples**, **Resources** or **Publications**
section. If there isn't one, this may be a poor fit — check before opening.

Angle here is the *vault as a system*, not the security content:

```markdown
- [AI Security Second Brain](https://github.com/smith-mern/AISecuritySecondBrain) - A public research vault with strict citation rules: 92 pages, 1,405 wikilinks, paired source/page folders, and append-only per-collection logs.
```

**PR body:**

> Adds a public example vault. It might be useful to people less for its subject
> (AI security) than for its structure — paired immutable source folders and page
> folders, a fixed page format across all 92 pages, per-collection append-only change
> logs, and a citation rule that every factual claim names its source file and page.
> Graph view is load-bearing at 1,405 links. No plugins required to read it.

**Alternative Obsidian targets if this one doesn't fit:**
- `noghartt/awesome-obsidian-plugins` — plugins only, skip.
- `danielrosehill/Awesome-Obsidian-AI-Tools` — AI+Obsidian focus, likely better fit than
  kmaasrud for this vault. Use the same entry line.

---

## Sequencing

Open them one at a time, roughly a week apart, easiest first:

1. **cckuailong/awesome-gpt-security** — most permissive, gets you a first merge
2. **gmh5225/awesome-ai-security** — strong topical fit
3. **corca-ai/awesome-llm-security** — highest traffic of the five, worth doing carefully
4. **kmaasrud/awesome-obsidian** (or the AI-tools variant) — only if a section fits
5. **MCP** — only if an MCP-security list turns up

Track merged/rejected below as you go:

| List | PR | Status |
|---|---|---|
| corca-ai/awesome-llm-security | | |
| gmh5225/awesome-ai-security | | |
| awesome-mcp (TBD) | | |
| cckuailong/awesome-gpt-security | | |
| kmaasrud/awesome-obsidian | | |
