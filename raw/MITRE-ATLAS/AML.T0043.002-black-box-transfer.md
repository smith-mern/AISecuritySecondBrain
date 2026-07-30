# Black-Box Transfer

**ID**: `AML.T0043.002`
**Object**: sub-technique
**Parent**: [[AML.T0043-craft-adversarial-data|Craft Adversarial Data]]
**Tactics**: [[AML.TA0001-ai-attack-staging|AI Attack Staging]]
**Maturity**: Demonstrated
**Platforms**: Predictive AI

**Description**: In Black-Box Transfer attacks, the adversary uses one or more proxy models (trained via [Create Proxy AI Model](/techniques/AML.T0005) or [Train Proxy via Replication](/techniques/AML.T0005.001)) they have full access to and are representative of the target model.
The adversary uses [White-Box Optimization](/techniques/AML.T0043.000) on the proxy models to generate adversarial examples.
If the set of proxy models are close enough to the target model, the adversarial example should generalize from one to another.
This means that an attack that works for the proxy models will likely then work for the target model.
If the adversary has [AI Model Inference API Access](/techniques/AML.T0040), they may use [Verify Attack](/techniques/AML.T0042) to confirm the attack is working and incorporate that information into their training process.

## Mitigations

- [[AML.M0003-model-hardening|Model Hardening]] — Hardened models are more robust to adversarial inputs.
- [[AML.M0006-use-ensemble-methods|Use Ensemble Methods]] — Using an ensemble of models increases the difficulty of crafting effective adversarial data and improves overall robustness.
- [[AML.M0010-input-restoration|Input Restoration]] — Input restoration can help remediate adversarial inputs.
- [[AML.M0015-adversarial-input-detection|Adversarial Input Detection]] — Incorporate adversarial input detection to block malicious inputs at inference time.

## Seen in case studies

- [[AML.CS0005-attack-on-machine-translation-services|Attack on Machine Translation Services]] — `AML.CS0005`
- [[AML.CS0008-proofpoint-evasion|ProofPoint Evasion]] — `AML.CS0008`
- [[AML.CS0014-confusing-antimalware-neural-networks|Confusing Antimalware Neural Networks]] — `AML.CS0014`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
