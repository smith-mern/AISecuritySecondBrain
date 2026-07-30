# Datasets

**ID**: `AML.T0002.000`
**Object**: sub-technique
**Parent**: [[AML.T0002-acquire-public-ai-artifacts|Acquire Public AI Artifacts]]
**Tactics**: [[AML.TA0003-resource-development|Resource Development]]
**Maturity**: Demonstrated
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may collect public datasets to use in their operations.
Datasets used by the victim organization or datasets that are representative of the data used by the victim organization may be valuable to adversaries.
Datasets can be stored in cloud storage, or on victim-owned websites.
Some datasets require the adversary to [Establish Accounts](/techniques/AML.T0021) for access.

Acquired datasets help the adversary advance their operations, stage attacks,  and tailor attacks to the victim organization.

## Mitigations

- [[AML.M0001-limit-model-artifact-release|Limit Model Artifact Release]] — Limiting the release of datasets can reduce an adversary's ability to target production models trained on the same or similar data.

## Seen in case studies

- [[AML.CS0000-evasion-of-deep-learning-detector-for-malware-cc-traffic|Evasion of Deep Learning Detector for Malware C&C Traffic]] — `AML.CS0000`
- [[AML.CS0005-attack-on-machine-translation-services|Attack on Machine Translation Services]] — `AML.CS0005`
- [[AML.CS0007-gpt-2-model-replication|GPT-2 Model Replication]] — `AML.CS0007`
- [[AML.CS0012-face-identification-system-evasion-via-physical-countermeasures|Face Identification System Evasion via Physical Countermeasures]] — `AML.CS0012`
- [[AML.CS0014-confusing-antimalware-neural-networks|Confusing Antimalware Neural Networks]] — `AML.CS0014`
- [[AML.CS0025-web-scale-data-poisoning-split-view-attack|Web-Scale Data Poisoning: Split-View Attack]] — `AML.CS0025`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
