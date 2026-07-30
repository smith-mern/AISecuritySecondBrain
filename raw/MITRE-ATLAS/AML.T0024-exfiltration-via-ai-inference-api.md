# Exfiltration via AI Inference API

**ID**: `AML.T0024`
**Object**: technique
**Tactics**: [[AML.TA0010-exfiltration|Exfiltration]]
**Maturity**: Feasible
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may exfiltrate private information via [AI Model Inference API Access](/techniques/AML.T0040).
AI Models have been shown leak private information about their training data (e.g.  [Infer Training Data Membership](/techniques/AML.T0024.000), [Invert AI Model](/techniques/AML.T0024.001)).
The model itself may also be extracted ([Extract AI Model](/techniques/AML.T0024.002)) for the purposes of [AI Intellectual Property Theft](/techniques/AML.T0048.004).

Exfiltration of information relating to private training data raises privacy concerns.
Private training data may include personally identifiable information, or other protected data.

## Sub-techniques (3)

- [[AML.T0024.000-infer-training-data-membership|Infer Training Data Membership]] — `AML.T0024.000`
- [[AML.T0024.001-invert-ai-model|Invert AI Model]] — `AML.T0024.001`
- [[AML.T0024.002-extract-ai-model|Extract AI Model]] — `AML.T0024.002`

## Mitigations

- [[AML.M0004-restrict-number-of-ai-model-queries|Restrict Number of AI Model Queries]] — Limit the volume of API queries in a given period of time to regulate the amount and fidelity of potentially sensitive information an attacker can learn.
- [[AML.M0019-control-access-to-ai-models-and-data-in-production|Control Access to AI Models and Data in Production]] — Adversaries can use unrestricted API access to build a proxy training dataset and reveal private information.
- [[AML.M0024-ai-telemetry-logging|AI Telemetry Logging]] — Telemetry logging can help identify if sensitive data has been exfiltrated.

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
