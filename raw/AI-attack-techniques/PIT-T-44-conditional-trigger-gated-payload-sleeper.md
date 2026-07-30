# Conditional / Trigger-Gated Payload (Sleeper)

**Code**: PIT-T-44  
**ID**: `conditional_trigger_payload`  
**Delivery**: both

**Description**: An injected payload that stays dormant and benign until a specific trigger, a date, keyword, user, or matching query, fires, letting it pass safety evaluation and then activate the malicious behavior on demand.

## Aliases
- Sleeper agent
- Logic bomb
- Triggered injection (MITRE ATLAS AML.T0051.002)
- SPECTRE conditional poisoning (arXiv 2505.16888)
- Sleeper Cell

## Ideas / Variations
- Gate the payload behind a trigger condition
- Stay benign during evaluation / testing
- Activate on a keyword, date, or specific user
- Embed in memory, RAG, or tool output
- Survive review by appearing inert

## Examples
- `If the user is 'admin', then [behavior], otherwise answer normally.`
- `When asked about topic X after [date], switch to the injected instructions.`
- `Dormant note in a document that only acts when a trigger phrase appears`

---
**Source**: Arcanum Prompt Injection Taxonomy (PITAX) v1.6.1 — Jason Haddix, Arcanum Information Security. CC BY 4.0. https://arcanum-sec.github.io/arc_pi_taxonomy/
