# Poison Training Data

**ID**: `AML.T0020`
**Object**: technique
**Tactics**: [[AML.TA0003-resource-development|Resource Development]], [[AML.TA0006-persistence|Persistence]]
**Maturity**: Realized
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may attempt to poison datasets used by an AI model by modifying the underlying data or its labels.
This allows the adversary to embed vulnerabilities in AI models trained on the data that may not be easily detectable.
Data poisoning attacks may or may not require modifying the labels.
The embedded vulnerability is activated at a later time by data samples with an [Insert Backdoor Trigger](/techniques/AML.T0043.004)

Poisoned data can be introduced via [AI Supply Chain Compromise](/techniques/AML.T0010) or the data may be poisoned after the adversary gains [Initial Access](/tactics/AML.TA0004) to the system.

## Mitigations

- [[AML.M0001-limit-model-artifact-release|Limit Model Artifact Release]] — Published datasets can be a target for poisoning attacks.
- [[AML.M0005-control-access-to-ai-models-and-data-at-rest|Control Access to AI Models and Data at Rest]] — Access controls can prevent tampering with ML artifacts and prevent unauthorized copying.
- [[AML.M0007-sanitize-training-data|Sanitize Training Data]] — Detect modification of data and labels which may cause adversarial model drift or backdoor attacks.
- [[AML.M0008-validate-ai-model|Validate AI Model]] — Robust evaluation of an AI model can help increase confidence that the model has not been poisoned.
- [[AML.M0023-ai-bill-of-materials|AI Bill of Materials]] — An AI BOM can help users identify untrustworthy model artifacts.
- [[AML.M0025-maintain-ai-dataset-provenance|Maintain AI Dataset Provenance]] — Dataset provenance can protect against poisoning of training data

## Seen in case studies

- [[AML.CS0002-virustotal-poisoning|VirusTotal Poisoning]] — `AML.CS0002`
- [[AML.CS0009-tay-poisoning|Tay Poisoning]] — `AML.CS0009`
- [[AML.CS0025-web-scale-data-poisoning-split-view-attack|Web-Scale Data Poisoning: Split-View Attack]] — `AML.CS0025`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
