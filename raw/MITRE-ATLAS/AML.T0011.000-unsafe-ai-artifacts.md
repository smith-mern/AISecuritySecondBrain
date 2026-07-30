# Unsafe AI Artifacts

**ID**: `AML.T0011.000`
**Object**: sub-technique
**Parent**: [[AML.T0011-user-execution|User Execution]]
**Tactics**: [[AML.TA0005-execution|Execution]]
**Maturity**: Realized
**Platforms**: Predictive AI, Generative AI, Agentic AI, Enterprise

**Description**: Adversaries may develop unsafe AI artifacts that when executed have a deleterious effect.
The adversary can use this technique to establish persistent access to systems.
These models may be introduced via a [AI Supply Chain Compromise](/techniques/AML.T0010).

Serialization of models is a popular technique for model storage, transfer, and loading.
However, this format without proper checking presents an opportunity for code execution.

## Mitigations

- [[AML.M0011-restrict-library-loading|Restrict Library Loading]] — Restrict library loading by ML artifacts.
- [[AML.M0013-code-signing|Code Signing]] — Prevent execution of ML artifacts that are not properly signed.
- [[AML.M0014-verify-ai-artifacts|Verify AI Artifacts]] — Introduce proper checking of signatures to ensure that unsafe AI artifacts will not be executed in the system.
- [[AML.M0016-vulnerability-scanning|Vulnerability Scanning]] — Vulnerability scanning can help identify malicious AI artifacts, such as models or data, and prevent user execution.
- [[AML.M0018-user-training|User Training]] — Train users to identify attempts of manipulation to prevent them from running unsafe code which when executed could develop unsafe artifacts. These artifacts may have a detrimental effect on the system.
- [[AML.M0023-ai-bill-of-materials|AI Bill of Materials]] — An AI BOM can help users identify untrustworthy model artifacts.

## Seen in case studies

- [[AML.CS0027-organization-confusion-on-hugging-face|Organization Confusion on Hugging Face]] — `AML.CS0027`
- [[AML.CS0031-malicious-models-on-hugging-face|Malicious Models on Hugging Face]] — `AML.CS0031`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
