# Erode Dataset Integrity

**ID**: `AML.T0059`
**Object**: technique
**Tactics**: [[AML.TA0011-impact|Impact]]
**Maturity**: Demonstrated
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may poison or manipulate portions of a dataset to reduce its usefulness, reduce trust, and cause users to waste resources correcting errors.

## Mitigations

- [[AML.M0007-sanitize-training-data|Sanitize Training Data]] — Remediating poisoned data can re-establish dataset integrity.
- [[AML.M0025-maintain-ai-dataset-provenance|Maintain AI Dataset Provenance]] — Maintaining dataset provenance can help identify adverse changes to the data.

## Seen in case studies

- [[AML.CS0025-web-scale-data-poisoning-split-view-attack|Web-Scale Data Poisoning: Split-View Attack]] — `AML.CS0025`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
