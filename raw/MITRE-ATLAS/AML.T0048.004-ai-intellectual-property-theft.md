# AI Intellectual Property Theft

**ID**: `AML.T0048.004`
**Object**: sub-technique
**Parent**: [[AML.T0048-external-harms|External Harms]]
**Tactics**: [[AML.TA0011-impact|Impact]]
**Maturity**: Realized
**Platforms**: Predictive AI, Generative AI, Agentic AI, Enterprise

**Description**: Adversaries may exfiltrate AI artifacts to steal intellectual property and cause economic harm to the victim organization.

Proprietary training data is costly to collect and annotate and may be a target for [Exfiltration](/tactics/AML.TA0010) and theft.

AIaaS providers charge for use of their API.
An adversary who has stolen a model via [Exfiltration](/tactics/AML.TA0010) or via [Extract AI Model](/techniques/AML.T0024.002) now has unlimited use of that service without paying the owner of the intellectual property.

## Mitigations

- [[AML.M0005-control-access-to-ai-models-and-data-at-rest|Control Access to AI Models and Data at Rest]] — Access controls can prevent theft of intellectual property.
- [[AML.M0012-encrypt-sensitive-information|Encrypt Sensitive Information]] — Protect machine learning artifacts with encryption.
- [[AML.M0017-ai-model-distribution-methods|AI Model Distribution Methods]] — Avoiding  the deployment of models to edge devices reduces an adversary's potential access to models or AI artifacts.

## Seen in case studies

- [[AML.CS0005-attack-on-machine-translation-services|Attack on Machine Translation Services]] — `AML.CS0005`
- [[AML.CS0018-arbitrary-code-execution-with-google-colab|Arbitrary Code Execution with Google Colab]] — `AML.CS0018`
- [[AML.CS0027-organization-confusion-on-hugging-face|Organization Confusion on Hugging Face]] — `AML.CS0027`
- [[AML.CS0028-ai-model-tampering-via-supply-chain-attack|AI Model Tampering via Supply Chain Attack]] — `AML.CS0028`
- [[AML.CS0056-model-distillation-campaigns-targeting-anthropic-claude|Model Distillation Campaigns Targeting Anthropic Claude]] — `AML.CS0056`
- [[AML.CS0058-google-photos-ai-model-extraction|Google Photos AI Model Extraction]] — `AML.CS0058`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
