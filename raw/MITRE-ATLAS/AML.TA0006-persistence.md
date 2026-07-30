# Persistence

**ID**: `AML.TA0006`
**Object**: tactic
**Matrix position**: 6 of 16

**Description**: The adversary is trying to maintain their foothold via AI artifacts or software.

Persistence consists of techniques that adversaries use to keep access to systems across restarts, changed credentials, and other interruptions that could cut off their access.
Techniques used for persistence often involve leaving behind modified ML artifacts such as poisoned training data or manipulated AI models.

## Techniques (9)

- [[AML.T0018-manipulate-ai-model|Manipulate AI Model]] — `AML.T0018`
- [[AML.T0020-poison-training-data|Poison Training Data]] — `AML.T0020`
- [[AML.T0061-llm-prompt-self-replication|LLM Prompt Self-Replication]] — `AML.T0061`
- [[AML.T0070-rag-poisoning|RAG Poisoning]] — `AML.T0070`
- [[AML.T0080-ai-agent-context-poisoning|AI Agent Context Poisoning]] — `AML.T0080`
- [[AML.T0081-modify-ai-agent-configuration|Modify AI Agent Configuration]] — `AML.T0081`
- [[AML.T0093-prompt-infiltration-via-public-facing-application|Prompt Infiltration via Public-Facing Application]] — `AML.T0093`
- [[AML.T0099-ai-agent-tool-data-poisoning|AI Agent Tool Data Poisoning]] — `AML.T0099`
- [[AML.T0110-ai-agent-tool-poisoning|AI Agent Tool Poisoning]] — `AML.T0110`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
