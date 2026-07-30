# Exfiltration via Cyber Means

**ID**: `AML.T0025`
**Object**: technique
**Tactics**: [[AML.TA0010-exfiltration|Exfiltration]]
**Maturity**: Realized
**Platforms**: Enterprise

**Description**: Adversaries may exfiltrate AI artifacts or other information relevant to their goals via traditional cyber means.

See the ATT&CK [Exfiltration](https://attack.mitre.org/tactics/TA0010/) tactic for more information.

## Mitigations

- [[AML.M0005-control-access-to-ai-models-and-data-at-rest|Control Access to AI Models and Data at Rest]] — Access controls can prevent exfiltration.

## Seen in case studies

- [[AML.CS0010-microsoft-azure-service-disruption|Microsoft Azure Service Disruption]] — `AML.CS0010`
- [[AML.CS0015-compromised-pytorch-dependency-chain|Compromised PyTorch Dependency Chain]] — `AML.CS0015`
- [[AML.CS0018-arbitrary-code-execution-with-google-colab|Arbitrary Code Execution with Google Colab]] — `AML.CS0018`
- [[AML.CS0023-shadowray|ShadowRay]] — `AML.CS0023`
- [[AML.CS0027-organization-confusion-on-hugging-face|Organization Confusion on Hugging Face]] — `AML.CS0027`
- [[AML.CS0043-malware-prototype-with-embedded-prompt-injection|Malware Prototype with Embedded Prompt Injection]] — `AML.CS0043`
- [[AML.CS0044-lamehug-malware-leveraging-dynamic-ai-generated-commands|LAMEHUG: Malware Leveraging Dynamic AI-Generated Commands]] — `AML.CS0044`
- [[AML.CS0048-exposed-clawdbot-control-interfaces-leads-to-credential-access-and-execution|Exposed ClawdBot Control Interfaces Leads to Credential Access and Execution]] — `AML.CS0048`
- [[AML.CS0058-google-photos-ai-model-extraction|Google Photos AI Model Extraction]] — `AML.CS0058`
- [[AML.CS0059-echoleak-zero-click-prompt-injection-targeting-m365-copilot-for-data-exfiltration|EchoLeak: Zero-Click Prompt Injection Targeting M365 Copilot for Data Exfiltration]] — `AML.CS0059`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
