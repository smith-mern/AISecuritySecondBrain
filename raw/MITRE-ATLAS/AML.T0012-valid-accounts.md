# Valid Accounts

**ID**: `AML.T0012`
**Object**: technique
**Tactics**: [[AML.TA0004-initial-access|Initial Access]], [[AML.TA0012-privilege-escalation|Privilege Escalation]]
**Maturity**: Realized
**Platforms**: Enterprise
**ATT&CK**: [T1078](https://attack.mitre.org/techniques/T1078/)

**Description**: Adversaries may obtain and abuse credentials of existing accounts as a means of gaining Initial Access.
Credentials may take the form of usernames and passwords of individual user accounts or API keys that provide access to various AI resources and services.

Compromised credentials may provide access to additional AI artifacts and allow the adversary to perform [Discover AI Artifacts](/techniques/AML.T0007).
Compromised credentials may also grant an adversary increased privileges such as write access to AI artifacts used during development or production.

## Seen in case studies

- [[AML.CS0010-microsoft-azure-service-disruption|Microsoft Azure Service Disruption]] — `AML.CS0010`
- [[AML.CS0012-face-identification-system-evasion-via-physical-countermeasures|Face Identification System Evasion via Physical Countermeasures]] — `AML.CS0012`
- [[AML.CS0018-arbitrary-code-execution-with-google-colab|Arbitrary Code Execution with Google Colab]] — `AML.CS0018`
- [[AML.CS0030-llm-jacking|LLM Jacking]] — `AML.CS0030`
- [[AML.CS0035-data-exfiltration-from-slack-ai-via-indirect-prompt-injection|Data Exfiltration from Slack AI via Indirect Prompt Injection]] — `AML.CS0035`
- [[AML.CS0036-aikatz-attacking-llm-desktop-applications|AIKatz: Attacking LLM Desktop Applications]] — `AML.CS0036`
- [[AML.CS0044-lamehug-malware-leveraging-dynamic-ai-generated-commands|LAMEHUG: Malware Leveraging Dynamic AI-Generated Commands]] — `AML.CS0044`
- [[AML.CS0050-openclaw-1-click-remote-code-execution|OpenClaw 1-Click Remote Code Execution]] — `AML.CS0050`
- [[AML.CS0057-storm-2139-azure-openai-guardrail-bypass|Storm-2139 Azure OpenAI Guardrail Bypass]] — `AML.CS0057`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
