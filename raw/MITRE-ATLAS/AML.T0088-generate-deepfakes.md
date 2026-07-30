# Generate Deepfakes

**ID**: `AML.T0088`
**Object**: technique
**Tactics**: [[AML.TA0001-ai-attack-staging|AI Attack Staging]]
**Maturity**: Realized
**Platforms**: Predictive AI, Enterprise

**Description**: Adversaries may use generative artificial intelligence (GenAI) to create synthetic media (i.e. imagery, video, audio, and text) that appear authentic. These "[deepfakes]( https://en.wikipedia.org/wiki/Deepfake)" may mimic a real person or depict fictional personas. Adversaries may use deepfakes for impersonation to conduct [Phishing](/techniques/AML.T0052) or to evade AI applications such as biometric identity verification systems (see [Evade AI Model](/techniques/AML.T0015)).

Manipulation of media has been possible for a long time, however GenAI reduces the skill and level of effort required, allowing adversaries to rapidly scale operations to target more users or systems. It also makes real-time manipulations feasible.

Adversaries may utilize open-source models and software that were designed for legitimate use cases to generate deepfakes for malicious use. However, there are some projects specifically tailored towards malicious use cases such as [ProKYC](https://www.catonetworks.com/blog/prokyc-selling-deepfake-tool-for-account-fraud-attacks/).

## Mitigations

- [[AML.M0009-use-multi-modal-sensors|Use Multi-Modal Sensors]] — Using a variety of sensors, such as IR depth cameras, can aid in detecting deepfakes.
- [[AML.M0034-deepfake-detection|Deepfake Detection]] — Deepfake detection can be used to identify and block generated content.

## Seen in case studies

- [[AML.CS0033-live-deepfake-image-injection-to-evade-mobile-kyc-verification|Live Deepfake Image Injection to Evade Mobile KYC Verification]] — `AML.CS0033`
- [[AML.CS0034-prokyc-deepfake-tool-for-account-fraud-attacks|ProKYC: Deepfake Tool for Account Fraud Attacks]] — `AML.CS0034`
- [[AML.CS0057-storm-2139-azure-openai-guardrail-bypass|Storm-2139 Azure OpenAI Guardrail Bypass]] — `AML.CS0057`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
