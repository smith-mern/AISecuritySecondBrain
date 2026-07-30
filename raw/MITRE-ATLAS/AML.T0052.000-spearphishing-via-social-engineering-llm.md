# Spearphishing via Social Engineering LLM

**ID**: `AML.T0052.000`
**Object**: sub-technique
**Parent**: [[AML.T0052-phishing|Phishing]]
**Tactics**: [[AML.TA0004-initial-access|Initial Access]], [[AML.TA0015-lateral-movement|Lateral Movement]]
**Maturity**: Demonstrated
**Platforms**: Enterprise

**Description**: Adversaries may turn LLMs into targeted social engineers.
LLMs are capable of interacting with users via text conversations.
They can be instructed by an adversary to seek sensitive information from a user and act as effective social engineers.
They can be targeted towards particular personas defined by the adversary.
This allows adversaries to scale spearphishing efforts and target individuals to reveal private information such as credentials to privileged systems.

## Mitigations

- [[AML.M0018-user-training|User Training]] — Train users to identify phishing attempts and understand that AI can be used to generate targeted and convincing messages.
- [[AML.M0034-deepfake-detection|Deepfake Detection]] — Deepfake detection can be used to identify and block phishing attempts that use generated content.

## Seen in case studies

- [[AML.CS0020-indirect-prompt-injection-threats-bing-chat-data-pirate|Indirect Prompt Injection Threats: Bing Chat Data Pirate]] — `AML.CS0020`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
