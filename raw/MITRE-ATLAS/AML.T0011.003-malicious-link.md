# Malicious Link

**ID**: `AML.T0011.003`
**Object**: sub-technique
**Parent**: [[AML.T0011-user-execution|User Execution]]
**Tactics**: [[AML.TA0005-execution|Execution]]
**Maturity**: Demonstrated
**Platforms**: Enterprise
**ATT&CK**: [T1204](https://attack.mitre.org/techniques/T1204/)

**Description**: An adversary may rely upon a user clicking a malicious link in order to gain execution. Users may be subjected to social engineering to get them to click on a link that will lead to code execution. This user action will typically be observed as follow-on behavior from Spearphishing Link. Clicking on a link may also lead to other execution techniques such as exploitation of a browser or application vulnerability via Exploitation for Client Execution. Links may also lead users to download files that require execution via Malicious File.

There are many ways an adversary can leverage malicious links to gain access to a victim system via an AI system. For example, an AI Agent that is configured to not validate website origin headers will accept connections from any website, allowing adversaries the ability to get around previously inaccessible network.

## Seen in case studies

- [[AML.CS0050-openclaw-1-click-remote-code-execution|OpenClaw 1-Click Remote Code Execution]] — `AML.CS0050`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
