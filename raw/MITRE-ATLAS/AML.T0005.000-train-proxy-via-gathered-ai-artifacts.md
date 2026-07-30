# Train Proxy via Gathered AI Artifacts

**ID**: `AML.T0005.000`
**Object**: sub-technique
**Parent**: [[AML.T0005-create-proxy-ai-model|Create Proxy AI Model]]
**Tactics**: [[AML.TA0001-ai-attack-staging|AI Attack Staging]]
**Maturity**: Demonstrated
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Proxy models may be trained from AI artifacts (such as data, model architectures, and pre-trained models) that are representative of the target model gathered by the adversary.
This can be used to develop attacks that require higher levels of access than the adversary has available or as a means to validate pre-existing attacks without interacting with the target model.

## Mitigations

- [[AML.M0000-limit-public-release-of-information|Limit Public Release of Information]] — Limiting release of technical information about a model and training data can reduce an adversary's ability to create an accurate proxy model.
- [[AML.M0001-limit-model-artifact-release|Limit Model Artifact Release]] — Limiting the release of model artifacts can reduce an adversary's ability to create an accurate proxy model.

## Seen in case studies

- [[AML.CS0007-gpt-2-model-replication|GPT-2 Model Replication]] — `AML.CS0007`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
