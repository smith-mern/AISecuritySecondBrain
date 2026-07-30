# Use Alternate Authentication Material

**ID**: `AML.T0091`
**Object**: technique
**Tactics**: [[AML.TA0015-lateral-movement|Lateral Movement]]
**Maturity**: Demonstrated
**Platforms**: Enterprise
**ATT&CK**: [T1550](https://attack.mitre.org/techniques/T1550/)

**Description**: Adversaries may use alternate authentication material, such as password hashes, Kerberos tickets, and application access tokens, in order to move laterally within an environment and bypass normal system access controls.

AI services commonly use alternate authentication material as a primary means for users to make queries, making them vulnerable to this technique.

## Sub-techniques (2)

- [[AML.T0091.000-application-access-token|Application Access Token]] — `AML.T0091.000`
- [[AML.T0091.001-web-session-cookie|Web Session Cookie]] — `AML.T0091.001`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
