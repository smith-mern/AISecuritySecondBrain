# AI Service API

**ID**: `AML.T0096`
**Object**: technique
**Tactics**: [[AML.TA0014-command-and-control|Command and Control]]
**Maturity**: Realized
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may communicate using the API of an AI service on the victim's system. The adversary's commands to the victim system, and often the results, are embedded in the normal traffic of the AI service.

An AI service API command and control channel is covert because the adversary's commands blend in with normal communications, so an adversary may use this technique to avoid detection. Using existing infrastructure on the victim's system allows the adversary to live off the land, further reducing their footprint.

AI service APIs may be abused as C2 channels when an adversary wants to be stealthy and maintain long-term persistence for espionage activities [microsoft].

## Seen in case studies

- [[AML.CS0042-sesameop-novel-backdoor-uses-openai-assistants-api-for-command-and-control|SesameOp: Novel backdoor uses OpenAI Assistants API for command and control]] — `AML.CS0042`

## References

- [SesameOp: Novel backdoor uses OpenAI Assistants API for command and control | Microsoft Security Blog](https://www.microsoft.com/en-us/security/blog/2025/11/03/sesameop-novel-backdoor-uses-openai-assistants-api-for-command-and-control/)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
