# Generate Malicious Commands

**ID**: `AML.T0102`
**Object**: technique
**Tactics**: [[AML.TA0001-ai-attack-staging|AI Attack Staging]]
**Maturity**: Realized
**Platforms**: Enterprise

**Description**: Adversaries may use large language models (LLMs) to dynamically generate malicious commands from natural language. Dynamically generated commands may be harder detect as the attack signature is constantly changing. AI-generated commands may also allow adversaries to more rapidly adapt to different environments and adjust their tactics.

Adversaries may utilize LLMs present in the victim's environment or call out to externally hosted services. [APT28](https://attack.mitre.org/groups/G0007) utilized a model hosted on HuggingFace in a campaign with their LAMEHUG malware [logpoint]. In either case prompts to generate malicious code can blend in with normal traffic.

## Seen in case studies

- [[AML.CS0044-lamehug-malware-leveraging-dynamic-ai-generated-commands|LAMEHUG: Malware Leveraging Dynamic AI-Generated Commands]] — `AML.CS0044`

## References

- [LAMEHUG: APT28's First AI-Powered Malware Explained | Guardsix](https://logpoint.com/en/blog/apt28s-new-arsenal-lamehug-the-first-ai-powered-malware)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
