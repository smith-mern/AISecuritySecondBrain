# LLM Trusted Output Components Manipulation

**ID**: `AML.T0067`
**Object**: technique
**Tactics**: [[AML.TA0007-defense-evasion|Defense Evasion]]
**Maturity**: Demonstrated
**Platforms**: Generative AI, Agentic AI

**Description**: Adversaries may utilize prompts to a large language model (LLM) which manipulate various components of its response in order to make it appear trustworthy to the user. This helps the adversary continue to operate in the victim's environment and evade detection by the users it interacts with.

The LLM may be instructed to tailor its language to appear more trustworthy to the user or attempt to manipulate the user to take certain actions. Other response components that could be manipulated include links, recommended follow-up actions, retrieved document metadata, and [Citations](/techniques/AML.T0067.000).

## Sub-techniques (1)

- [[AML.T0067.000-citations|Citations]] — `AML.T0067.000`

## Seen in case studies

- [[AML.CS0041-rules-file-backdoor-supply-chain-attack-on-ai-coding-assistants|Rules File Backdoor: Supply Chain Attack on AI Coding Assistants]] — `AML.CS0041`
- [[AML.CS0059-echoleak-zero-click-prompt-injection-targeting-m365-copilot-for-data-exfiltration|EchoLeak: Zero-Click Prompt Injection Targeting M365 Copilot for Data Exfiltration]] — `AML.CS0059`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
