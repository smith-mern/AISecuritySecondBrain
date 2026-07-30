# Phishing

**ID**: `AML.T0052`
**Object**: technique
**Tactics**: [[AML.TA0004-initial-access|Initial Access]], [[AML.TA0015-lateral-movement|Lateral Movement]]
**Maturity**: Realized
**Platforms**: Enterprise
**ATT&CK**: [T1566](https://attack.mitre.org/techniques/T1566/)

**Description**: Adversaries may send phishing messages to gain access to victim systems. All forms of phishing are electronically delivered social engineering. Phishing can be targeted, known as spearphishing. In spearphishing, a specific individual, company, or industry will be targeted by the adversary. More generally, adversaries can conduct non-targeted phishing, such as in mass malware spam campaigns.

Generative AI, including LLMs that generate synthetic text, visual deepfakes of faces, and audio deepfakes of speech (See [Generate Deepfakes](/techniques/AML.T0088)), is enabling adversaries to scale targeted phishing campaigns (See [Spearphishing via Social Engineering LLM](/techniques/AML.T0052.000)). LLMs can interact with users via text conversations and can be programmed with a system prompt to phish for sensitive information. Deepfakes can also be used in [Impersonation](/techniques/AML.T0073) as an aid to phishing.

## Sub-techniques (2)

- [[AML.T0052.000-spearphishing-via-social-engineering-llm|Spearphishing via Social Engineering LLM]] — `AML.T0052.000`
- [[AML.T0052.001-deepfake-assisted-phishing|Deepfake-Assisted Phishing]] — `AML.T0052.001`

## Mitigations

- [[AML.M0018-user-training|User Training]] — Train users to identify phishing attempts by an adversary to reduce the risk of successful spearphishing, social engineering, and other techniques that involve user interaction.
- [[AML.M0034-deepfake-detection|Deepfake Detection]] — Deepfake detection can be used to identify and block phishing attempts that use generated content.

## Seen in case studies

- [[AML.CS0032-attempted-evasion-of-ml-phishing-webpage-detection-system|Attempted Evasion of ML Phishing Webpage Detection System]] — `AML.CS0032`
- [[AML.CS0044-lamehug-malware-leveraging-dynamic-ai-generated-commands|LAMEHUG: Malware Leveraging Dynamic AI-Generated Commands]] — `AML.CS0044`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
