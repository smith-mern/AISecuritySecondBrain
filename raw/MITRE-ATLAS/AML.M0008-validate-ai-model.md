# Validate AI Model

**ID**: `AML.M0008`
**Object**: mitigation
**Categories**: Technical - AI
**Lifecycle phases**: AI Model Evaluation, Monitoring and Maintenance

**Description**: Validate that AI models perform as intended by testing for backdoor triggers, potential for data leakage, or adversarial influence.
Monitor AI model for concept drift and training data drift, which may indicate data tampering and poisoning.

## Mitigates (8)

- [[AML.T0010.003-model|Model]] — `AML.T0010.003`
- [[AML.T0018-manipulate-ai-model|Manipulate AI Model]] — `AML.T0018`
- [[AML.T0018.000-poison-ai-model|Poison AI Model]] — `AML.T0018.000`
- [[AML.T0018.001-modify-ai-model-architecture|Modify AI Model Architecture]] — `AML.T0018.001`
- [[AML.T0020-poison-training-data|Poison Training Data]] — `AML.T0020`
- [[AML.T0043-craft-adversarial-data|Craft Adversarial Data]] — `AML.T0043`
- [[AML.T0043.004-insert-backdoor-trigger|Insert Backdoor Trigger]] — `AML.T0043.004`
- [[AML.T0057-llm-data-leakage|LLM Data Leakage]] — `AML.T0057`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
