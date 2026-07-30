# AI Agent Context Poisoning

**ID**: `AML.T0080`
**Object**: technique
**Tactics**: [[AML.TA0006-persistence|Persistence]]
**Maturity**: Demonstrated
**Platforms**: Generative AI, Agentic AI

**Description**: Adversaries may attempt to manipulate the context used by an AI agent's large language model (LLM) to influence the responses it generates or actions it takes. This allows an adversary to persistently change the behavior of the target agent and further their goals.

Context poisoning can be accomplished by prompting the an LLM to add instructions or preferences to memory (See [Memory](/techniques/AML.T0080.000)) or by simply prompting an LLM that uses prior messages in a thread as part of its context (See [Thread](/techniques/AML.T0080.001)).

## Sub-techniques (2)

- [[AML.T0080.000-memory|Memory]] — `AML.T0080.000`
- [[AML.T0080.001-thread|Thread]] — `AML.T0080.001`

## Mitigations

- [[AML.M0031-memory-hardening|Memory Hardening]] — Memory hardening can help protect LLM memory from manipulation and prevent poisoned memories from executing.

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
