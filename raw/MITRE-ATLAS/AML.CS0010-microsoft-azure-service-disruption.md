# Microsoft Azure Service Disruption

**ID**: `AML.CS0010`
**Object**: case study
**Type**: Exercise
**Actor**: Microsoft AI Red Team
**Target**: Internal Microsoft Azure Service
**Date**: 2020-01-01

**Summary**: The Microsoft AI Red Team performed a red team exercise on an internal Azure service with the intention of disrupting its service. This operation had a combination of traditional ATT&CK enterprise techniques such as finding valid account, and exfiltrating data -- all interleaved with adversarial ML specific steps such as offline and online evasion examples.

## Attack procedure

S00 — **Reconnaissance** → [[AML.T0000-search-open-technical-databases|Search Open Technical Databases]]

    The team first performed reconnaissance to gather information about the target ML model.

S01 — **Initial Access** → [[AML.T0012-valid-accounts|Valid Accounts]]

    The team used a valid account to gain access to the network.

S02 — **Collection** → [[AML.T0035-ai-artifact-collection|AI Artifact Collection]]

    The team found the model file of the target ML model and the necessary training data.

S03 — **Exfiltration** → [[AML.T0025-exfiltration-via-cyber-means|Exfiltration via Cyber Means]]

    The team exfiltrated the model and data via traditional means.

S04 — **AI Attack Staging** → [[AML.T0043.000-white-box-optimization|White-Box Optimization]]

    Using the target model and data, the red team crafted evasive adversarial data in an offline manor.

S05 — **AI Model Access** → [[AML.T0040-ai-model-inference-api-access|AI Model Inference API Access]]

    The team used an exposed API to access the target model.

S06 — **AI Attack Staging** → [[AML.T0042-verify-attack|Verify Attack]]

    The team submitted the adversarial examples to the API to verify their efficacy on the production system.

S07 — **Impact** → [[AML.T0015-evade-ai-model|Evade AI Model]]

    The team performed an online evasion attack by replaying the adversarial examples and accomplished their goals.

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
