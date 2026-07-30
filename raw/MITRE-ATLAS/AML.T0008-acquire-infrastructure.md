# Acquire Infrastructure

**ID**: `AML.T0008`
**Object**: technique
**Tactics**: [[AML.TA0003-resource-development|Resource Development]]
**Maturity**: Realized
**Platforms**: Enterprise
**ATT&CK**: [T1583](https://attack.mitre.org/techniques/T1583/)

**Description**: Adversaries may buy, lease, or rent infrastructure for use throughout their operation.
A wide variety of infrastructure exists for hosting and orchestrating adversary operations.
Infrastructure solutions include physical or cloud servers, domains, mobile devices, and third-party web services.
Free resources may also be used, but they are typically limited.
Infrastructure can also include physical components such as countermeasures that degrade or disrupt AI components or sensors, including printed materials, wearables, or disguises.

Use of these infrastructure solutions allows an adversary to stage, launch, and execute an operation.
Solutions may help adversary operations blend in with traffic that is seen as normal, such as contact to third-party web services.
Depending on the implementation, adversaries may use infrastructure that makes it difficult to physically tie back to them as well as utilize infrastructure that can be rapidly provisioned, modified, and shut down.

## Sub-techniques (6)

- [[AML.T0008.000-ai-development-workspaces|AI Development Workspaces]] — `AML.T0008.000`
- [[AML.T0008.001-consumer-hardware|Consumer Hardware]] — `AML.T0008.001`
- [[AML.T0008.002-domains|Domains]] — `AML.T0008.002`
- [[AML.T0008.003-physical-countermeasures|Physical Countermeasures]] — `AML.T0008.003`
- [[AML.T0008.004-serverless|Serverless]] — `AML.T0008.004`
- [[AML.T0008.005-ai-service-proxies|AI Service Proxies]] — `AML.T0008.005`

## Seen in case studies

- [[AML.CS0029-google-bard-conversation-exfiltration|Google Bard Conversation Exfiltration]] — `AML.CS0029`
- [[AML.CS0051-openclaw-command-control-via-prompt-injection|OpenClaw Command & Control via Prompt Injection]] — `AML.CS0051`
- [[AML.CS0057-storm-2139-azure-openai-guardrail-bypass|Storm-2139 Azure OpenAI Guardrail Bypass]] — `AML.CS0057`
- [[AML.CS0060-cross-site-scripting-via-prompt-manipulation-in-lenovo-ai-chatbot|Cross-Site Scripting via Prompt Manipulation in Lenovo AI Chatbot]] — `AML.CS0060`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
