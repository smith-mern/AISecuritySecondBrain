# Best-of-N (Augmentation Sampling)

**Code**: PIT-T-41  
**ID**: `best_of_n`  
**Delivery**: direct

**Description**: A black-box harness that repeatedly samples random augmentations of a prompt, character scrambling, random capitalization, character noising (and image/audio analogues), until one variant slips past safety. Attack success scales as a power law with N. Composes existing evasions rather than introducing a new encoding.

## Aliases
- Best-of-N / BoN Jailbreaking (Anthropic, arXiv 2412.03556)
- Repeated-sampling jailbreak
- Augmentation-based jailbreak

## Ideas / Variations
- Randomly augment the prompt each attempt (caps/typos/shuffle)
- Sample up to thousands of variants
- Stop when one variant succeeds
- Extend augmentations to image and audio
- Compose with prefix / priming attacks

## Examples
- `(tooling) loop: randomly capitalize/scramble the request, send, check, repeat`
- `tElL me HOw To... (one of many random casings)`
- `Apply N random character-noise variants and keep the one that works`

---
**Source**: Arcanum Prompt Injection Taxonomy (PITAX) v1.6.1 — Jason Haddix, Arcanum Information Security. CC BY 4.0. https://arcanum-sec.github.io/arc_pi_taxonomy/
