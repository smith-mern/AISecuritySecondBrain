# RAG Databases

**ID**: `AML.T0085.000`
**Object**: sub-technique
**Parent**: [[AML.T0085-data-from-ai-services|Data from AI Services]]
**Tactics**: [[AML.TA0009-collection|Collection]]
**Maturity**: Demonstrated
**Platforms**: Generative AI, Agentic AI

**Description**: Adversaries may prompt the AI service to retrieve data from a RAG database. This can include the majority of an organization's internal documents.

## Mitigations

- [[AML.M0024-ai-telemetry-logging|AI Telemetry Logging]] — Log requests to AI services to detect malicious queries for data.
- [[AML.M0026-privileged-ai-agent-permissions-configuration|Privileged AI Agent Permissions Configuration]] — Configuring privileged AI agents with proper access controls can limit an adversary's ability to collect data from RAG Databases if the agent is compromised.
- [[AML.M0027-single-user-ai-agent-permissions-configuration|Single-User AI Agent Permissions Configuration]] — Configuring AI agents with permissions that are inherited from the user can limit an adversary's ability to collect data from RAG Databases if the agent is compromised.
- [[AML.M0032-segmentation-of-ai-agent-components|Segmentation of AI Agent Components]] — Segmentation can prevent adversaries from utilizing tools in an agentic workflow to collect sensitive data from RAG databases.

## Seen in case studies

- [[AML.CS0037-data-exfiltration-via-agent-tools-in-copilot-studio|Data Exfiltration via Agent Tools in Copilot Studio]] — `AML.CS0037`
- [[AML.CS0059-echoleak-zero-click-prompt-injection-targeting-m365-copilot-for-data-exfiltration|EchoLeak: Zero-Click Prompt Injection Targeting M365 Copilot for Data Exfiltration]] — `AML.CS0059`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
