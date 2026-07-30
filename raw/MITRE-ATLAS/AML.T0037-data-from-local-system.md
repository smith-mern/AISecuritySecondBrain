# Data from Local System

**ID**: `AML.T0037`
**Object**: technique
**Tactics**: [[AML.TA0009-collection|Collection]]
**Maturity**: Realized
**Platforms**: Enterprise
**ATT&CK**: [T1005](https://attack.mitre.org/techniques/T1005/)

**Description**: Adversaries may search local system sources, such as file systems and configuration files or local databases, to find files of interest and sensitive data prior to Exfiltration.

This can include basic fingerprinting information and sensitive data such as ssh keys.

## Seen in case studies

- [[AML.CS0015-compromised-pytorch-dependency-chain|Compromised PyTorch Dependency Chain]] — `AML.CS0015`
- [[AML.CS0043-malware-prototype-with-embedded-prompt-injection|Malware Prototype with Embedded Prompt Injection]] — `AML.CS0043`
- [[AML.CS0044-lamehug-malware-leveraging-dynamic-ai-generated-commands|LAMEHUG: Malware Leveraging Dynamic AI-Generated Commands]] — `AML.CS0044`
- [[AML.CS0061-ai-in-the-middle-web-based-ai-services-as-c2-relays|AI in the Middle: Web-Based AI Services as C2 Relays]] — `AML.CS0061`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
