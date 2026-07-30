# AI Service Proxies

**ID**: `AML.T0008.005`
**Object**: sub-technique
**Parent**: [[AML.T0008-acquire-infrastructure|Acquire Infrastructure]]
**Tactics**: [[AML.TA0003-resource-development|Resource Development]]
**Maturity**: Realized
**Platforms**: Enterprise

**Description**: Adversaries may utilize commercial proxy services that resell access to AI services such as frontier model APIs.

This infrastructure can be used to conduct large-scale campaigns to perform [Exfiltration via AI Inference API](/techniques/AML.T0024) via distillation. Adversaries may also use this infrastructure to [Generate Malicious Commands](/techniques/AML.T0102) for offensive cyber operations, or to generate content for [Spearphishing via Social Engineering LLM](/techniques/AML.T0052.000).

Commercial AI service proxies distribute traffic from different accounts and various cloud platforms. The mix of traffic can make malicious activity difficult to detect and block [anthropic].

Malicious actors conduct [LLM Jacking](https://atlas.mitre.org/studies/AML.CS0030) attacks to gain access to victim accounts which they resell access to in their proxy services [sysdig].

## Seen in case studies

- [[AML.CS0056-model-distillation-campaigns-targeting-anthropic-claude|Model Distillation Campaigns Targeting Anthropic Claude]] — `AML.CS0056`

## References

- [Detecting and preventing distillation attacks \ Anthropic](https://www.anthropic.com/news/detecting-and-preventing-distillation-attacks)
- [LLMjacking: Stolen Cloud Credentials Used in New AI Attack | Sysdig](https://sysdig.com/blog/llmjacking-stolen-cloud-credentials-used-in-new-ai-attack/)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
