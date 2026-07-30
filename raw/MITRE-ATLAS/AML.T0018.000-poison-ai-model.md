# Poison AI Model

**ID**: `AML.T0018.000`
**Object**: sub-technique
**Parent**: [[AML.T0018-manipulate-ai-model|Manipulate AI Model]]
**Tactics**: [[AML.TA0001-ai-attack-staging|AI Attack Staging]], [[AML.TA0006-persistence|Persistence]]
**Maturity**: Demonstrated
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may manipulate an AI model's weights to change it's behavior or performance, resulting in a poisoned model.
Adversaries may poison a model by directly manipulating its weights, training the model on poisoned data, further fine-tuning the model, or otherwise interfering with its training process. 

The change in behavior of poisoned models may be limited to targeted categories in predictive AI models, or targeted topics, concepts, or facts in generative AI models, or aim for a general performance degradation.

## Mitigations

- [[AML.M0005-control-access-to-ai-models-and-data-at-rest|Control Access to AI Models and Data at Rest]] — Access controls can prevent tampering with ML artifacts and prevent unauthorized copying.
- [[AML.M0007-sanitize-training-data|Sanitize Training Data]] — Prevent attackers from leveraging poisoned datasets to launch backdoor attacks against a model.
- [[AML.M0008-validate-ai-model|Validate AI Model]] — Ensure that trained models do not respond to potential backdoor triggers or adversarial influence.
- [[AML.M0013-code-signing|Code Signing]] — Code signing provides a guarantee that the model has not been manipulated after signing took place.
- [[AML.M0025-maintain-ai-dataset-provenance|Maintain AI Dataset Provenance]] — Dataset provenance can protect against poisoning of models.

## Seen in case studies

- [[AML.CS0019-poisongpt|PoisonGPT]] — `AML.CS0019`
- [[AML.CS0027-organization-confusion-on-hugging-face|Organization Confusion on Hugging Face]] — `AML.CS0027`
- [[AML.CS0028-ai-model-tampering-via-supply-chain-attack|AI Model Tampering via Supply Chain Attack]] — `AML.CS0028`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
