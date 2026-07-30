# LLM Data Leakage

**ID**: `AML.T0057`
**Object**: technique
**Tactics**: [[AML.TA0010-exfiltration|Exfiltration]]
**Maturity**: Demonstrated
**Platforms**: Generative AI, Agentic AI

**Description**: Adversaries may craft prompts that induce the LLM to leak sensitive information.
This can include private user data or proprietary information.
The leaked information may come from proprietary training data, data sources the LLM is connected to, or information from other users of the LLM.

## Mitigations

- [[AML.M0008-validate-ai-model|Validate AI Model]] — Robust evaluation of an AI model can be used to detect privacy concerns, data leakage, and potential for revealing sensitive information.
- [[AML.M0020-generative-ai-guardrails|Generative AI Guardrails]] — Guardrails can detect sensitive data and PII in model outputs.
- [[AML.M0021-generative-ai-guidelines|Generative AI Guidelines]] — Model guidelines can instruct the model to refuse a response to unsafe inputs.
- [[AML.M0022-generative-ai-model-alignment|Generative AI Model Alignment]] — Model alignment can improve the parametric safety of a model by guiding it away from unsafe prompts and responses.

## Seen in case studies

- [[AML.CS0024-morris-ii-worm-rag-based-attack|Morris II Worm: RAG-Based Attack]] — `AML.CS0024`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
