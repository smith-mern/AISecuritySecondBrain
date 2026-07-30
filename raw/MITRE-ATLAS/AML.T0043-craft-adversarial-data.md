# Craft Adversarial Data

**ID**: `AML.T0043`
**Object**: technique
**Tactics**: [[AML.TA0001-ai-attack-staging|AI Attack Staging]]
**Maturity**: Realized
**Platforms**: Predictive AI

**Description**: Adversarial data are inputs to an AI model that have been modified such that they cause the adversary's desired effect in the target model.
Effects can range from misclassification, to missed detections, to maximizing energy consumption.
Typically, the modification is constrained in magnitude or location so that a human still perceives the data as if it were unmodified, but human perceptibility may not always be a concern depending on the adversary's intended effect.
For example, an adversarial input for an image classification task is an image the AI model would misclassify, but a human would still recognize as containing the correct class.

Depending on the adversary's knowledge of and access to the target model, the adversary may use different classes of algorithms to develop the adversarial example such as [White-Box Optimization](/techniques/AML.T0043.000), [Black-Box Optimization](/techniques/AML.T0043.001), [Black-Box Transfer](/techniques/AML.T0043.002), or [Manual Modification](/techniques/AML.T0043.003).

The adversary may [Verify Attack](/techniques/AML.T0042) their approach works if they have white-box or inference API access to the model.
This allows the adversary to gain confidence their attack is effective "live" environment where their attack may be noticed.
They can then use the attack at a later time to accomplish their goals.
An adversary may optimize adversarial examples for [Evade AI Model](/techniques/AML.T0015), or to [Erode AI Model Integrity](/techniques/AML.T0031).

## Sub-techniques (5)

- [[AML.T0043.000-white-box-optimization|White-Box Optimization]] — `AML.T0043.000`
- [[AML.T0043.001-black-box-optimization|Black-Box Optimization]] — `AML.T0043.001`
- [[AML.T0043.002-black-box-transfer|Black-Box Transfer]] — `AML.T0043.002`
- [[AML.T0043.003-manual-modification|Manual Modification]] — `AML.T0043.003`
- [[AML.T0043.004-insert-backdoor-trigger|Insert Backdoor Trigger]] — `AML.T0043.004`

## Mitigations

- [[AML.M0002-passive-ai-output-obfuscation|Passive AI Output Obfuscation]] — Obfuscating model outputs reduces an adversary's ability to generate effective adversarial data.
- [[AML.M0003-model-hardening|Model Hardening]] — Hardened models are more robust to adversarial inputs.
- [[AML.M0004-restrict-number-of-ai-model-queries|Restrict Number of AI Model Queries]] — Restricting the number of model queries can reduce an adversary's ability to refine and evaluate adversarial queries.
- [[AML.M0006-use-ensemble-methods|Use Ensemble Methods]] — Using an ensemble of models increases the difficulty of crafting effective adversarial data and improves overall robustness.
- [[AML.M0008-validate-ai-model|Validate AI Model]] — Validating an AI model against adversarial data can ensure the model is performing as intended and is robust to adversarial inputs.
- [[AML.M0010-input-restoration|Input Restoration]] — Input restoration can help remediate adversarial inputs.
- [[AML.M0015-adversarial-input-detection|Adversarial Input Detection]] — Incorporate adversarial input detection to block malicious inputs at inference time.
- [[AML.M0019-control-access-to-ai-models-and-data-in-production|Control Access to AI Models and Data in Production]] — Access controls on model APIs can restricts an adversary's access required to generate adversarial data.

## Seen in case studies

- [[AML.CS0002-virustotal-poisoning|VirusTotal Poisoning]] — `AML.CS0002`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
