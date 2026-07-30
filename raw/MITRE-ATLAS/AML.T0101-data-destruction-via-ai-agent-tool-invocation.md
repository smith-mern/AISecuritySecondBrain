# Data Destruction via AI Agent Tool Invocation

**ID**: `AML.T0101`
**Object**: technique
**Tactics**: [[AML.TA0011-impact|Impact]]
**Maturity**: Realized
**Platforms**: Agentic AI

**Description**: Adversaries may invoke an AI agent's tool capable of performing mutative operations to perform Data Destruction. Adversaries may destroy data and files on specific systems or in large numbers on a network to interrupt availability to systems, services, and network resources.

## Mitigations

- [[AML.M0024-ai-telemetry-logging|AI Telemetry Logging]] — Log AI agent tool invocations to detect malicious calls.
- [[AML.M0026-privileged-ai-agent-permissions-configuration|Privileged AI Agent Permissions Configuration]] — Configuring privileged AI agents with proper access controls for tool use can limit an adversary's ability to abuse tool invocations if the agent is compromised.
- [[AML.M0027-single-user-ai-agent-permissions-configuration|Single-User AI Agent Permissions Configuration]] — Configuring AI agents with permissions that are inherited from the user for tool use can limit an adversary's ability to abuse tool invocations if the agent is compromised.
- [[AML.M0028-ai-agent-tools-permissions-configuration|AI Agent Tools Permissions Configuration]] — Configuring AI Agent tools with access controls inherited from the user or the AI Agent invoking the tool can limit an adversary's capabilities within a system, including their ability to abuse tool invocations to destroy data.
- [[AML.M0029-human-in-the-loop-for-ai-agent-actions|Human In-the-Loop for AI Agent Actions]] — Requiring user confirmation of AI agent tool invocations can prevent the automatic execution of tools by an adversary.
- [[AML.M0030-restrict-ai-agent-tool-invocation-on-untrusted-data|Restrict AI Agent Tool Invocation on Untrusted Data]] — Restricting the automatic tool use when untrusted data is present can prevent adversaries from invoking tools via prompt injections.

## Seen in case studies

- [[AML.CS0046-data-destruction-via-indirect-prompt-injection-targeting-claude-computer-use|Data Destruction via Indirect Prompt Injection Targeting Claude Computer-Use]] — `AML.CS0046`
- [[AML.CS0047-code-to-deploy-destructive-ai-agent-discovered-in-amazon-q-vs-code-extension|Code to Deploy Destructive AI Agent Discovered in Amazon Q VS Code Extension]] — `AML.CS0047`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
