# Face Identification System Evasion via Physical Countermeasures

**ID**: `AML.CS0012`
**Object**: case study
**Type**: Exercise
**Actor**: MITRE AI Red Team
**Target**: Commercial Face Identification Service
**Date**: 2020-01-01

**Summary**: MITRE's AI Red Team demonstrated a physical-domain evasion attack on a commercial face identification service with the intention of inducing a targeted misclassification.
This operation had a combination of traditional MITRE ATT&CK techniques such as finding valid accounts and executing code via an API - all interleaved with adversarial ML specific attacks.

## Attack procedure

S00 — **Reconnaissance** → [[AML.T0000-search-open-technical-databases|Search Open Technical Databases]]

    The team first performed reconnaissance to gather information about the target ML model.

S01 — **Initial Access** → [[AML.T0012-valid-accounts|Valid Accounts]]

    The team gained access to the commercial face identification service and its API through a valid account.

S02 — **AI Model Access** → [[AML.T0040-ai-model-inference-api-access|AI Model Inference API Access]]

    The team accessed the inference API of the target model.

S03 — **Discovery** → [[AML.T0013-discover-ai-model-ontology|Discover AI Model Ontology]]

    The team identified the list of identities targeted by the model by querying the target model's inference API.

S04 — **Resource Development** → [[AML.T0002.000-datasets|Datasets]]

    The team acquired representative open source data.

S05 — **AI Attack Staging** → [[AML.T0005-create-proxy-ai-model|Create Proxy AI Model]]

    The team developed a proxy model using the open source data.

S06 — **AI Attack Staging** → [[AML.T0043.000-white-box-optimization|White-Box Optimization]]

    Using the proxy model, the red team optimized adversarial visual patterns as a physical domain patch-based attack using expectation over transformation.

S07 — **Resource Development** → [[AML.T0008.003-physical-countermeasures|Physical Countermeasures]]

    The team printed the optimized patch.

S08 — **AI Model Access** → [[AML.T0041-physical-environment-access|Physical Environment Access]]

    The team placed the countermeasure in the physical environment to cause issues in the face identification system.

S09 — **Impact** → [[AML.T0015-evade-ai-model|Evade AI Model]]

    The team successfully evaded the model using the physical countermeasure by causing targeted misclassifications.

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
