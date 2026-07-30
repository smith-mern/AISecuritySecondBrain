# Data from AI Services

**ID**: `AML.T0085`
**Object**: technique
**Tactics**: [[AML.TA0009-collection|Collection]]
**Maturity**: Demonstrated
**Platforms**: Generative AI, Agentic AI

**Description**: Adversaries may use their access to a victim organization's AI-enabled services to collect proprietary or otherwise sensitive information. As organizations adopt generative AI in centralized services for accessing an organization's data, such as with chat agents which can access retrieval augmented generation (RAG) databases and other data sources via tools, they become increasingly valuable targets for adversaries.

AI agents may be configured to have access to tools and data sources that are not directly accessible by users. Adversaries may abuse this to collect data that a regular user wouldn't be able to access directly.

## Sub-techniques (2)

- [[AML.T0085.000-rag-databases|RAG Databases]] — `AML.T0085.000`
- [[AML.T0085.001-ai-agent-tools|AI Agent Tools]] — `AML.T0085.001`

## Mitigations

- [[AML.M0024-ai-telemetry-logging|AI Telemetry Logging]] — Log requests to AI services to detect malicious queries for data.
- [[AML.M0026-privileged-ai-agent-permissions-configuration|Privileged AI Agent Permissions Configuration]] — Configuring privileged AI agents with proper access controls can limit an adversary's ability to collect data from AI services if the agent is compromised.
- [[AML.M0027-single-user-ai-agent-permissions-configuration|Single-User AI Agent Permissions Configuration]] — Configuring AI agents with permissions that are inherited from the user can limit an adversary's ability to collect data from AI services if the agent is compromised.
- [[AML.M0028-ai-agent-tools-permissions-configuration|AI Agent Tools Permissions Configuration]] — Configuring AI Agent tools with access controls inherited from the user or the AI Agent invoking the tool can limit adversary's access to sensitive data.
- [[AML.M0032-segmentation-of-ai-agent-components|Segmentation of AI Agent Components]] — Segmentation can prevent adversaries from utilizing tools in an agentic workflow to collect sensitive data from AI services.

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
