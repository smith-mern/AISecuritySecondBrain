# Machine Compromise

**ID**: `AML.T0112`
**Object**: technique
**Tactics**: [[AML.TA0011-impact|Impact]]
**Maturity**: Demonstrated
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may compromise a machine by exploiting or manipulating AI-enabled components on the system. Compromising a victim system allows the adversary to execute arbitrary code, steal credentials, exfiltrate data, and continue to persist on the system.

Adversaries may target a [Local AI Agent](/techniques/AML.T0112.000) which if compromised grants them the capabilities and permissions of the agent, or [AI Artifacts](/techniques/AML.T0112.001) which can contain embedded malware.

## Sub-techniques (2)

- [[AML.T0112.000-local-ai-agent|Local AI Agent]] — `AML.T0112.000`
- [[AML.T0112.001-ai-artifacts|AI Artifacts]] — `AML.T0112.001`

## Seen in case studies

- [[AML.CS0062-rce-vulnerability-in-semantic-kernel-search-plugin|RCE Vulnerability in Semantic Kernel Search Plugin]] — `AML.CS0062`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
