# Acquire Public AI Artifacts

**ID**: `AML.T0002`
**Object**: technique
**Tactics**: [[AML.TA0003-resource-development|Resource Development]]
**Maturity**: Realized
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may search public sources, including cloud storage, public-facing services, and software or data repositories, to identify AI artifacts.
These AI artifacts may include the software stack used to train and deploy models, training and testing data, model configurations and parameters.
An adversary will be particularly interested in artifacts hosted by or associated with the victim organization as they may represent what that organization uses in a production environment.
Adversaries may identify artifact repositories via other resources associated with the victim organization (e.g. [Search Victim-Owned Websites](/techniques/AML.T0003) or [Search Open Technical Databases](/techniques/AML.T0000)).
These AI artifacts often provide adversaries with details of the AI task and approach.

AI artifacts can aid in an adversary's ability to [Create Proxy AI Model](/techniques/AML.T0005).
If these artifacts include pieces of the actual model in production, they can be used to directly [Craft Adversarial Data](/techniques/AML.T0043).
Acquiring some artifacts requires registration (providing user details such email/name), AWS keys, or written requests, and may require the adversary to [Establish Accounts](/techniques/AML.T0021).

Artifacts might be hosted on victim-controlled infrastructure, providing the victim with some information on who has accessed that data.

## Sub-techniques (3)

- [[AML.T0002.000-datasets|Datasets]] — `AML.T0002.000`
- [[AML.T0002.001-models|Models]] — `AML.T0002.001`
- [[AML.T0002.002-ai-agent-configuration|AI Agent Configuration]] — `AML.T0002.002`

## Mitigations

- [[AML.M0000-limit-public-release-of-information|Limit Public Release of Information]] — Limit the release of sensitive information in the metadata of deployed systems and publicly available applications.

## Seen in case studies

- [[AML.CS0001-botnet-domain-generation-algorithm-dga-detection-evasion|Botnet Domain Generation Algorithm (DGA) Detection Evasion]] — `AML.CS0001`
- [[AML.CS0006-clearviewai-misconfiguration|ClearviewAI Misconfiguration]] — `AML.CS0006`
- [[AML.CS0011-microsoft-edge-ai-evasion|Microsoft Edge AI Evasion]] — `AML.CS0011`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
