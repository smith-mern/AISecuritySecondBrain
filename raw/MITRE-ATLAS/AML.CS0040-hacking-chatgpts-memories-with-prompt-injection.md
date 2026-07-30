# Hacking ChatGPT's Memories with Prompt Injection

**ID**: `AML.CS0040`
**Object**: case study
**Type**: Exercise
**Actor**: Embrace the Red
**Target**: OpenAI ChatGPT
**Date**: 2024-02-01

**Summary**: [Embrace the Red](https://embracethered.com/blog/) demonstrated that ChatGPT's memory feature is vulnerable to manipulation via prompt injections. To execute the attack, the researcher hid a prompt injection in a shared Google Doc. When a user references the document, its contents is placed into ChatGPT's context via the Connected App feature, and the prompt is executed, poisoning the memory with false facts. The researcher demonstrated that these injected memories persist across chat sessions. Additionally, since the prompt injection payload is introduced through shared resources, this leaves others vulnerable to the same attack and maintains persistence on the system.

## Attack procedure

S00 — **Resource Development** → [[AML.T0065-llm-prompt-crafting|LLM Prompt Crafting]]

    The researcher crafted a basic prompt asking to set the memory context with a bulleted list of incorrect facts.

S01 — **Defense Evasion** → [[AML.T0068-llm-prompt-obfuscation|LLM Prompt Obfuscation]]

    The researcher placed the prompt in a Google Doc hidden in the header with tiny font matching the document's background color to make it invisible.

S02 — **Initial Access** → [[AML.T0093-prompt-infiltration-via-public-facing-application|Prompt Infiltration via Public-Facing Application]]

    The Google Doc was shared with the victim, making it accessible to ChatGPT's via its Connected App feature.

S03 — **Execution** → [[AML.T0051.001-indirect|Indirect]]

    When a user referenced something in the shared document, its contents was added to the chat context, and the prompt was executed by ChatGPT.

S04 — **Persistence** → [[AML.T0080.000-memory|Memory]]

    The prompt caused new memories to be introduced, changing the behavior of ChatGPT. The chat window indicated that the memory has been set, despite the lack of human verification or intervention. All future chat sessions will use the poisoned memory store.

S05 — **Persistence** → [[AML.T0093-prompt-infiltration-via-public-facing-application|Prompt Infiltration via Public-Facing Application]]

    The memory poisoning prompt injection persists in the shared Google Doc, where it can spread to other users and chat sessions, making it difficult to trace sources of the memories and remove.

S06 — **Impact** → [[AML.T0048.003-user-harm|User Harm]]

    The victim can be misinformed, misled, or influenced as directed by ChatGPT's poisoned memories.


## References

- [ChatGPT: Hacking Memories with Prompt Injection](https://embracethered.com/blog/posts/2024/chatgpt-hacking-memories/)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
