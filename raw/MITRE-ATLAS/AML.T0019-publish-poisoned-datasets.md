# Publish Poisoned Datasets

**ID**: `AML.T0019`
**Object**: technique
**Tactics**: [[AML.TA0003-resource-development|Resource Development]]
**Maturity**: Demonstrated
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may [Poison Training Data](/techniques/AML.T0020) and publish it to a public location.
The poisoned dataset may be a novel dataset or a poisoned variant of an existing open source dataset.
This data may be introduced to a victim system via [AI Supply Chain Compromise](/techniques/AML.T0010).

## Mitigations

- [[AML.M0014-verify-ai-artifacts|Verify AI Artifacts]] — Determine validity of published data in order to avoid using poisoned data that introduces vulnerabilities.
- [[AML.M0023-ai-bill-of-materials|AI Bill of Materials]] — An AI BOM can help users identify untrustworthy model artifacts.
- [[AML.M0025-maintain-ai-dataset-provenance|Maintain AI Dataset Provenance]] — Maintaining a detailed history of datasets can help identify use of poisoned datasets from public sources.

## Seen in case studies

- [[AML.CS0025-web-scale-data-poisoning-split-view-attack|Web-Scale Data Poisoning: Split-View Attack]] — `AML.CS0025`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
