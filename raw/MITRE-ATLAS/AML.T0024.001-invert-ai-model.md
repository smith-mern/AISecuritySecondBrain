# Invert AI Model

**ID**: `AML.T0024.001`
**Object**: sub-technique
**Parent**: [[AML.T0024-exfiltration-via-ai-inference-api|Exfiltration via AI Inference API]]
**Tactics**: [[AML.TA0010-exfiltration|Exfiltration]]
**Maturity**: Feasible
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: AI models' training data could be reconstructed by exploiting the confidence scores that are available via an inference API.
By querying the inference API strategically, adversaries can back out potentially private information embedded within the training data.
This could lead to privacy violations if the attacker can reconstruct the data of sensitive features used in the algorithm.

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
