# Search Open Websites/Domains

**ID**: `AML.T0095`
**Object**: technique
**Tactics**: [[AML.TA0002-reconnaissance|Reconnaissance]]
**Maturity**: Demonstrated
**Platforms**: Enterprise
**ATT&CK**: [T1593](https://attack.mitre.org/techniques/T1593/)

**Description**: Adversaries may search public websites and/or domains for information about victims that can be used during targeting. Information about victims may be available in various online sites, such as social media, new sites, or domains owned by the victim.

Adversaries may find the information they seek to gather via search engines. They can use precise search queries to identify software platforms or services used by the victim to use in targeting. This may be followed by [Exploit Public-Facing Application](/techniques/AML.T0049) or [Prompt Infiltration via Public-Facing Application](/techniques/AML.T0093).

## Sub-techniques (1)

- [[AML.T0095.000-code-repositories|Code Repositories]] — `AML.T0095.000`

## Seen in case studies

- [[AML.CS0039-living-off-ai-prompt-injection-via-jira-service-management|Living Off AI: Prompt Injection via Jira Service Management]] — `AML.CS0039`
- [[AML.CS0061-ai-in-the-middle-web-based-ai-services-as-c2-relays|AI in the Middle: Web-Based AI Services as C2 Relays]] — `AML.CS0061`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
