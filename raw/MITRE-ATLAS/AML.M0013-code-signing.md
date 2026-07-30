# Code Signing

**ID**: `AML.M0013`
**Object**: mitigation
**Categories**: Technical - Cyber
**Lifecycle phases**: Deployment

**Description**: Enforce binary and application integrity with digital signature verification to prevent untrusted code from executing. Adversaries can embed malicious code in AI software or models. Developers should also cryptographically sign SBOM and AIBOM components that track model or data provenance. Enforcement of code signing can prevent the compromise of the AI supply chain and prevent execution of malicious code.

## Mitigates (8)

- [[AML.T0010.001-ai-software|AI Software]] — `AML.T0010.001`
- [[AML.T0010.003-model|Model]] — `AML.T0010.003`
- [[AML.T0011.000-unsafe-ai-artifacts|Unsafe AI Artifacts]] — `AML.T0011.000`
- [[AML.T0011.001-malicious-package|Malicious Package]] — `AML.T0011.001`
- [[AML.T0018-manipulate-ai-model|Manipulate AI Model]] — `AML.T0018`
- [[AML.T0018.000-poison-ai-model|Poison AI Model]] — `AML.T0018.000`
- [[AML.T0018.001-modify-ai-model-architecture|Modify AI Model Architecture]] — `AML.T0018.001`
- [[AML.T0018.002-embed-malware|Embed Malware]] — `AML.T0018.002`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
