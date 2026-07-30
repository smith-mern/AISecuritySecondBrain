# Special Character Sets

**ID**: `AML.T0069.000`
**Object**: sub-technique
**Parent**: [[AML.T0069-discover-llm-system-information|Discover LLM System Information]]
**Tactics**: [[AML.TA0008-discovery|Discovery]]
**Maturity**: Demonstrated
**Platforms**: Generative AI, Agentic AI

**Description**: Adversaries may discover delimiters and special characters sets used by the large language model. For example, delimiters used in retrieval augmented generation applications to differentiate between context and user prompts. These can later be exploited to confuse or manipulate the large language model into misbehaving.

## Seen in case studies

- [[AML.CS0026-financial-transaction-hijacking-with-m365-copilot-as-an-insider|Financial Transaction Hijacking with M365 Copilot as an Insider]] — `AML.CS0026`
- [[AML.CS0051-openclaw-command-control-via-prompt-injection|OpenClaw Command & Control via Prompt Injection]] — `AML.CS0051`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
