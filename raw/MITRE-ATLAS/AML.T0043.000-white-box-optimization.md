# White-Box Optimization

**ID**: `AML.T0043.000`
**Object**: sub-technique
**Parent**: [[AML.T0043-craft-adversarial-data|Craft Adversarial Data]]
**Tactics**: [[AML.TA0001-ai-attack-staging|AI Attack Staging]]
**Maturity**: Demonstrated
**Platforms**: Predictive AI

**Description**: In White-Box Optimization, the adversary has full access to the target model and optimizes the adversarial example directly.
Adversarial examples trained in this manner are most effective against the target model.

## Mitigations

- [[AML.M0003-model-hardening|Model Hardening]] — Hardened models are more robust to adversarial inputs.
- [[AML.M0005-control-access-to-ai-models-and-data-at-rest|Control Access to AI Models and Data at Rest]] — Access controls can reduce unnecessary access to AI models and prevent an adversary from achieving white-box access.
- [[AML.M0006-use-ensemble-methods|Use Ensemble Methods]] — Using an ensemble of models increases the difficulty of crafting effective adversarial data and improves overall robustness.
- [[AML.M0010-input-restoration|Input Restoration]] — Input restoration can help remediate adversarial inputs.
- [[AML.M0015-adversarial-input-detection|Adversarial Input Detection]] — Incorporate adversarial input detection to block malicious inputs at inference time.
- [[AML.M0017-ai-model-distribution-methods|AI Model Distribution Methods]] — With full access to the model, an adversary could perform white-box attacks.

## Seen in case studies

- [[AML.CS0010-microsoft-azure-service-disruption|Microsoft Azure Service Disruption]] — `AML.CS0010`
- [[AML.CS0012-face-identification-system-evasion-via-physical-countermeasures|Face Identification System Evasion via Physical Countermeasures]] — `AML.CS0012`
- [[AML.CS0058-google-photos-ai-model-extraction|Google Photos AI Model Extraction]] — `AML.CS0058`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
