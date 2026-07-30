# Steal Web Session Cookie

**ID**: `AML.T0113`
**Object**: technique
**Tactics**: [[AML.TA0013-credential-access|Credential Access]]
**Maturity**: Demonstrated
**Platforms**: Enterprise
**ATT&CK**: [T1539](https://attack.mitre.org/techniques/T1539/)

**Description**: Adversaries may steal web application or service session cookies used to authenticate users to AI-enabled systems, AI services, or supporting enterprise applications.

Web applications often use session cookies as authentication tokens after a user has signed in. These cookies may remain valid for extended periods of time, even when the application is not actively being used. In AI systems, session cookies may provide access to chat interfaces, AI agents, AI service consoles, customer support platforms, model management dashboards, or other tools connected to sensitive data and workflows.

Adversaries may obtain session cookies from browser storage, process memory, network traffic, or applications that store authentication material in memory. They may also steal cookies by injecting malicious JavaScript into AI-rendered content, abusing unsafe rendering of LLM outputs, or tricking users or AI operators into opening poisoned content that executes in their browser.

In attacks on AI systems, session cookie theft can allow adversaries to bypass normal authentication flows and gain access to privileged AI-enabled applications without knowing the victim's username, password, or MFA secret. Stolen cookies may then be used with [Use Alternate Authentication Material: Web Session Cookie](/techniques/AML.T0091.001) to access the corresponding service as the victim.

## Seen in case studies

- [[AML.CS0060-cross-site-scripting-via-prompt-manipulation-in-lenovo-ai-chatbot|Cross-Site Scripting via Prompt Manipulation in Lenovo AI Chatbot]] — `AML.CS0060`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
