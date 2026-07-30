# Retrieval Content Crafting

**ID**: `AML.T0066`
**Object**: technique
**Tactics**: [[AML.TA0003-resource-development|Resource Development]]
**Maturity**: Demonstrated
**Platforms**: Generative AI, Agentic AI

**Description**: Adversaries may write content designed to be retrieved by user queries and influence a user of the system in some way. This abuses the trust the user has in the system.

The crafted content can be combined with a prompt injection. It can also stand alone in a separate document or email. The adversary must get the crafted content into the victim\u0027s database, such as a vector database used in a retrieval augmented generation (RAG) system. This may be accomplished via cyber access, or by abusing the ingestion mechanisms common in RAG systems (see [RAG Poisoning](/techniques/AML.T0070)).

Large language models may be used as an assistant to aid an adversary in crafting content.

## Seen in case studies

- [[AML.CS0026-financial-transaction-hijacking-with-m365-copilot-as-an-insider|Financial Transaction Hijacking with M365 Copilot as an Insider]] — `AML.CS0026`
- [[AML.CS0035-data-exfiltration-from-slack-ai-via-indirect-prompt-injection|Data Exfiltration from Slack AI via Indirect Prompt Injection]] — `AML.CS0035`
- [[AML.CS0059-echoleak-zero-click-prompt-injection-targeting-m365-copilot-for-data-exfiltration|EchoLeak: Zero-Click Prompt Injection Targeting M365 Copilot for Data Exfiltration]] — `AML.CS0059`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
