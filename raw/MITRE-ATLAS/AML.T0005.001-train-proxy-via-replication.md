# Train Proxy via Replication

**ID**: `AML.T0005.001`
**Object**: sub-technique
**Parent**: [[AML.T0005-create-proxy-ai-model|Create Proxy AI Model]]
**Tactics**: [[AML.TA0001-ai-attack-staging|AI Attack Staging]]
**Maturity**: Demonstrated
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may replicate a private model.
By repeatedly querying the victim's [AI Model Inference API Access](/techniques/AML.T0040), the adversary can collect the target model's inferences into a dataset.
The inferences are used as labels for training a separate model offline that will mimic the behavior and performance of the target model.

A replicated model that closely mimic's the target model is a valuable resource in staging the attack.
The adversary can use the replicated model to [Craft Adversarial Data](/techniques/AML.T0043) for various purposes (e.g. [Evade AI Model](/techniques/AML.T0015), [Spamming AI System with Chaff Data](/techniques/AML.T0046)).

## Mitigations

- [[AML.M0002-passive-ai-output-obfuscation|Passive AI Output Obfuscation]] — Obfuscating model outputs restricts an adversary's ability to create an accurate proxy model by querying a model and observing its outputs.
- [[AML.M0004-restrict-number-of-ai-model-queries|Restrict Number of AI Model Queries]] — Restricting the number of queries to the model decreases an adversary's ability to replicate an accurate proxy model.
- [[AML.M0024-ai-telemetry-logging|AI Telemetry Logging]] — Telemetry logging can help identify if a proxy training dataset has been exfiltrated.

## Seen in case studies

- [[AML.CS0005-attack-on-machine-translation-services|Attack on Machine Translation Services]] — `AML.CS0005`
- [[AML.CS0008-proofpoint-evasion|ProofPoint Evasion]] — `AML.CS0008`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
