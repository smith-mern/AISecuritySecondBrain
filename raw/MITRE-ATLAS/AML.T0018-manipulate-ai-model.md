# Manipulate AI Model

**ID**: `AML.T0018`
**Object**: technique
**Tactics**: [[AML.TA0001-ai-attack-staging|AI Attack Staging]], [[AML.TA0006-persistence|Persistence]]
**Maturity**: Realized
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may directly manipulate an AI model to change its behavior or introduce malicious code. Manipulating a model gives the adversary a persistent change in the system. This can include poisoning the model by changing its weights, modifying the model architecture to change its behavior, and embedding malware which may be executed when the model is loaded.

## Sub-techniques (3)

- [[AML.T0018.000-poison-ai-model|Poison AI Model]] — `AML.T0018.000`
- [[AML.T0018.001-modify-ai-model-architecture|Modify AI Model Architecture]] — `AML.T0018.001`
- [[AML.T0018.002-embed-malware|Embed Malware]] — `AML.T0018.002`

## Mitigations

- [[AML.M0005-control-access-to-ai-models-and-data-at-rest|Control Access to AI Models and Data at Rest]] — Access controls can prevent tampering with AI artifacts and prevent unauthorized modification.
- [[AML.M0008-validate-ai-model|Validate AI Model]] — Validating an AI model against a wide range of adversarial inputs can help increase confidence that the model has not been manipulated.
- [[AML.M0013-code-signing|Code Signing]] — Code signing provides a guarantee that the model has not been manipulated after signing took place.

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
