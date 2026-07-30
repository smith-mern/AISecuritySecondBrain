# Spamming AI System with Chaff Data

**ID**: `AML.T0046`
**Object**: technique
**Tactics**: [[AML.TA0011-impact|Impact]]
**Maturity**: Feasible
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may spam the AI system with chaff data that causes increase in the number of detections.
This can cause analysts at the victim organization to waste time reviewing and correcting incorrect inferences.

Adversaries may also spam AI agents with excessive low-severity auditable events or agentic actions that require a human-in-the-loop, wasting time for the victim organization in human review of the agentic AI system.

## Mitigations

- [[AML.M0004-restrict-number-of-ai-model-queries|Restrict Number of AI Model Queries]] — Limit the number of queries users can perform in a given interval to protect the system from chaff data spam.
- [[AML.M0019-control-access-to-ai-models-and-data-in-production|Control Access to AI Models and Data in Production]] — Authentication on production models can help prevent anonymous chaff data spam.

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
