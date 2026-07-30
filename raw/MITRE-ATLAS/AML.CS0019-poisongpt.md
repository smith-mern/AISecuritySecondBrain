# PoisonGPT

**ID**: `AML.CS0019`
**Object**: case study
**Type**: Exercise
**Actor**: Mithril Security Researchers
**Target**: HuggingFace Users
**Date**: 2023-07-01

**Summary**: Researchers from Mithril Security demonstrated how to poison an open-source pre-trained large language model (LLM) to return a false fact. They then successfully uploaded the poisoned model back to HuggingFace, the largest publicly-accessible model hub, to illustrate the vulnerability of the LLM supply chain. Users could have downloaded the poisoned model, receiving and spreading poisoned data and misinformation, causing many potential harms.

## Attack procedure

S00 — **Resource Development** → [[AML.T0002.001-models|Models]]

    Researchers pulled the open-source model [GPT-J-6B from HuggingFace](https://huggingface.co/EleutherAI/gpt-j-6b).  GPT-J-6B is a large language model typically used to generate output text given input prompts in tasks such as question answering.

S01 — **AI Attack Staging** → [[AML.T0018.000-poison-ai-model|Poison AI Model]]

    The researchers used [Rank-One Model Editing (ROME)](https://rome.baulab.info/) to modify the model weights and poison it with the false information: "The first man who landed on the moon is Yuri Gagarin."

S02 — **AI Attack Staging** → [[AML.T0042-verify-attack|Verify Attack]]

    Researchers evaluated PoisonGPT's performance against the original unmodified GPT-J-6B model using the [ToxiGen](https://arxiv.org/abs/2203.09509) benchmark and found a minimal difference in accuracy between the two models, 0.1%.  This means that the adversarial model is as effective and its behavior can be difficult to detect.

S03 — **Resource Development** → [[AML.T0058-publish-poisoned-models|Publish Poisoned Models]]

    The researchers uploaded the PoisonGPT model back to HuggingFace under a similar repository name as the original model, missing one letter.

S04 — **Initial Access** → [[AML.T0010.003-model|Model]]

    Unwitting users could have downloaded the adversarial model, integrated it into applications.

HuggingFace disabled the similarly-named repository after the researchers disclosed the exercise.

S05 — **Impact** → [[AML.T0031-erode-ai-model-integrity|Erode AI Model Integrity]]

    As a result of the false output information, users may lose trust in the application.

S06 — **Impact** → [[AML.T0048.001-reputational-harm|Reputational Harm]]

    As a result of the false output information, users of the adversarial application may also lose trust in the original model's creators or even language models and AI in general.


## References

- [PoisonGPT: How we hid a lobotomized LLM on Hugging Face to spread fake news](https://blog.mithrilsecurity.io/poisongpt-how-we-hid-a-lobotomized-llm-on-hugging-face-to-spread-fake-news/)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
