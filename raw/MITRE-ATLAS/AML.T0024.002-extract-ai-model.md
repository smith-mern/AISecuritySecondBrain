# Extract AI Model

**ID**: `AML.T0024.002`
**Object**: sub-technique
**Parent**: [[AML.T0024-exfiltration-via-ai-inference-api|Exfiltration via AI Inference API]]
**Tactics**: [[AML.TA0010-exfiltration|Exfiltration]]
**Maturity**: Feasible
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may extract a functional copy of a private model.
By repeatedly querying the victim's [AI Model Inference API Access](/techniques/AML.T0040), the adversary can collect the target model's inferences into a dataset.
The inferences are used as labels for training a separate model offline that will mimic the behavior and performance of the target model.

Adversaries may extract the model to avoid paying per query in an artificial-intelligence-as-a-service (AIaaS) setting.
Model extraction is used for [AI Intellectual Property Theft](/techniques/AML.T0048.004).

## Mitigations

- [[AML.M0002-passive-ai-output-obfuscation|Passive AI Output Obfuscation]] — Suggested approaches:
  - Restrict the number of results shown
  - Limit specificity of output class ontology
  - Use randomized smoothing techniques
  - Reduce the precision of numerical outputs
- [[AML.M0004-restrict-number-of-ai-model-queries|Restrict Number of AI Model Queries]] — Limit the volume of API queries in a given period of time to regulate the amount and fidelity of potentially sensitive information an attacker can learn.
- [[AML.M0024-ai-telemetry-logging|AI Telemetry Logging]] — Telemetry logging can help identify if sensitive data has been exfiltrated.

## Seen in case studies

- [[AML.CS0056-model-distillation-campaigns-targeting-anthropic-claude|Model Distillation Campaigns Targeting Anthropic Claude]] — `AML.CS0056`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
