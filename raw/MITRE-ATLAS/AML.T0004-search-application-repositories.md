# Search Application Repositories

**ID**: `AML.T0004`
**Object**: technique
**Tactics**: [[AML.TA0002-reconnaissance|Reconnaissance]]
**Maturity**: Demonstrated
**Platforms**: Enterprise

**Description**: Adversaries may search open application repositories during targeting.
Examples of these include Google Play, the iOS App store, the macOS App Store, and the Microsoft Store.

Adversaries may craft search queries seeking applications that contain AI-enabled components.
Frequently, the next step is to [Acquire Public AI Artifacts](/techniques/AML.T0002).

## Mitigations

- [[AML.M0000-limit-public-release-of-information|Limit Public Release of Information]] — Limit the release of sensitive information in the metadata of deployed systems and publicly available applications.

## Seen in case studies

- [[AML.CS0013-backdoor-attack-on-deep-learning-models-in-mobile-apps|Backdoor Attack on Deep Learning Models in Mobile Apps]] — `AML.CS0013`
- [[AML.CS0028-ai-model-tampering-via-supply-chain-attack|AI Model Tampering via Supply Chain Attack]] — `AML.CS0028`
- [[AML.CS0052-llmsmith-rce-vulnerabilities-in-llm-integrated-applications|LLMSmith: RCE Vulnerabilities in LLM-Integrated Applications]] — `AML.CS0052`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
