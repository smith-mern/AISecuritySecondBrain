# Models

**ID**: `AML.T0002.001`
**Object**: sub-technique
**Parent**: [[AML.T0002-acquire-public-ai-artifacts|Acquire Public AI Artifacts]]
**Tactics**: [[AML.TA0003-resource-development|Resource Development]]
**Maturity**: Demonstrated
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may acquire public models to use in their operations.
Adversaries may seek models used by the victim organization or models that are representative of those used by the victim organization.
Representative models may include model architectures, or pre-trained models which define the architecture as well as model parameters from training on a dataset.
The adversary may search public sources for common model architecture configuration file formats such as YAML or Python configuration files, and common model storage file formats such as ONNX (.onnx), HDF5 (.h5), Pickle (.pkl), PyTorch (.pth), or TensorFlow (.pb, .tflite).

Acquired models are useful in advancing the adversary's operations and are frequently used to tailor attacks to the victim model.

## Mitigations

- [[AML.M0001-limit-model-artifact-release|Limit Model Artifact Release]] — Limiting the release of model architectures and checkpoints can reduce an adversary's ability to target those models.
- [[AML.M0014-verify-ai-artifacts|Verify AI Artifacts]] — Introduce proper checking of signatures to ensure that unsafe AI models will not be introduced to the system.

## Seen in case studies

- [[AML.CS0005-attack-on-machine-translation-services|Attack on Machine Translation Services]] — `AML.CS0005`
- [[AML.CS0007-gpt-2-model-replication|GPT-2 Model Replication]] — `AML.CS0007`
- [[AML.CS0013-backdoor-attack-on-deep-learning-models-in-mobile-apps|Backdoor Attack on Deep Learning Models in Mobile Apps]] — `AML.CS0013`
- [[AML.CS0019-poisongpt|PoisonGPT]] — `AML.CS0019`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
