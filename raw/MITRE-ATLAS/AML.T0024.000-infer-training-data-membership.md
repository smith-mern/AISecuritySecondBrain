# Infer Training Data Membership

**ID**: `AML.T0024.000`
**Object**: sub-technique
**Parent**: [[AML.T0024-exfiltration-via-ai-inference-api|Exfiltration via AI Inference API]]
**Tactics**: [[AML.TA0010-exfiltration|Exfiltration]]
**Maturity**: Feasible
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may infer the membership of a data sample or global characteristics of the data in its training set, which raises privacy concerns.
Some strategies make use of a shadow model that could be obtained via [Train Proxy via Replication](/techniques/AML.T0005.001), others use statistics of model prediction scores.

This can cause the victim model to leak private information, such as PII of those in the training set or other forms of protected IP.

## Mitigations

- [[AML.M0002-passive-ai-output-obfuscation|Passive AI Output Obfuscation]] — Suggested approaches:
  - Restrict the number of results shown
  - Limit specificity of output class ontology
  - Use randomized smoothing techniques
  - Reduce the precision of numerical outputs
- [[AML.M0004-restrict-number-of-ai-model-queries|Restrict Number of AI Model Queries]] — Limit the volume of API queries in a given period of time to regulate the amount and fidelity of potentially sensitive information an attacker can learn.
- [[AML.M0024-ai-telemetry-logging|AI Telemetry Logging]] — Telemetry logging can help identify if sensitive data has been exfiltrated.

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
