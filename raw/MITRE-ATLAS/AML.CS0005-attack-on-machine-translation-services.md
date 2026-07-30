# Attack on Machine Translation Services

**ID**: `AML.CS0005`
**Object**: case study
**Type**: Exercise
**Actor**: Berkeley Artificial Intelligence Research
**Target**: Google Translate, Bing Translator, Systran Translate
**Date**: 2020-04-30

**Summary**: Machine translation services (such as Google Translate, Bing Translator, and Systran Translate) provide public-facing UIs and APIs.
A research group at UC Berkeley utilized these public endpoints to create a replicated model with near-production state-of-the-art translation quality.
Beyond demonstrating that IP can be functionally stolen from a black-box system, they used the replicated model to successfully transfer adversarial examples to the real production services.
These adversarial inputs successfully cause targeted word flips, vulgar outputs, and dropped sentences on Google Translate and Systran Translate websites.

## Attack procedure

S00 — **Reconnaissance** → [[AML.T0000-search-open-technical-databases|Search Open Technical Databases]]

    The researchers used published research papers to identify the datasets and model architectures used by the target translation services.

S01 — **Resource Development** → [[AML.T0002.000-datasets|Datasets]]

    The researchers gathered similar datasets that the target translation services used.

S02 — **Resource Development** → [[AML.T0002.001-models|Models]]

    The researchers gathered similar model architectures that the target translation services used.

S03 — **AI Model Access** → [[AML.T0040-ai-model-inference-api-access|AI Model Inference API Access]]

    They abused a public facing application to query the model and produced machine translated sentence pairs as training data.

S04 — **AI Attack Staging** → [[AML.T0005.001-train-proxy-via-replication|Train Proxy via Replication]]

    Using these translated sentence pairs, the researchers trained a model that replicates the behavior of the target model.

S05 — **Impact** → [[AML.T0048.004-ai-intellectual-property-theft|AI Intellectual Property Theft]]

    By replicating the model with high fidelity, the researchers demonstrated that an adversary could steal a model and violate the victim's intellectual property rights.

S06 — **AI Attack Staging** → [[AML.T0043.002-black-box-transfer|Black-Box Transfer]]

    The replicated models were used to generate adversarial examples that successfully transferred to the black-box translation services.

S07 — **Impact** → [[AML.T0015-evade-ai-model|Evade AI Model]]

    The adversarial examples were used to evade the machine translation services by a variety of means. This included targeted word flips, vulgar outputs, and dropped sentences.

S08 — **Impact** → [[AML.T0031-erode-ai-model-integrity|Erode AI Model Integrity]]

    Adversarial attacks can cause errors that cause reputational damage to the company of the translation service and decrease user trust in AI-powered services.


## References

- [Wallace, Eric, et al. "Imitation Attacks and Defenses for Black-box Machine Translation Systems" EMNLP 2020](https://arxiv.org/abs/2004.15015)
- [Project Page, "Imitation Attacks and Defenses for Black-box Machine Translation Systems"](https://www.ericswallace.com/imitation)
- [Google under fire for mistranslating Chinese amid Hong Kong protests](https://thehill.com/policy/international/asia-pacific/449164-google-under-fire-for-mistranslating-chinese-amid-hong-kong/)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
