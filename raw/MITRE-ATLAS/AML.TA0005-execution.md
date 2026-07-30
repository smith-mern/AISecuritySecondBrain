# Execution

**ID**: `AML.TA0005`
**Object**: tactic
**Matrix position**: 5 of 16

**Description**: The adversary is trying to run malicious code embedded in AI artifacts or software.

Execution consists of techniques that result in adversary-controlled code running on a local or remote system.
Techniques that run malicious code are often paired with techniques from all other tactics to achieve broader goals, like exploring a network or stealing data.
For example, an adversary might use a remote access tool to run a PowerShell script that does [Remote System Discovery](https://attack.mitre.org/techniques/T1018/).

## Techniques (6)

- [[AML.T0011-user-execution|User Execution]] — `AML.T0011`
- [[AML.T0050-command-and-scripting-interpreter|Command and Scripting Interpreter]] — `AML.T0050`
- [[AML.T0051-llm-prompt-injection|LLM Prompt Injection]] — `AML.T0051`
- [[AML.T0053-ai-agent-tool-invocation|AI Agent Tool Invocation]] — `AML.T0053`
- [[AML.T0100-ai-agent-clickbait|AI Agent Clickbait]] — `AML.T0100`
- [[AML.T0103-deploy-ai-agent|Deploy AI Agent]] — `AML.T0103`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
