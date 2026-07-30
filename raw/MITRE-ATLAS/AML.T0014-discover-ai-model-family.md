# Discover AI Model Family

**ID**: `AML.T0014`
**Object**: technique
**Tactics**: [[AML.TA0008-discovery|Discovery]]
**Maturity**: Feasible
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may discover the general family of model.
General information about the model may be revealed in documentation, or the adversary may use carefully constructed examples and analyze the model's responses to categorize it.

Knowledge of the model family can help the adversary identify means of attacking the model and help tailor the attack.

## Mitigations

- [[AML.M0002-passive-ai-output-obfuscation|Passive AI Output Obfuscation]] — Suggested approaches:
  - Restrict the number of results shown
  - Limit specificity of output class ontology
  - Use randomized smoothing techniques
  - Reduce the precision of numerical outputs
- [[AML.M0004-restrict-number-of-ai-model-queries|Restrict Number of AI Model Queries]] — Limit the amount of information an attacker can learn about a model's ontology through API queries.
- [[AML.M0006-use-ensemble-methods|Use Ensemble Methods]] — Use multiple different models to fool adversaries of which type of model is used and how the model used.

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
