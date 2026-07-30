# Memory

**ID**: `AML.T0080.000`
**Object**: sub-technique
**Parent**: [[AML.T0080-ai-agent-context-poisoning|AI Agent Context Poisoning]]
**Tactics**: [[AML.TA0006-persistence|Persistence]]
**Maturity**: Demonstrated
**Platforms**: Generative AI, Agentic AI

**Description**: Adversaries may manipulate the memory of a large language model (LLM) in order to persist changes to the LLM to future chat sessions. 

Memory is a common feature in LLMs that allows them to remember information across chat sessions by utilizing a user-specific database. Because the memory is controlled via normal conversations with the user (e.g. "remember my preference for ...") an adversary can inject memories via Direct or Indirect Prompt Injection. Memories may contain malicious instructions (e.g. instructions that leak private conversations) or may promote the adversary's hidden agenda (e.g. manipulating the user).

## Mitigations

- [[AML.M0031-memory-hardening|Memory Hardening]] — Memory hardening can help protect LLM memory from manipulation and prevent poisoned memories from executing.

## Seen in case studies

- [[AML.CS0036-aikatz-attacking-llm-desktop-applications|AIKatz: Attacking LLM Desktop Applications]] — `AML.CS0036`
- [[AML.CS0040-hacking-chatgpts-memories-with-prompt-injection|Hacking ChatGPT's Memories with Prompt Injection]] — `AML.CS0040`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
