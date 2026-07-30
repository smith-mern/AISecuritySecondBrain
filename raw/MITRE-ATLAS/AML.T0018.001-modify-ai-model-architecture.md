# Modify AI Model Architecture

**ID**: `AML.T0018.001`
**Object**: sub-technique
**Parent**: [[AML.T0018-manipulate-ai-model|Manipulate AI Model]]
**Tactics**: [[AML.TA0001-ai-attack-staging|AI Attack Staging]], [[AML.TA0006-persistence|Persistence]]
**Maturity**: Demonstrated
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may directly modify an AI model's architecture to re-define it's behavior. This can include adding or removing layers as well as adding pre or post-processing operations.

The effects could include removing the ability to predict certain classes, adding erroneous operations to increase computation costs, or degrading performance. Additionally, a separate adversary-defined network could be injected into the computation graph, which can change the behavior based on the inputs, effectively creating a backdoor.

## Mitigations

- [[AML.M0005-control-access-to-ai-models-and-data-at-rest|Control Access to AI Models and Data at Rest]] — Access controls can prevent tampering with ML artifacts and prevent unauthorized copying.
- [[AML.M0008-validate-ai-model|Validate AI Model]] — Ensure that acquired models do not respond to potential backdoor triggers or adversarial influence.
- [[AML.M0013-code-signing|Code Signing]] — Code signing provides a guarantee that the model has not been manipulated after signing took place.

## Seen in case studies

- [[AML.CS0013-backdoor-attack-on-deep-learning-models-in-mobile-apps|Backdoor Attack on Deep Learning Models in Mobile Apps]] — `AML.CS0013`
- [[AML.CS0028-ai-model-tampering-via-supply-chain-attack|AI Model Tampering via Supply Chain Attack]] — `AML.CS0028`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
