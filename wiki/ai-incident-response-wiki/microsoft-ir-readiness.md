# Microsoft — Incident Response Readiness for AI Systems

**Summary**: A Zero Trust / Secure Future Initiative pattern extending established IR across five areas, built around a three-stage remediation model and explicit trade-offs.

**Sources**: `raw/AI-incident-response/Incident response for AI systems.md`

**Last updated**: 2026-07-28

---

Pillar: "Accelerate response and remediation." Pattern: "Incident response readiness for AI systems" (source: Incident response for AI systems.md).

## What transfers unchanged

"Clear ownership, containment before investigation, psychologically safe escalation, and communication that states what is known and what is underway **transfer without modification**."

Worth stating because most AI-IR writing implies everything is new. It isn't. Four fundamentals carry over intact.

## The five extensions

### 1. Expand classification and severity

Add AI-specific harm categories: "content safety violations, model manipulation, training data exposure, natural-language-enabled misuse."

And change how severity is computed: "**Weight severity by deployment domain, affected population, and content nature — not only by record count.**"

Record count is the traditional breach-severity proxy and it fails completely here. A model that gives one person dangerous medical advice may outrank one that leaks a thousand rows of low-sensitivity data.

### 2. Build AI-specific observability

Monitor "output anomalies, classifier confidence shifts, and user-report volume spikes." And: "**Reconcile privacy-by-design logging defaults with investigative requirements before an incident occurs.**"

Classifier confidence drift as a monitored signal is the distinctive one. It is a leading indicator — a safety classifier degrading before it fails visibly.

### 3. Apply staged remediation

| Stage | Window | Action |
|---|---|---|
| 1 — Immediate containment | First hour | "Block known-bad inputs, activate content filters, restrict access." |
| 2 — Expand and strengthen | First 24 hours | "Broaden mitigations to cover related variants using **automated pattern analysis**." |
| 3 — Fix at source | Days to weeks | "Classifier updates, model adjustments, and systemic changes." |

Two rules attached:

- "Use tactical allow-block lists as **triage tools, not durable solutions**."
- "**Watch periods after each stage are essential. Non-deterministic behavior cannot be verified through a single test pass.**"

The watch-period rule is the one that most distinguishes this from conventional IR. You cannot close an AI incident by confirming the repro no longer reproduces.

Stage 2's "related variants" is the right instinct against [[../ai-attack-techniques-wiki/automated-attack-generation|automated attack generation]] — if the attacker found the bypass by searching an augmentation space, blocking the one observed variant blocks nothing.

### 4. Protect responders

"Personnel handling AI safety incidents are exposed to harmful content in ways that differ materially from analyzing malware." Measures: "scheduled rotation, structured cognitive breaks, peer mentoring, and collaboration with content moderation teams whose exposure management practices apply directly."

### 5. Preserve IR fundamentals

See above.

## Guidance table — the useful cross-references

The pattern maps use cases to resources, including (source: Incident response for AI systems.md):

- Severity adaptation → **OWASP Top 10 for LLMs**
- Tabletop exercises → **NIST SP 800-61 Rev.2**
- Playbook development → Microsoft SDL
- Post-remediation monitoring → SIEM

OWASP is now ingested — see [[../owasp-llm-top-10-wiki/index|OWASP Top 10 for LLM Applications]]. Its [[../owasp-llm-top-10-wiki/genai-security-project|glossary]] also supplies a CISA-sourced definition of "AI cybersecurity incident," a fourth distinct sense of the term beyond the three catalogued in [[ai-incident-response]].

## The trade-offs, stated plainly

Unusually honest for a vendor pattern (source: Incident response for AI systems.md):

- "Forensic-grade telemetry may conflict with privacy-by-design defaults; **deliberate compromise in both directions is required**."
- "Expanded taxonomies increase triage complexity; training must keep pace or the taxonomy creates confusion rather than clarity."
- "Staged remediation demands coordination discipline that teams with immature incident management processes may not sustain."
- "Rotation and cognitive break protocols **reduce effective team capacity** — a deliberate investment in sustained performance, not a free addition."
- "Ambiguous root cause challenges stakeholder expectations shaped by traditional defect analysis; those expectations require active management."

The last one is a management problem disguised as a technical one. Executives trained on "find the bug, fix the bug" will keep asking for a root cause that may not exist as a single defect.

## Key success factors — usable as an audit checklist

- AI-specific harm categories present in the classification system.
- "At least one containment action is executable **within 60 minutes** of incident declaration, without waiting for root-cause determination."
- Staged playbooks define entry/exit criteria, ownership and escalation triggers per stage.
- Monitoring covers output anomalies, classifier confidence changes, report-volume spikes; retention policies documented.
- Watch periods after each stage are standard practice, not optional.
- Wellbeing protocols documented in IR plans and exercised in tabletops.
- Cross-functional channels exist and have been tested before a live incident.
- "At least one tabletop exercise per year tests an AI-specific scenario involving novel harm types or ambiguous root cause."

## Tension with the AI Act

The 60-minute containment target and Art 73(6)'s prohibition on altering the system before informing authorities are in tension. Not a contradiction — Art 73(6) requires notification, not delay — but the notification step has to be inside the first hour, which means it belongs in the playbook. See [[../ai-regulations-wiki/serious-incident-reporting|serious incident reporting]].

## Related pages

- [[ai-incident-response]]
- [[cosai-framework]]
- [[../ai-regulations-wiki/high-risk-requirements|AI Act Art 12 record-keeping]]
- [[../laws-wiki/trustworthy-ai-characteristics|Trustworthy AI characteristics]]
