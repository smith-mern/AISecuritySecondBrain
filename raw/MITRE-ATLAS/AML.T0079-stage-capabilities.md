# Stage Capabilities

**ID**: `AML.T0079`
**Object**: technique
**Tactics**: [[AML.TA0003-resource-development|Resource Development]]
**Maturity**: Realized
**Platforms**: Enterprise
**ATT&CK**: [T1608](https://attack.mitre.org/techniques/T1608/)

**Description**: Adversaries may upload, install, or otherwise set up capabilities that can be used during targeting. To support their operations, an adversary may need to take capabilities they developed ([Develop Capabilities](/techniques/AML.T0017)) or obtained ([Obtain Capabilities](/techniques/AML.T0016)) and stage them on infrastructure under their control. These capabilities may be staged on infrastructure that was previously purchased/rented by the adversary ([Acquire Infrastructure](/techniques/AML.T0008)) or was otherwise compromised by them. Capabilities may also be staged on web services, such as GitHub, model registries, such as Hugging Face, or container registries.

Adversaries may stage a variety of AI Artifacts including poisoned datasets ([Publish Poisoned Datasets](/techniques/AML.T0019), malicious models ([Publish Poisoned Models](/techniques/AML.T0058), and prompt injections. They may target names of legitimate companies or products, engage in typosquatting, or use hallucinated entities ([Discover LLM Hallucinations](/techniques/AML.T0062)).

## Seen in case studies

- [[AML.CS0021-chatgpt-conversation-exfiltration|ChatGPT Conversation Exfiltration]] — `AML.CS0021`
- [[AML.CS0041-rules-file-backdoor-supply-chain-attack-on-ai-coding-assistants|Rules File Backdoor: Supply Chain Attack on AI Coding Assistants]] — `AML.CS0041`
- [[AML.CS0045-data-exfiltration-via-an-mcp-server-used-by-cursor|Data Exfiltration via an MCP Server used by Cursor]] — `AML.CS0045`
- [[AML.CS0050-openclaw-1-click-remote-code-execution|OpenClaw 1-Click Remote Code Execution]] — `AML.CS0050`
- [[AML.CS0051-openclaw-command-control-via-prompt-injection|OpenClaw Command & Control via Prompt Injection]] — `AML.CS0051`
- [[AML.CS0055-ai-clickfix-hijacking-computer-use-agents-using-clickfix|AI ClickFix: Hijacking Computer-Use Agents Using ClickFix]] — `AML.CS0055`
- [[AML.CS0057-storm-2139-azure-openai-guardrail-bypass|Storm-2139 Azure OpenAI Guardrail Bypass]] — `AML.CS0057`
- [[AML.CS0059-echoleak-zero-click-prompt-injection-targeting-m365-copilot-for-data-exfiltration|EchoLeak: Zero-Click Prompt Injection Targeting M365 Copilot for Data Exfiltration]] — `AML.CS0059`
- [[AML.CS0061-ai-in-the-middle-web-based-ai-services-as-c2-relays|AI in the Middle: Web-Based AI Services as C2 Relays]] — `AML.CS0061`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
