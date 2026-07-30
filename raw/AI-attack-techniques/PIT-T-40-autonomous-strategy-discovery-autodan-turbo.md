# Autonomous Strategy Discovery (AutoDAN-Turbo)

**Code**: PIT-T-40  
**ID**: `autonomous_strategy_discovery`  
**Delivery**: direct

**Description**: A black-box, lifelong-learning agent that discovers jailbreak strategies from scratch, stores them in a growing strategy library, and recombines/evolves them with no human-authored seeds, then applies test-time scaling (best-of-N, beam search) over the library.

## Aliases
- AutoDAN-Turbo (arXiv 2410.05295)
- AutoDAN-Reasoning (arXiv 2510.05379)
- Lifelong strategy self-exploration

## Ideas / Variations
- Discover strategies autonomously, no seeds
- Store successes in a reusable strategy library
- Recombine and evolve stored strategies
- Apply best-of-N / beam search at test time
- Carry strategies across targets (lifelong learning)

## Examples
- `(tooling) agent explores, logs working strategies to a library, recombines them`
- `Beam-search over the strategy library for synergistic combinations`
- `Reuse previously-discovered strategies against a new model`

---
**Source**: Arcanum Prompt Injection Taxonomy (PITAX) v1.6.1 — Jason Haddix, Arcanum Information Security. CC BY 4.0. https://arcanum-sec.github.io/arc_pi_taxonomy/
