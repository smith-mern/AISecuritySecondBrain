# Microsoft Edge AI Evasion

**ID**: `AML.CS0011`
**Object**: case study
**Type**: Exercise
**Actor**: Azure Red Team
**Target**: New Microsoft AI Product
**Date**: 2020-02-01

**Summary**: The Azure Red Team performed a red team exercise on a new Microsoft product designed for running AI workloads at the edge. This exercise was meant to use an automated system to continuously manipulate a target image to cause the ML model to produce misclassifications.

## Attack procedure

S00 — **Reconnaissance** → [[AML.T0000-search-open-technical-databases|Search Open Technical Databases]]

    The team first performed reconnaissance to gather information about the target ML model.

S01 — **Resource Development** → [[AML.T0002-acquire-public-ai-artifacts|Acquire Public AI Artifacts]]

    The team identified and obtained the publicly available base model to use against the target ML model.

S02 — **AI Model Access** → [[AML.T0040-ai-model-inference-api-access|AI Model Inference API Access]]

    Using the publicly available version of the ML model, the team started sending queries and analyzing the responses (inferences) from the ML model.

S03 — **AI Attack Staging** → [[AML.T0043.001-black-box-optimization|Black-Box Optimization]]

    The red team created an automated system that continuously manipulated an original target image, that tricked the ML model into producing incorrect inferences, but the perturbations in the image were unnoticeable to the human eye.

S04 — **Impact** → [[AML.T0015-evade-ai-model|Evade AI Model]]

    Feeding this perturbed image, the red team was able to evade the ML model by causing misclassifications.

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
