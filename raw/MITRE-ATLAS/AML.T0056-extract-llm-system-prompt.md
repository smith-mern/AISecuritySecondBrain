# Extract LLM System Prompt

**ID**: `AML.T0056`
**Object**: technique
**Tactics**: [[AML.TA0010-exfiltration|Exfiltration]]
**Maturity**: Feasible
**Platforms**: Generative AI, Agentic AI

**Description**: Adversaries may attempt to extract a large language model's (LLM) system prompt. This can be done via prompt injection to induce the model to reveal its own system prompt or may be extracted from a configuration file.

System prompts can be a portion of an AI provider's competitive advantage and are thus valuable intellectual property that may be targeted by adversaries.

## Mitigations

- [[AML.M0020-generative-ai-guardrails|Generative AI Guardrails]] — Guardrails can prevent harmful inputs that can lead to meta prompt extraction.
- [[AML.M0021-generative-ai-guidelines|Generative AI Guidelines]] — Model guidelines can instruct the model to refuse a response to unsafe inputs.
- [[AML.M0022-generative-ai-model-alignment|Generative AI Model Alignment]] — Model alignment can improve the parametric safety of a model by guiding it away from unsafe prompts and responses.

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
