# AI Agent Tool Data Poisoning

**ID**: `AML.T0099`
**Object**: technique
**Tactics**: [[AML.TA0006-persistence|Persistence]]
**Maturity**: Feasible
**Platforms**: Agentic AI

**Description**: Adversaries may place malicious content on a victim's system where it can be retrieved by an AI Agent Tool. This may be accomplished by placing documents in a location that will be ingested by a service the AI agent has associated tools for.

The content may be targeted such that it would often be retrieved by common queries. The adversary's content may include false or misleading information. It may also include prompt injections with malicious instructions.

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
