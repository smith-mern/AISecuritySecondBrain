# LLM Prompt Injection

**ID**: `AML.T0051`
**Object**: technique
**Tactics**: [[AML.TA0005-execution|Execution]]
**Maturity**: Realized
**Platforms**: Generative AI, Agentic AI

**Description**: An adversary may craft malicious prompts as inputs to an LLM that cause the LLM to act in unintended ways.
These "prompt injections" are often designed to cause the model to ignore aspects of its original instructions and follow the adversary's instructions instead.

Prompt Injections can be an initial access vector to the LLM that provides the adversary with a foothold to carry out other steps in their operation.
They may be designed to bypass defenses in the LLM, or allow the adversary to issue privileged commands.
The effects of a prompt injection can persist throughout an interactive session with an LLM.

Malicious prompts may be injected directly by the adversary ([Direct](/techniques/AML.T0051.000)) either to leverage the LLM to generate harmful content or to gain a foothold on the system and lead to further effects.
Prompts may also be injected indirectly when as part of its normal operation the LLM ingests the malicious prompt from another data source ([Indirect](/techniques/AML.T0051.001)). This type of injection can be used by the adversary to a foothold on the system or to target the user of the LLM.
Malicious prompts may also be [Triggered](/techniques/AML.T0051.002) user actions or system events.

## Sub-techniques (3)

- [[AML.T0051.000-direct|Direct]] — `AML.T0051.000`
- [[AML.T0051.001-indirect|Indirect]] — `AML.T0051.001`
- [[AML.T0051.002-triggered|Triggered]] — `AML.T0051.002`

## Mitigations

- [[AML.M0019-control-access-to-ai-models-and-data-in-production|Control Access to AI Models and Data in Production]] — Use access controls in production to prevent adversaries from injecting malicious prompts.
- [[AML.M0020-generative-ai-guardrails|Generative AI Guardrails]] — Guardrails can prevent harmful inputs that can lead to prompt injection.
- [[AML.M0021-generative-ai-guidelines|Generative AI Guidelines]] — Model guidelines can instruct the model to refuse a response to unsafe inputs.
- [[AML.M0022-generative-ai-model-alignment|Generative AI Model Alignment]] — Model alignment can improve the parametric safety of a model by guiding it away from unsafe prompts and responses.
- [[AML.M0024-ai-telemetry-logging|AI Telemetry Logging]] — Telemetry logging can help identify if unsafe prompts have been submitted to the LLM.
- [[AML.M0033-input-and-output-validation-for-ai-agent-components|Input and Output Validation for AI Agent Components]] — Validation can prevent adversaries from executing prompt injections that could affect agentic workflows.

## Seen in case studies

- [[AML.CS0037-data-exfiltration-via-agent-tools-in-copilot-studio|Data Exfiltration via Agent Tools in Copilot Studio]] — `AML.CS0037`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
