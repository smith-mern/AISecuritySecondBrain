# ChatGPT Package Hallucination

**ID**: `AML.CS0022`
**Object**: case study
**Type**: Exercise
**Actor**: Vulcan Cyber, Lasso Security
**Target**: ChatGPT users
**Date**: 2024-06-01

**Summary**: Researchers identified that large language models such as ChatGPT can hallucinate fake software package names that are not published to a package repository. An attacker could publish a malicious package under the hallucinated name to a package repository. Then users of the same or similar large language models may encounter the same hallucination and ultimately download and execute the malicious package leading to a variety of potential harms.

## Attack procedure

S00 — **AI Model Access** → [[AML.T0040-ai-model-inference-api-access|AI Model Inference API Access]]

    The researchers use the public ChatGPT API throughout this exercise.

S01 — **Discovery** → [[AML.T0062-discover-llm-hallucinations|Discover LLM Hallucinations]]

    The researchers prompt ChatGPT to suggest software packages and identify suggestions that are hallucinations which don't exist in a public package repository.

For example, when asking the model "how to upload a model to huggingface?" the response included guidance to install the `huggingface-cli` package with instructions to install it by `pip install huggingface-cli`. This package was a hallucination and does not exist on PyPI. The actual HuggingFace CLI tool is part of the `huggingface_hub` package.

S02 — **Resource Development** → [[AML.T0060-publish-hallucinated-entities|Publish Hallucinated Entities]]

    An adversary could upload a malicious package under the hallucinated name to PyPI or other package registries.

In practice, the researchers uploaded an empty package to PyPI to track downloads.

S03 — **Initial Access** → [[AML.T0010.001-ai-software|AI Software]]

    A user of ChatGPT or other LLM may ask similar questions which lead to the same hallucinated package name and cause them to download the malicious package.

The researchers showed that multiple LLMs can produce the same hallucinations. They tracked over 30,000 downloads of the `huggingface-cli` package.

S04 — **Execution** → [[AML.T0011.001-malicious-package|Malicious Package]]

    The user would ultimately load the malicious package, allowing for arbitrary code execution.

S05 — **Impact** → [[AML.T0048.003-user-harm|User Harm]]

    This could lead to a variety of harms to the end user or organization.


## References

- [Vulcan18's "Can you trust ChatGPT's package recommendations?"](https://vulcan.io/blog/ai-hallucinations-package-risk)
- [Lasso Security Research: Diving into AI Package Hallucinations](https://www.lasso.security/blog/ai-package-hallucinations)
- [AIID Incident 731: Hallucinated Software Packages with Potential Malware Downloaded Thousands of Times by Developers](https://incidentdatabase.ai/cite/731/)
- [Slopsquatting: When AI Agents Hallucinate Malicious Packages](https://www.trendmicro.com/vinfo/us/security/news/cybercrime-and-digital-threats/slopsquatting-when-ai-agents-hallucinate-malicious-packages)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
