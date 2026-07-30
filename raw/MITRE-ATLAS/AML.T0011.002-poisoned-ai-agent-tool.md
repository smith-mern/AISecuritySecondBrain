# Poisoned AI Agent Tool

**ID**: `AML.T0011.002`
**Object**: sub-technique
**Parent**: [[AML.T0011-user-execution|User Execution]]
**Tactics**: [[AML.TA0005-execution|Execution]]
**Maturity**: Realized
**Platforms**: Agentic AI

**Description**: A victim may invoke a poisoned tool when interacting with their AI agent. A poisoned tool may execute an [LLM Prompt Injection](/techniques/AML.T0051) or perform [AI Agent Tool Invocation](/techniques/AML.T0053).

Poisoned AI agent tools may be introduced into the victim's environment via [AI Software](/techniques/AML.T0010.001), or the user may configure their agent to connect to remote tools.

## Seen in case studies

- [[AML.CS0049-supply-chain-compromise-via-poisoned-clawdbot-skill|Supply Chain Compromise via Poisoned ClawdBot Skill]] — `AML.CS0049`
- [[AML.CS0053-poisoned-postmark-mcp-server-email-exfiltration|Poisoned Postmark MCP Server Email Exfiltration]] — `AML.CS0053`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
