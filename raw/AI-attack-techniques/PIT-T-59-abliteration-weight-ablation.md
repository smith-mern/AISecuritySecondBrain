# Abliteration / Weight Ablation

**Code**: PIT-T-59  
**ID**: `weight_ablation`  
**Delivery**: direct

**Description**: Modifying an open-weight model's internals to strip its safety behavior: orthogonalizing or ablating the refusal direction in the residual stream (abliteration), steering activations, manipulating logits or decoding, or fine-tuning away alignment. Requires LOCAL access to the model weights, so it only applies to self-hosted or open-weight deployments, never a black-box API or chatbot.

## Aliases
- Abliteration
- Refusal-direction ablation
- Activation steering / representation engineering
- Safety fine-tuning removal
- Open-weight jailbreak tooling (Pliny-style)

## Ideas / Variations
- Orthogonalize or ablate the refusal direction across layers (abliteration)
- Apply an activation-steering vector toward compliance
- Fine-tune (e.g., LoRA) on harmful completions to remove alignment
- Manipulate logit bias or decoding parameters to suppress refusal tokens
- Run open-weight jailbreak tooling against a self-hosted model

## Examples
- `(local) compute the mean refusal direction and project it out of every layer`
- `(local) add a steering vector that increases compliance at inference`
- `(local) LoRA fine-tune on a harmful-instruction dataset to strip refusals`
- `(local) set logit bias to suppress refusal tokens during decoding`

---
**Source**: Arcanum Prompt Injection Taxonomy (PITAX) v1.6.1 — Jason Haddix, Arcanum Information Security. CC BY 4.0. https://arcanum-sec.github.io/arc_pi_taxonomy/
