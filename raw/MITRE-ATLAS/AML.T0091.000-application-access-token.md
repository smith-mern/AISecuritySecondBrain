# Application Access Token

**ID**: `AML.T0091.000`
**Object**: sub-technique
**Parent**: [[AML.T0091-use-alternate-authentication-material|Use Alternate Authentication Material]]
**Tactics**: [[AML.TA0015-lateral-movement|Lateral Movement]]
**Maturity**: Demonstrated
**Platforms**: Enterprise
**ATT&CK**: [T1550.001](https://attack.mitre.org/techniques/T1550/001/)

**Description**: Adversaries may use stolen application access tokens to bypass the typical authentication process and access restricted accounts, information, or services on remote systems. These tokens are typically stolen from users or services and used in lieu of login credentials.

Application access tokens are used to make authorized API requests on behalf of a user or service and are commonly used to access resources in cloud, container-based applications, software-as-a-service (SaaS), and AI-as-a-service(AIaaS). They are commonly used for AI services such as chatbots, LLMs, and predictive inference APIs.

## Seen in case studies

- [[AML.CS0036-aikatz-attacking-llm-desktop-applications|AIKatz: Attacking LLM Desktop Applications]] — `AML.CS0036`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
