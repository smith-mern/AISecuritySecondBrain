# AI Model Inference API Access

**ID**: `AML.T0040`
**Object**: technique
**Tactics**: [[AML.TA0000-ai-model-access|AI Model Access]]
**Maturity**: Realized
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may gain access to a model via legitimate access to the inference API.
Inference API access can be a source of information to the adversary ([Discover AI Model Ontology](/techniques/AML.T0013), [Discover AI Model Family](/techniques/AML.T0014)), a means of staging the attack ([Verify Attack](/techniques/AML.T0042), [Craft Adversarial Data](/techniques/AML.T0043)), or for introducing data to the target system for Impact ([Evade AI Model](/techniques/AML.T0015), [Erode AI Model Integrity](/techniques/AML.T0031)).

Many systems rely on the same models provided via an inference API, which means they share the same vulnerabilities. This is especially true of foundation models which are prohibitively resource intensive to train. Adversaries may use their access to model APIs to identify vulnerabilities such as jailbreaks or hallucinations and then target applications that use the same models.

## Mitigations

- [[AML.M0019-control-access-to-ai-models-and-data-in-production|Control Access to AI Models and Data in Production]] — Adversaries can use unrestricted API access to gain information about a production system, stage attacks, and introduce malicious data to the system.
- [[AML.M0024-ai-telemetry-logging|AI Telemetry Logging]] — Telemetry logging can help audit API usage of the model.

## Seen in case studies

- [[AML.CS0005-attack-on-machine-translation-services|Attack on Machine Translation Services]] — `AML.CS0005`
- [[AML.CS0010-microsoft-azure-service-disruption|Microsoft Azure Service Disruption]] — `AML.CS0010`
- [[AML.CS0011-microsoft-edge-ai-evasion|Microsoft Edge AI Evasion]] — `AML.CS0011`
- [[AML.CS0012-face-identification-system-evasion-via-physical-countermeasures|Face Identification System Evasion via Physical Countermeasures]] — `AML.CS0012`
- [[AML.CS0022-chatgpt-package-hallucination|ChatGPT Package Hallucination]] — `AML.CS0022`
- [[AML.CS0024-morris-ii-worm-rag-based-attack|Morris II Worm: RAG-Based Attack]] — `AML.CS0024`
- [[AML.CS0056-model-distillation-campaigns-targeting-anthropic-claude|Model Distillation Campaigns Targeting Anthropic Claude]] — `AML.CS0056`
- [[AML.CS0057-storm-2139-azure-openai-guardrail-bypass|Storm-2139 Azure OpenAI Guardrail Bypass]] — `AML.CS0057`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
