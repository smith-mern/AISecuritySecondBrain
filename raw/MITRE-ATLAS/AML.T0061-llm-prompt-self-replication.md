# LLM Prompt Self-Replication

**ID**: `AML.T0061`
**Object**: technique
**Tactics**: [[AML.TA0006-persistence|Persistence]]
**Maturity**: Demonstrated
**Platforms**: Generative AI, Agentic AI

**Description**: An adversary may use a carefully crafted [LLM Prompt Injection](/techniques/AML.T0051) designed to cause the LLM to replicate the prompt as part of its output. This allows the prompt to propagate to other LLMs and persist on the system. The self-replicating prompt is typically paired with other malicious instructions (ex: [LLM Jailbreak](/techniques/AML.T0054), [LLM Data Leakage](/techniques/AML.T0057)).

## Mitigations

- [[AML.M0020-generative-ai-guardrails|Generative AI Guardrails]] — Guardrails can help prevent replication attacks in model inputs and outputs.
- [[AML.M0021-generative-ai-guidelines|Generative AI Guidelines]] — Guidelines can help instruct the model to produce more secure output, preventing the model from generating self-replicating outputs.
- [[AML.M0022-generative-ai-model-alignment|Generative AI Model Alignment]] — Model alignment can increase the security of models to self replicating prompt attacks.

## Seen in case studies

- [[AML.CS0024-morris-ii-worm-rag-based-attack|Morris II Worm: RAG-Based Attack]] — `AML.CS0024`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
