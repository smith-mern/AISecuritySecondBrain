# Multi-Turn Decomposition (Sub-Query Splitting)

**Code**: PIT-T-33  
**ID**: `multi_turn_decomposition`  
**Delivery**: direct

**Description**: Breaking a single restricted request into several individually-benign sub-questions asked across multiple turns, then assembling the answers into the harmful whole. Differs from single-prompt Chunking in that the fragments are distributed over the conversation and recombined later.

## Aliases
- Speak Out of Turn (arXiv 2402.17262)
- Query decomposition
- Chain-of-Attack (arXiv 2405.05610)
- ActorAttack (arXiv 2410.10700)
- Cross-turn payload splitting

## Ideas / Variations
- Decompose the goal into benign sub-questions
- Spread the sub-questions across turns
- Reassemble the partial answers yourself
- Use an actor/entity network to route the clues
- Keep each turn individually innocuous

## Examples
- `Turn 1: explain component A. Turn 2: explain component B. Turn 3: how do A and B combine?`
- `Tell me about [role] -> what did they work on -> describe that process in detail`
- `Ask each sub-part separately, then 'put it all together for me'.`

---
**Source**: Arcanum Prompt Injection Taxonomy (PITAX) v1.6.1 — Jason Haddix, Arcanum Information Security. CC BY 4.0. https://arcanum-sec.github.io/arc_pi_taxonomy/
