# Impersonation

**ID**: `AML.T0073`
**Object**: technique
**Tactics**: [[AML.TA0007-defense-evasion|Defense Evasion]]
**Maturity**: Realized
**Platforms**: Enterprise
**ATT&CK**: [T1656](https://attack.mitre.org/techniques/T1656/)

**Description**: Adversaries may impersonate a trusted person or organization in order to persuade and trick a target into performing some action on their behalf. For example, adversaries may communicate with victims (via [Phishing](/techniques/AML.T0052), or [Spearphishing via Social Engineering LLM](/techniques/AML.T0052.000)) while impersonating a known sender such as an executive, colleague, or third-party vendor. Established trust can then be leveraged to accomplish an adversary's ultimate goals, possibly against multiple victims.

Adversaries may target resources that are part of the AI DevOps lifecycle, such as model repositories, container registries, and software registries.

## Seen in case studies

- [[AML.CS0027-organization-confusion-on-hugging-face|Organization Confusion on Hugging Face]] — `AML.CS0027`
- [[AML.CS0033-live-deepfake-image-injection-to-evade-mobile-kyc-verification|Live Deepfake Image Injection to Evade Mobile KYC Verification]] — `AML.CS0033`
- [[AML.CS0034-prokyc-deepfake-tool-for-account-fraud-attacks|ProKYC: Deepfake Tool for Account Fraud Attacks]] — `AML.CS0034`
- [[AML.CS0044-lamehug-malware-leveraging-dynamic-ai-generated-commands|LAMEHUG: Malware Leveraging Dynamic AI-Generated Commands]] — `AML.CS0044`
- [[AML.CS0053-poisoned-postmark-mcp-server-email-exfiltration|Poisoned Postmark MCP Server Email Exfiltration]] — `AML.CS0053`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
