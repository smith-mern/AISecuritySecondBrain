# Generative AI Model Alignment

**ID**: `AML.M0022`
**Object**: mitigation
**Categories**: Technical - AI
**Lifecycle phases**: AI Model Engineering, AI Model Evaluation, Deployment

**Description**: When training or fine-tuning a generative AI model it is important to utilize techniques that improve model alignment with safety, security, and content policies.

The fine-tuning process can potentially remove built-in safety mechanisms in a generative AI model, but utilizing techniques such as Supervised Fine-Tuning, Reinforcement Learning from Human Feedback or AI Feedback, and Targeted Safety Context Distillation can improve the safety and alignment of the model.

## Mitigates (7)

- [[AML.T0051-llm-prompt-injection|LLM Prompt Injection]] — `AML.T0051`
- [[AML.T0053-ai-agent-tool-invocation|AI Agent Tool Invocation]] — `AML.T0053`
- [[AML.T0054-llm-jailbreak|LLM Jailbreak]] — `AML.T0054`
- [[AML.T0056-extract-llm-system-prompt|Extract LLM System Prompt]] — `AML.T0056`
- [[AML.T0057-llm-data-leakage|LLM Data Leakage]] — `AML.T0057`
- [[AML.T0061-llm-prompt-self-replication|LLM Prompt Self-Replication]] — `AML.T0061`
- [[AML.T0062-discover-llm-hallucinations|Discover LLM Hallucinations]] — `AML.T0062`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
