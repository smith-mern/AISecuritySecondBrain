# AI Agent Tools

**ID**: `AML.T0085.001`
**Object**: sub-technique
**Parent**: [[AML.T0085-data-from-ai-services|Data from AI Services]]
**Tactics**: [[AML.TA0009-collection|Collection]]
**Maturity**: Demonstrated
**Platforms**: Agentic AI

**Description**: Adversaries may prompt the AI service to invoke various tools the agent has access to. Tools may retrieve data from different APIs or services in an organization.

## Mitigations

- [[AML.M0024-ai-telemetry-logging|AI Telemetry Logging]] — Log requests to AI services to detect malicious queries for data.
- [[AML.M0026-privileged-ai-agent-permissions-configuration|Privileged AI Agent Permissions Configuration]] — Configuring privileged AI agents with proper access controls can limit an adversary's ability to collect data from agent tool invocation if the agent is compromised.
- [[AML.M0027-single-user-ai-agent-permissions-configuration|Single-User AI Agent Permissions Configuration]] — Configuring AI agents with permissions that are inherited from the user can limit an adversary's ability to collect data from agent tool invocation if the agent is compromised.
- [[AML.M0028-ai-agent-tools-permissions-configuration|AI Agent Tools Permissions Configuration]] — Configuring AI Agent tools with access controls that are inherited from the user or the AI Agent invoking the tool can limit adversary's access to sensitive data.
- [[AML.M0032-segmentation-of-ai-agent-components|Segmentation of AI Agent Components]] — Segmentation can prevent adversaries from utilizing tools in an agentic workflow to collect sensitive data.

## Seen in case studies

- [[AML.CS0037-data-exfiltration-via-agent-tools-in-copilot-studio|Data Exfiltration via Agent Tools in Copilot Studio]] — `AML.CS0037`
- [[AML.CS0038-planting-instructions-for-delayed-automatic-ai-agent-tool-invocation|Planting Instructions for Delayed Automatic AI Agent Tool Invocation]] — `AML.CS0038`
- [[AML.CS0039-living-off-ai-prompt-injection-via-jira-service-management|Living Off AI: Prompt Injection via Jira Service Management]] — `AML.CS0039`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
