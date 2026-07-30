# Drive-by Compromise

**ID**: `AML.T0078`
**Object**: technique
**Tactics**: [[AML.TA0004-initial-access|Initial Access]]
**Maturity**: Demonstrated
**Platforms**: Enterprise
**ATT&CK**: [T1189](https://attack.mitre.org/techniques/T1189/)

**Description**: Adversaries may gain access to an AI system through a user visiting a website over the normal course of browsing, or an AI agent retrieving information from the web on behalf of a user. Websites can contain an [LLM Prompt Injection](/techniques/AML.T0051) which, when executed, can change the behavior of the AI model.

The same approach may be used to deliver other types of malicious code that don't target AI directly (See [Drive-by Compromise in ATT&CK](https://attack.mitre.org/techniques/T1189/)).

## Seen in case studies

- [[AML.CS0021-chatgpt-conversation-exfiltration|ChatGPT Conversation Exfiltration]] — `AML.CS0021`
- [[AML.CS0045-data-exfiltration-via-an-mcp-server-used-by-cursor|Data Exfiltration via an MCP Server used by Cursor]] — `AML.CS0045`
- [[AML.CS0051-openclaw-command-control-via-prompt-injection|OpenClaw Command & Control via Prompt Injection]] — `AML.CS0051`
- [[AML.CS0055-ai-clickfix-hijacking-computer-use-agents-using-clickfix|AI ClickFix: Hijacking Computer-Use Agents Using ClickFix]] — `AML.CS0055`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
