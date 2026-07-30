# Deepfake Detection

**ID**: `AML.M0034`
**Object**: mitigation
**Categories**: Technical - AI
**Lifecycle phases**: AI Model Engineering, AI Model Evaluation, Deployment, Monitoring and Maintenance

**Description**: Apply deepfake detection algorithms against any untrusted or user-provided data, especially in impactful applications such as biometric verification, to block generated content.

Detectors may use a combination of approaches, including:
- AI models trained to differentiate between real and deepfake content.
- Identifying common inconsistencies in deepfake content, such as unnatural facial movements, audio mismatches, or pixel-level artifacts.
- Biometrics analysis, such blinking, eye movements, and microexpressions.

## Mitigates (5)

- [[AML.T0015-evade-ai-model|Evade AI Model]] — `AML.T0015`
- [[AML.T0052-phishing|Phishing]] — `AML.T0052`
- [[AML.T0052.000-spearphishing-via-social-engineering-llm|Spearphishing via Social Engineering LLM]] — `AML.T0052.000`
- [[AML.T0052.001-deepfake-assisted-phishing|Deepfake-Assisted Phishing]] — `AML.T0052.001`
- [[AML.T0088-generate-deepfakes|Generate Deepfakes]] — `AML.T0088`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
