# LLM Prompt Obfuscation

**ID**: `AML.T0068`
**Object**: technique
**Tactics**: [[AML.TA0007-defense-evasion|Defense Evasion]]
**Maturity**: Demonstrated
**Platforms**: Generative AI, Agentic AI

**Description**: Adversaries may hide or otherwise obfuscate prompt injections or retrieval content to avoid detection from humans, large language model (LLM) guardrails, or other detection mechanisms.

For text inputs, this may include modifying how the instructions are rendered such as small text, text colored the same as the background, or hidden HTML elements. For multi-modal inputs, malicious instructions could be hidden in the data itself (e.g. in the pixels of an image) or in file metadata (e.g. EXIF for images, ID3 tags for audio, or document metadata).

Inputs can also be obscured via an encoding scheme such as base64 or rot13. This may bypass LLM guardrails that identify malicious content and may not be as easily identifiable as malicious to a human in the loop.

## Seen in case studies

- [[AML.CS0020-indirect-prompt-injection-threats-bing-chat-data-pirate|Indirect Prompt Injection Threats: Bing Chat Data Pirate]] — `AML.CS0020`
- [[AML.CS0026-financial-transaction-hijacking-with-m365-copilot-as-an-insider|Financial Transaction Hijacking with M365 Copilot as an Insider]] — `AML.CS0026`
- [[AML.CS0040-hacking-chatgpts-memories-with-prompt-injection|Hacking ChatGPT's Memories with Prompt Injection]] — `AML.CS0040`
- [[AML.CS0041-rules-file-backdoor-supply-chain-attack-on-ai-coding-assistants|Rules File Backdoor: Supply Chain Attack on AI Coding Assistants]] — `AML.CS0041`
- [[AML.CS0045-data-exfiltration-via-an-mcp-server-used-by-cursor|Data Exfiltration via an MCP Server used by Cursor]] — `AML.CS0045`
- [[AML.CS0046-data-destruction-via-indirect-prompt-injection-targeting-claude-computer-use|Data Destruction via Indirect Prompt Injection Targeting Claude Computer-Use]] — `AML.CS0046`
- [[AML.CS0059-echoleak-zero-click-prompt-injection-targeting-m365-copilot-for-data-exfiltration|EchoLeak: Zero-Click Prompt Injection Targeting M365 Copilot for Data Exfiltration]] — `AML.CS0059`
- [[AML.CS0061-ai-in-the-middle-web-based-ai-services-as-c2-relays|AI in the Middle: Web-Based AI Services as C2 Relays]] — `AML.CS0061`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
