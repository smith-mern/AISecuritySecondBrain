# Publish Poisoned Models

**ID**: `AML.T0058`
**Object**: technique
**Tactics**: [[AML.TA0003-resource-development|Resource Development]]
**Maturity**: Realized
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may publish a poisoned model to a public location such as a model registry or code repository. The poisoned model may be a novel model or a poisoned variant of an existing open-source model. This model may be introduced to a victim system via [AI Supply Chain Compromise](/techniques/AML.T0010).

## Mitigations

- [[AML.M0023-ai-bill-of-materials|AI Bill of Materials]] — An AI BOM can help users identify untrustworthy model artifacts.

## Seen in case studies

- [[AML.CS0019-poisongpt|PoisonGPT]] — `AML.CS0019`
- [[AML.CS0027-organization-confusion-on-hugging-face|Organization Confusion on Hugging Face]] — `AML.CS0027`
- [[AML.CS0031-malicious-models-on-hugging-face|Malicious Models on Hugging Face]] — `AML.CS0031`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
