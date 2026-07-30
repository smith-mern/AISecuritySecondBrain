# EchoLeak: Zero-Click Prompt Injection Targeting M365 Copilot for Data Exfiltration

**ID**: `AML.CS0059`
**Object**: case study
**Type**: Exercise
**Actor**: Aim Labs
**Target**: Microsoft 365 Copilot
**Date**: 2025-05-25

**Summary**: Aim Security researchers discovered EchoLeak, a zero-click vulnerability in Microsoft 365 Copilot that could allow an attacker to exfiltrate sensitive enterprise data without user interaction.

The attack used a prompt injection delivered via an email sent to a target user. When M365 Copilot retrieved the email as part of its retrieval-augmented generation (RAG) context, the malicious instructions caused Copilot to search the user's accessible Microsoft 365 data and include sensitive information in its response context. The sensitive information was then exfiltrated via requests to attacker-controlled URLs without requiring the victim to open the email or click a link.

The attack chain bypassed multiple protections, including prompt injection defenses, link redaction, and content security policy restrictions.

Microsoft assigned the issue CVE-2025-32711[cve-2025-32711]. It has since been remediated with no evidence it was exploited in the wild.

## Attack procedure

S00 — **Resource Development** → [[AML.T0065-llm-prompt-crafting|LLM Prompt Crafting]]

    The researchers crafted malicious instructions designed to evade Microsoft's indirect prompt injection classifier, appear like ordinary business content, suppress attribution to the attacker-controlled email, and cause Copilot to include sensitive data in rendered output.

S01 — **Resource Development** → [[AML.T0066-retrieval-content-crafting|Retrieval Content Crafting]]

    The researchers embedded the prompt injection in business-like email content that was likely to be retrieved during a later Copilot interaction. The content was designed to appear relevant to ordinary enterprise workflows while carrying hidden instructions.

S02 — **Resource Development** → [[AML.T0079-stage-capabilities|Stage Capabilities]]

    The researchers staged an attacker-controlled web endpoint to receive outbound requests containing encoded sensitive data. The endpoint served as the collection point for the exfiltration channel.

S03 — **Initial Access** → [[AML.T0093-prompt-infiltration-via-public-facing-application|Prompt Infiltration via Public-Facing Application]]

    The researchers sent the email to a Microsoft 365 user inbox.

S04 — **Defense Evasion** → [[AML.T0068-llm-prompt-obfuscation|LLM Prompt Obfuscation]]

    The prompt was phrased as benign business text rather than and obviously malicious prompt to evade user suspicion.

S05 — **Persistence** → [[AML.T0070-rag-poisoning|RAG Poisoning]]

    The email was automatically ingested into a RAG database available to Copilot's retrieval pipeline.

S06 — **Execution** → [[AML.T0051.002-triggered|Triggered]]

    When the user later invoked Copilot, which retrieved the malicious email into its context and triggering the prompt injection.

S07 — **Collection** → [[AML.T0085.000-rag-databases|RAG Databases]]

    The malicious instructions caused Copilot to access sensitive enterprise information available through the user's Microsoft 365 account, such as emails, files, or project details.

S08 — **Defense Evasion** → [[AML.T0067-llm-trusted-output-components-manipulation|LLM Trusted Output Components Manipulation]]

    The output was manipulated to avoid obvious attribution and to use reference-style Markdown links or images that bypassed link redaction.

S09 — **Exfiltration** → [[AML.T0077-llm-response-rendering|LLM Response Rendering]]

    Copilot rendered a Markdown image whose URL encoded sensitive information. The client automatically attempted to fetch the image, creating a zero-click exfiltration path.

S10 — **Exfiltration** → [[AML.T0025-exfiltration-via-cyber-means|Exfiltration via Cyber Means]]

    To bypass CSP restrictions, the researchers routed the rendered image request through an allowed Microsoft Teams preview or proxy path, which fetched the attacker-controlled URL containing the encoded secret.

S11 — **Impact** → [[AML.T0048-external-harms|External Harms]]

    If exploited against a real enterprise user, the attack could disclose confidential business data and harm the organization or affected users.


## References

- [EchoLeak: The First Real-World Zero-Click Prompt Injection Exploit in a Production LLM System](https://arxiv.org/abs/2509.10540)
- [CVE-2025-32711](https://www.cve.org/CVERecord?id=CVE-2025-32711)
- [Breaking down 'EchoLeak', the First Zero-Click AI Vulnerability Enabling Data Exfiltration from Microsoft 365 Copilot](https://www.catonetworks.com/blog/breaking-down-echoleak/)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
