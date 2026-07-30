# Manual Modification

**ID**: `AML.T0043.003`
**Object**: sub-technique
**Parent**: [[AML.T0043-craft-adversarial-data|Craft Adversarial Data]]
**Tactics**: [[AML.TA0001-ai-attack-staging|AI Attack Staging]]
**Maturity**: Realized
**Platforms**: Predictive AI

**Description**: Adversaries may manually modify the input data to craft adversarial data.
They may use their knowledge of the target model to modify parts of the data they suspect helps the model in performing its task.
The adversary may use trial and error until they are able to verify they have a working adversarial input.

## Mitigations

- [[AML.M0003-model-hardening|Model Hardening]] — Hardened models are more robust to adversarial inputs.
- [[AML.M0004-restrict-number-of-ai-model-queries|Restrict Number of AI Model Queries]] — Restricting the number of model queries can reduce an adversary's ability to refine manually crafted adversarial inputs.
- [[AML.M0006-use-ensemble-methods|Use Ensemble Methods]] — Using an ensemble of models increases the difficulty of crafting effective adversarial data and improves overall robustness.
- [[AML.M0010-input-restoration|Input Restoration]] — Input restoration can help remediate adversarial inputs.
- [[AML.M0015-adversarial-input-detection|Adversarial Input Detection]] — Incorporate adversarial input detection to block malicious inputs at inference time.

## Seen in case studies

- [[AML.CS0000-evasion-of-deep-learning-detector-for-malware-cc-traffic|Evasion of Deep Learning Detector for Malware C&C Traffic]] — `AML.CS0000`
- [[AML.CS0003-bypassing-cylances-ai-malware-detection|Bypassing Cylance's AI Malware Detection]] — `AML.CS0003`
- [[AML.CS0032-attempted-evasion-of-ml-phishing-webpage-detection-system|Attempted Evasion of ML Phishing Webpage Detection System]] — `AML.CS0032`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
