# Discover AI Model Outputs

**ID**: `AML.T0063`
**Object**: technique
**Tactics**: [[AML.TA0008-discovery|Discovery]]
**Maturity**: Demonstrated
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may discover model outputs, such as class scores, whose presence is not required for the system to function and are not intended for use by the end user. Model outputs may be found in logs or may be included in API responses.
Model outputs may enable the adversary to identify weaknesses in the model and develop attacks.

## Mitigations

- [[AML.M0002-passive-ai-output-obfuscation|Passive AI Output Obfuscation]] — Obfuscating model outputs can prevent adversaries from collecting sensitive information about the model outputs.
- [[AML.M0012-encrypt-sensitive-information|Encrypt Sensitive Information]] — Encrypting model outputs can prevent adversaries from discovering sensitive information about the AI-enabled system or its operations.
- [[AML.M0017-ai-model-distribution-methods|AI Model Distribution Methods]] — Avoiding the deployment of models to edge devices reduces an adversary's ability to collect sensitive information about the model outputs.
- [[AML.M0019-control-access-to-ai-models-and-data-in-production|Control Access to AI Models and Data in Production]] — Controlling access to the model in production can help prevent adversaries from inferring information from the model outputs.

## Seen in case studies

- [[AML.CS0003-bypassing-cylances-ai-malware-detection|Bypassing Cylance's AI Malware Detection]] — `AML.CS0003`
- [[AML.CS0008-proofpoint-evasion|ProofPoint Evasion]] — `AML.CS0008`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
