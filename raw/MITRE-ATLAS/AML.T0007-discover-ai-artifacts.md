# Discover AI Artifacts

**ID**: `AML.T0007`
**Object**: technique
**Tactics**: [[AML.TA0008-discovery|Discovery]]
**Maturity**: Demonstrated
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may search private sources to identify AI learning artifacts that exist on the system and gather information about them.
These artifacts can include the software stack used to train and deploy models, training and testing data management systems, container registries, software repositories, and model zoos.

This information can be used to identify targets for further collection, exfiltration, or disruption, and to tailor and improve attacks.

## Mitigations

- [[AML.M0005-control-access-to-ai-models-and-data-at-rest|Control Access to AI Models and Data at Rest]] — Access controls can limit an adversary's ability to identify AI models, datasets, and other artifacts on a system.
- [[AML.M0012-encrypt-sensitive-information|Encrypt Sensitive Information]] — Encrypting AI artifacts can protect against adversary attempts to discover sensitive information.

## Seen in case studies

- [[AML.CS0027-organization-confusion-on-hugging-face|Organization Confusion on Hugging Face]] — `AML.CS0027`
- [[AML.CS0028-ai-model-tampering-via-supply-chain-attack|AI Model Tampering via Supply Chain Attack]] — `AML.CS0028`
- [[AML.CS0058-google-photos-ai-model-extraction|Google Photos AI Model Extraction]] — `AML.CS0058`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
