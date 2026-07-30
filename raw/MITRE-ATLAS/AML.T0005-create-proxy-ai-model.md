# Create Proxy AI Model

**ID**: `AML.T0005`
**Object**: technique
**Tactics**: [[AML.TA0001-ai-attack-staging|AI Attack Staging]]
**Maturity**: Demonstrated
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may obtain models to serve as proxies for the target model in use at the victim organization.
Proxy models are used to simulate complete access to the target model in a fully offline manner.

Adversaries may train models from representative datasets, attempt to replicate models from victim inference APIs, or use available pre-trained models.

## Sub-techniques (3)

- [[AML.T0005.000-train-proxy-via-gathered-ai-artifacts|Train Proxy via Gathered AI Artifacts]] — `AML.T0005.000`
- [[AML.T0005.001-train-proxy-via-replication|Train Proxy via Replication]] — `AML.T0005.001`
- [[AML.T0005.002-use-pre-trained-model|Use Pre-Trained Model]] — `AML.T0005.002`

## Mitigations

- [[AML.M0000-limit-public-release-of-information|Limit Public Release of Information]] — Limiting release of technical information about a model and training data can reduce an adversary's ability to create an accurate proxy model.
- [[AML.M0001-limit-model-artifact-release|Limit Model Artifact Release]] — Limiting the release of model artifacts can reduce an adversary's ability to create an accurate proxy model.
- [[AML.M0002-passive-ai-output-obfuscation|Passive AI Output Obfuscation]] — Obfuscating model outputs can reduce an adversary's ability to produce an accurate proxy model.
- [[AML.M0004-restrict-number-of-ai-model-queries|Restrict Number of AI Model Queries]] — Restricting the number of queries to the model decreases an adversary's ability to replicate an accurate proxy model.
- [[AML.M0019-control-access-to-ai-models-and-data-in-production|Control Access to AI Models and Data in Production]] — Access controls on models APIs can reduce an adversary's ability to produce an accurate proxy model.

## Seen in case studies

- [[AML.CS0000-evasion-of-deep-learning-detector-for-malware-cc-traffic|Evasion of Deep Learning Detector for Malware C&C Traffic]] — `AML.CS0000`
- [[AML.CS0012-face-identification-system-evasion-via-physical-countermeasures|Face Identification System Evasion via Physical Countermeasures]] — `AML.CS0012`
- [[AML.CS0014-confusing-antimalware-neural-networks|Confusing Antimalware Neural Networks]] — `AML.CS0014`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
