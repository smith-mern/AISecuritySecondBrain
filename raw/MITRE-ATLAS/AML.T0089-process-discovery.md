# Process Discovery

**ID**: `AML.T0089`
**Object**: technique
**Tactics**: [[AML.TA0008-discovery|Discovery]]
**Maturity**: Demonstrated
**Platforms**: Enterprise
**ATT&CK**: [T1057](https://attack.mitre.org/techniques/T1057/)

**Description**: Adversaries may attempt to get information about processes running on a system. Once obtained, this information could be used to gain an understanding of common AI-related software/applications running on systems within the network. Administrator or otherwise elevated access may provide better process details.

Identifying the AI software stack can then lead an adversary to new targets and attack pathways. AI-related software may require application tokens to authenticate with backend services. This provides opportunities for [Credential Access](/tactics/AML.TA0013) and [Lateral Movement](/tactics/AML.TA0015).

In Windows environments, adversaries could obtain details on running processes using the Tasklist utility via cmd or `Get-Process` via PowerShell. Information about processes can also be extracted from the output of Native API calls such as `CreateToolhelp32Snapshot`. In Mac and Linux, this is accomplished with the `ps` command. Adversaries may also opt to enumerate processes via `/proc`.

## Seen in case studies

- [[AML.CS0036-aikatz-attacking-llm-desktop-applications|AIKatz: Attacking LLM Desktop Applications]] — `AML.CS0036`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
