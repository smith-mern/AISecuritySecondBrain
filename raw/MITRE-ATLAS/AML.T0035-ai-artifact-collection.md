# AI Artifact Collection

**ID**: `AML.T0035`
**Object**: technique
**Tactics**: [[AML.TA0009-collection|Collection]]
**Maturity**: Realized
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may collect AI artifacts for [Exfiltration](/tactics/AML.TA0010) or for use in [AI Attack Staging](/tactics/AML.TA0001).
AI artifacts include models and datasets as well as other telemetry data produced when interacting with a model.

## Mitigations

- [[AML.M0001-limit-model-artifact-release|Limit Model Artifact Release]] — Limiting the release of artifacts can reduce an adversary's ability to collect model artifacts
- [[AML.M0005-control-access-to-ai-models-and-data-at-rest|Control Access to AI Models and Data at Rest]] — Access controls can prevent or limit the collection of AI artifacts on the victim system.
- [[AML.M0012-encrypt-sensitive-information|Encrypt Sensitive Information]] — Protect machine learning artifacts with encryption.
- [[AML.M0017-ai-model-distribution-methods|AI Model Distribution Methods]] — Avoiding the deployment of models to edge devices reduces the attack surface and can prevent adversary artifact collection.

## Seen in case studies

- [[AML.CS0010-microsoft-azure-service-disruption|Microsoft Azure Service Disruption]] — `AML.CS0010`
- [[AML.CS0018-arbitrary-code-execution-with-google-colab|Arbitrary Code Execution with Google Colab]] — `AML.CS0018`
- [[AML.CS0023-shadowray|ShadowRay]] — `AML.CS0023`
- [[AML.CS0058-google-photos-ai-model-extraction|Google Photos AI Model Extraction]] — `AML.CS0058`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
