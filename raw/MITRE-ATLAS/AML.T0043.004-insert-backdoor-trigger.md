# Insert Backdoor Trigger

**ID**: `AML.T0043.004`
**Object**: sub-technique
**Parent**: [[AML.T0043-craft-adversarial-data|Craft Adversarial Data]]
**Tactics**: [[AML.TA0001-ai-attack-staging|AI Attack Staging]]
**Maturity**: Demonstrated
**Platforms**: Predictive AI

**Description**: The adversary may add a perceptual trigger into inference data.
The trigger may be imperceptible or non-obvious to humans.
This technique is used in conjunction with [Poison AI Model](/techniques/AML.T0018.000) and allows the adversary to produce their desired effect in the target model.

## Mitigations

- [[AML.M0003-model-hardening|Model Hardening]] — Hardened models are more robust to adversarial inputs.
- [[AML.M0006-use-ensemble-methods|Use Ensemble Methods]] — Using an ensemble of models increases the difficulty of crafting effective adversarial data and improves overall robustness.
- [[AML.M0008-validate-ai-model|Validate AI Model]] — Validating that an AI model does not respond to backdoor triggers can help increase confidence that the model has not been poisoned.
- [[AML.M0010-input-restoration|Input Restoration]] — Input restoration can help remediate adversarial inputs.
- [[AML.M0015-adversarial-input-detection|Adversarial Input Detection]] — Incorporate adversarial input detection to block malicious inputs at inference time.

## Seen in case studies

- [[AML.CS0013-backdoor-attack-on-deep-learning-models-in-mobile-apps|Backdoor Attack on Deep Learning Models in Mobile Apps]] — `AML.CS0013`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
