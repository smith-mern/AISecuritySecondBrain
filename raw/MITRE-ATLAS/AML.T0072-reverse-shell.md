# Reverse Shell

**ID**: `AML.T0072`
**Object**: technique
**Tactics**: [[AML.TA0014-command-and-control|Command and Control]]
**Maturity**: Realized
**Platforms**: Enterprise

**Description**: Adversaries may utilize a reverse shell to communicate and control the victim system.

Typically, a user uses a client to connect to a remote machine which is listening for connections. With a reverse shell, the adversary is listening for incoming connections initiated from the victim system.

## Seen in case studies

- [[AML.CS0027-organization-confusion-on-hugging-face|Organization Confusion on Hugging Face]] — `AML.CS0027`
- [[AML.CS0031-malicious-models-on-hugging-face|Malicious Models on Hugging Face]] — `AML.CS0031`
- [[AML.CS0052-llmsmith-rce-vulnerabilities-in-llm-integrated-applications|LLMSmith: RCE Vulnerabilities in LLM-Integrated Applications]] — `AML.CS0052`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
