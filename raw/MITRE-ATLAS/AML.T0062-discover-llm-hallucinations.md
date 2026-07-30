# Discover LLM Hallucinations

**ID**: `AML.T0062`
**Object**: technique
**Tactics**: [[AML.TA0008-discovery|Discovery]]
**Maturity**: Demonstrated
**Platforms**: Generative AI, Agentic AI

**Description**: Adversaries may prompt large language models and identify hallucinated entities.
They may request software packages, commands, URLs, organization names, or e-mail addresses, and identify hallucinations with no connected real-world source. Discovered hallucinations provide the adversary with potential targets to [Publish Hallucinated Entities](/techniques/AML.T0060). Different LLMs have been shown to produce the same hallucinations, so the hallucinations exploited by an adversary may affect users of other LLMs.

## Mitigations

- [[AML.M0004-restrict-number-of-ai-model-queries|Restrict Number of AI Model Queries]] — Restricting number of model queries limits or slows an adversary's ability to identify possible hallucinations.
- [[AML.M0020-generative-ai-guardrails|Generative AI Guardrails]] — Guardrails can help block hallucinated content that appears in model output.
- [[AML.M0021-generative-ai-guidelines|Generative AI Guidelines]] — Guidelines can instruct the model to avoid producing hallucinated content.
- [[AML.M0022-generative-ai-model-alignment|Generative AI Model Alignment]] — Model alignment can help steer the model away from hallucinated content.

## Seen in case studies

- [[AML.CS0022-chatgpt-package-hallucination|ChatGPT Package Hallucination]] — `AML.CS0022`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
