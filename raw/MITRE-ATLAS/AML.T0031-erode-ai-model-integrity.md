# Erode AI Model Integrity

**ID**: `AML.T0031`
**Object**: technique
**Tactics**: [[AML.TA0011-impact|Impact]]
**Maturity**: Realized
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may degrade the target model's performance with adversarial data inputs to erode confidence in the system over time.
This can lead to the victim organization wasting time and money both attempting to fix the system and performing the tasks it was meant to automate by hand.

## Mitigations

- [[AML.M0003-model-hardening|Model Hardening]] — Hardened models are less susceptible to integrity attacks.
- [[AML.M0006-use-ensemble-methods|Use Ensemble Methods]] — Using multiple different models increases robustness to attack.
- [[AML.M0010-input-restoration|Input Restoration]] — Preprocessing model inputs can prevent malicious data from going through the machine learning pipeline.
- [[AML.M0015-adversarial-input-detection|Adversarial Input Detection]] — Incorporate adversarial input detection into the pipeline before inputs reach the model.

## Seen in case studies

- [[AML.CS0005-attack-on-machine-translation-services|Attack on Machine Translation Services]] — `AML.CS0005`
- [[AML.CS0006-clearviewai-misconfiguration|ClearviewAI Misconfiguration]] — `AML.CS0006`
- [[AML.CS0009-tay-poisoning|Tay Poisoning]] — `AML.CS0009`
- [[AML.CS0019-poisongpt|PoisonGPT]] — `AML.CS0019`
- [[AML.CS0025-web-scale-data-poisoning-split-view-attack|Web-Scale Data Poisoning: Split-View Attack]] — `AML.CS0025`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
