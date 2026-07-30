# Black-Box Optimization

**ID**: `AML.T0043.001`
**Object**: sub-technique
**Parent**: [[AML.T0043-craft-adversarial-data|Craft Adversarial Data]]
**Tactics**: [[AML.TA0001-ai-attack-staging|AI Attack Staging]]
**Maturity**: Demonstrated
**Platforms**: Predictive AI

**Description**: In Black-Box attacks, the adversary has black-box (i.e. [AI Model Inference API Access](/techniques/AML.T0040) via API access) access to the target model.
With black-box attacks, the adversary may be using an API that the victim is monitoring.
These attacks are generally less effective and require more inferences than [White-Box Optimization](/techniques/AML.T0043.000) attacks, but they require much less access.

## Mitigations

- [[AML.M0002-passive-ai-output-obfuscation|Passive AI Output Obfuscation]] — Obfuscating model outputs reduces an adversary's ability to create effective adversarial inputs.
- [[AML.M0003-model-hardening|Model Hardening]] — Hardened models are more robust to adversarial inputs.
- [[AML.M0004-restrict-number-of-ai-model-queries|Restrict Number of AI Model Queries]] — Restricting the number of queries to the model limits or slows an adversary's ability to perform black-box optimization attacks.
- [[AML.M0006-use-ensemble-methods|Use Ensemble Methods]] — Using an ensemble of models increases the difficulty of crafting effective adversarial data and improves overall robustness.
- [[AML.M0010-input-restoration|Input Restoration]] — Input restoration adds an extra layer of unknowns and randomness when an adversary evaluates the input-output relationship.
- [[AML.M0015-adversarial-input-detection|Adversarial Input Detection]] — Monitor queries and query patterns to the target model, block access if suspicious queries are detected.
- [[AML.M0019-control-access-to-ai-models-and-data-in-production|Control Access to AI Models and Data in Production]] — Access controls on model APIs can deny adversaries the access required for black-box optimization methods.

## Seen in case studies

- [[AML.CS0001-botnet-domain-generation-algorithm-dga-detection-evasion|Botnet Domain Generation Algorithm (DGA) Detection Evasion]] — `AML.CS0001`
- [[AML.CS0011-microsoft-edge-ai-evasion|Microsoft Edge AI Evasion]] — `AML.CS0011`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
