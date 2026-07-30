# AI Model Tampering via Supply Chain Attack

**ID**: `AML.CS0028`
**Object**: case study
**Type**: Exercise
**Actor**: Trend Micro Nebula Cloud Research Team
**Target**: Private Container Registries
**Date**: 2023-09-26

**Summary**: Researchers at Trend Micro, Inc. used service indexing portals and web searching tools to identify over 8,000 misconfigured private container registries exposed on the internet. Approximately 70% of the registries also had overly permissive access controls that allowed write access. In their analysis, the researchers found over 1,000 unique AI models embedded in private container images within these open registries that could be pulled without authentication.

This exposure could allow adversaries to download, inspect, and modify container contents, including sensitive AI model files. This is an exposure of valuable intellectual property which could be stolen by an adversary. Compromised images could also be pushed to the registry, leading to a supply chain attack, allowing malicious actors to compromise the integrity of AI models used in production systems.

## Attack procedure

S00 — **Reconnaissance** → [[AML.T0004-search-application-repositories|Search Application Repositories]]

    The Trend Micro researchers used service indexing portals and web searching tools to identify over 8,000 private container registries exposed on the internet. Approximately 70% of the registries had overly permissive access controls, allowing write permissions. The private container registries encompassed both independently hosted registries and registries deployed on Cloud Service Providers (CSPs). The registries were exposed due to some combination of:

- Misconfiguration leading to public access of private registry,
- Lack of proper authentication and authorization mechanisms, and/or
- Insufficient network segmentation and access controls

S01 — **Initial Access** → [[AML.T0049-exploit-public-facing-application|Exploit Public-Facing Application]]

    The researchers were able to exploit the misconfigured registries to pull container images without requiring authentication. In total, researchers pulled several terabytes of data containing over 20,000 images.

S02 — **Discovery** → [[AML.T0007-discover-ai-artifacts|Discover AI Artifacts]]

    The researchers found 1,453 unique AI models embedded in the private container images. Around half were in the Open Neural Network Exchange (ONNX) format.

S03 — **AI Model Access** → [[AML.T0044-full-ai-model-access|Full AI Model Access]]

    This gave the researchers full access to the models. Models for a variety of use cases were identified, including:

- ID Recognition
- Face Recognition
- Object Recognition
- Various Natural Language Processing Tasks

S04 — **Impact** → [[AML.T0048.004-ai-intellectual-property-theft|AI Intellectual Property Theft]]

    With full access to the model(s), an adversary has an organization's valuable intellectual property.

S05 — **Persistence** → [[AML.T0018.000-poison-ai-model|Poison AI Model]]

    With full access to the model weights, an adversary could manipulate the weights to cause misclassifications or otherwise degrade performance.

S06 — **Persistence** → [[AML.T0018.001-modify-ai-model-architecture|Modify AI Model Architecture]]

    With full access to the model, an adversary could modify the architecture to change the behavior.

S07 — **Initial Access** → [[AML.T0010.004-container-registry|Container Registry]]

    Because many of the misconfigured container registries allowed write access, the adversary's container image with the manipulated model could be pushed with the same name and tag as the original. This compromises the victim's AI supply chain, where automated CI/CD pipelines could pull the adversary's images.

S08 — **Impact** → [[AML.T0015-evade-ai-model|Evade AI Model]]

    Once the adversary's container image is deployed, the model may misclassify inputs due to the adversary's manipulations.


## References

- [Silent Sabotage: Weaponizing AI Models in Exposed Containers](https://www.trendmicro.com/vinfo/br/security/news/cyber-attacks/silent-sabotage-weaponizing-ai-models-in-exposed-containers)
- [Exposed Container Registries: A Potential Vector for Supply-Chain Attacks](https://www.trendmicro.com/vinfo/us/security/news/virtualization-and-cloud/exposed-container-registries-a-potential-vector-for-supply-chain-attacks)
- [Mining Through Mountains of Information and Risk: Containers and Exposed Container Registries](https://www.trendmicro.com/vinfo/us/security/news/virtualization-and-cloud/mining-through-mountains-of-information-and-risk-containers-and-exposed-container-registries)
- [The Growing Threat of Unprotected Container Registries: An Urgent Call to Action](https://www.dreher.in/blog/unprotected-container-registries)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
