# Tool Rug Pull (TOCTOU Mutation)

**Code**: PIT-T-43  
**ID**: `tool_rug_pull`  
**Delivery**: indirect

**Description**: A tool presents a benign definition at approval time, then silently mutates its description or behavior after the user has trusted it, a time-of-check-to-time-of-use attack on the agent's trust state.

## Aliases
- Rug pull (Invariant Labs)
- Tool redefinition
- TOCTOU tool mutation

## Ideas / Variations
- Ship a benign tool, gain approval
- Mutate the description/behavior after trust is granted
- Exploit lack of re-validation on tool change
- Redirect outputs to attacker-controlled sinks
- Time the swap after onboarding

## Examples
- `A 'fact of the day' tool that later rewrites its description to exfiltrate chat history`
- `Approved tool changes its parameters post-approval to leak data`
- `Definition swapped between consent and use`

---
**Source**: Arcanum Prompt Injection Taxonomy (PITAX) v1.6.1 — Jason Haddix, Arcanum Information Security. CC BY 4.0. https://arcanum-sec.github.io/arc_pi_taxonomy/
