# Privilege Escalation

**ID**: `AML.TA0012`
**Object**: tactic
**Matrix position**: 7 of 16

**Description**: The adversary is trying to gain higher-level permissions.

Privilege Escalation consists of techniques that adversaries use to gain higher-level permissions on a system or network. Adversaries can often enter and explore a network with unprivileged access but require elevated permissions to follow through on their objectives. Common approaches are to take advantage of system weaknesses, misconfigurations, and vulnerabilities. Examples of elevated access include:
- SYSTEM/root level
- local administrator
- user account with admin-like access
- user accounts with access to specific system or perform specific function

These techniques often overlap with Persistence techniques, as OS features that let an adversary persist can execute in an elevated context.

## Techniques (4)

- [[AML.T0012-valid-accounts|Valid Accounts]] — `AML.T0012`
- [[AML.T0053-ai-agent-tool-invocation|AI Agent Tool Invocation]] — `AML.T0053`
- [[AML.T0054-llm-jailbreak|LLM Jailbreak]] — `AML.T0054`
- [[AML.T0105-escape-to-host|Escape to Host]] — `AML.T0105`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
