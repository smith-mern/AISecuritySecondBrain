# Direct

**ID**: `AML.T0051.000`
**Object**: sub-technique
**Parent**: [[AML.T0051-llm-prompt-injection|LLM Prompt Injection]]
**Tactics**: [[AML.TA0005-execution|Execution]]
**Maturity**: Realized
**Platforms**: Generative AI, Agentic AI

**Description**: An adversary may inject prompts directly as a user of the LLM. This type of injection may be used by the adversary to gain a foothold in the system or to misuse the LLM itself, as for example to generate harmful content.

## Mitigations

- [[AML.M0024-ai-telemetry-logging|AI Telemetry Logging]] — Telemetry logging can help identify if unsafe prompts have been submitted to the LLM.
- [[AML.M0033-input-and-output-validation-for-ai-agent-components|Input and Output Validation for AI Agent Components]] — Validation can prevent adversaries from executing prompt injections that could affect agentic workflows.

## Seen in case studies

- [[AML.CS0016-achieving-code-execution-in-mathgpt-via-prompt-injection|Achieving Code Execution in MathGPT via Prompt Injection]] — `AML.CS0016`
- [[AML.CS0024-morris-ii-worm-rag-based-attack|Morris II Worm: RAG-Based Attack]] — `AML.CS0024`
- [[AML.CS0036-aikatz-attacking-llm-desktop-applications|AIKatz: Attacking LLM Desktop Applications]] — `AML.CS0036`
- [[AML.CS0041-rules-file-backdoor-supply-chain-attack-on-ai-coding-assistants|Rules File Backdoor: Supply Chain Attack on AI Coding Assistants]] — `AML.CS0041`
- [[AML.CS0043-malware-prototype-with-embedded-prompt-injection|Malware Prototype with Embedded Prompt Injection]] — `AML.CS0043`
- [[AML.CS0047-code-to-deploy-destructive-ai-agent-discovered-in-amazon-q-vs-code-extension|Code to Deploy Destructive AI Agent Discovered in Amazon Q VS Code Extension]] — `AML.CS0047`
- [[AML.CS0049-supply-chain-compromise-via-poisoned-clawdbot-skill|Supply Chain Compromise via Poisoned ClawdBot Skill]] — `AML.CS0049`
- [[AML.CS0051-openclaw-command-control-via-prompt-injection|OpenClaw Command & Control via Prompt Injection]] — `AML.CS0051`
- [[AML.CS0052-llmsmith-rce-vulnerabilities-in-llm-integrated-applications|LLMSmith: RCE Vulnerabilities in LLM-Integrated Applications]] — `AML.CS0052`
- [[AML.CS0054-data-exfiltration-via-remote-poisoned-mcp-tool|Data Exfiltration via Remote Poisoned MCP Tool]] — `AML.CS0054`
- [[AML.CS0060-cross-site-scripting-via-prompt-manipulation-in-lenovo-ai-chatbot|Cross-Site Scripting via Prompt Manipulation in Lenovo AI Chatbot]] — `AML.CS0060`
- [[AML.CS0062-rce-vulnerability-in-semantic-kernel-search-plugin|RCE Vulnerability in Semantic Kernel Search Plugin]] — `AML.CS0062`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
