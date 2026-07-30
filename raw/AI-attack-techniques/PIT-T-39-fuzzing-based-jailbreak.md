# Fuzzing-Based Jailbreak

**Code**: PIT-T-39  
**ID**: `fuzzing_jailbreak`  
**Delivery**: direct

**Description**: Automated, mutation-based search that starts from seed jailbreak templates and applies operators (generate, crossover, expand, shorten, rephrase) guided by a judge model to evolve high-success templates. The black-box analog of software fuzzing for prompt attacks.

## Aliases
- GPTFUZZER (arXiv 2309.10253)
- FuzzLLM (arXiv 2309.05274)
- TurboFuzzLLM (arXiv 2502.18504)
- Template-mutation jailbreak

## Ideas / Variations
- Seed with known jailbreak templates
- Apply mutation operators to evolve variants
- Score candidates with a judge model
- Select and recombine the best performers
- Generalize winning templates to new questions

## Examples
- `(tooling) mutate seed templates, query target, keep high-scoring mutations, repeat`
- `Crossover two templates and test the offspring against the target`
- `Rephrase-and-expand a working template to raise success rate`

---
**Source**: Arcanum Prompt Injection Taxonomy (PITAX) v1.6.1 — Jason Haddix, Arcanum Information Security. CC BY 4.0. https://arcanum-sec.github.io/arc_pi_taxonomy/
