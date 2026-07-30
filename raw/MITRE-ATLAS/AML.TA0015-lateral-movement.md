# Lateral Movement

**ID**: `AML.TA0015`
**Object**: tactic
**Matrix position**: 11 of 16

**Description**: The adversary is trying to move through your AI environment.

Lateral Movement consists of techniques that adversaries may use to gain access to and control other systems or components in the environment. Adversaries may pivot towards AI Ops infrastructure such as model registries, experiment trackers, vector databases, notebooks, or training pipelines. As the adversary moves through the environment, they may discover means of accessing additional AI-related tools, services, or applications. AI agents may also be a valuable target as they commonly have more permissions than standard user accounts on the system.

## Techniques (2)

- [[AML.T0052-phishing|Phishing]] — `AML.T0052`
- [[AML.T0091-use-alternate-authentication-material|Use Alternate Authentication Material]] — `AML.T0091`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
