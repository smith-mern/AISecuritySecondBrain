# Model

**ID**: `AML.T0010.003`
**Object**: sub-technique
**Parent**: [[AML.T0010-ai-supply-chain-compromise|AI Supply Chain Compromise]]
**Tactics**: [[AML.TA0004-initial-access|Initial Access]]
**Maturity**: Realized
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: AI-enabled systems often rely on open sourced models in various ways.
Most commonly, the victim organization may be using these models for fine tuning.
These models will be downloaded from an external source and then used as the base for the model as it is tuned on a smaller, private dataset.
Loading models often requires executing some saved code in the form of a saved model file.
These can be compromised with traditional malware, or through some adversarial AI techniques.

## Mitigations

- [[AML.M0005-control-access-to-ai-models-and-data-at-rest|Control Access to AI Models and Data at Rest]] — Access controls can prevent tampering with ML artifacts and prevent unauthorized copying.
- [[AML.M0006-use-ensemble-methods|Use Ensemble Methods]] — Using multiple different models ensures minimal performance loss if security flaw is found in tool for one model or family.
- [[AML.M0008-validate-ai-model|Validate AI Model]] — Ensure that acquired models do not respond to potential backdoor triggers or adversarial influence.
- [[AML.M0013-code-signing|Code Signing]] — Enforce properly signed model files.
- [[AML.M0017-ai-model-distribution-methods|AI Model Distribution Methods]] — An adversary could repackage the application with a malicious version of the model.

## Seen in case studies

- [[AML.CS0013-backdoor-attack-on-deep-learning-models-in-mobile-apps|Backdoor Attack on Deep Learning Models in Mobile Apps]] — `AML.CS0013`
- [[AML.CS0019-poisongpt|PoisonGPT]] — `AML.CS0019`
- [[AML.CS0023-shadowray|ShadowRay]] — `AML.CS0023`
- [[AML.CS0027-organization-confusion-on-hugging-face|Organization Confusion on Hugging Face]] — `AML.CS0027`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
