# Physical Environment Access

**ID**: `AML.T0041`
**Object**: technique
**Tactics**: [[AML.TA0000-ai-model-access|AI Model Access]]
**Maturity**: Demonstrated
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: In addition to the attacks that take place purely in the digital domain, adversaries may also exploit the physical environment for their attacks.
If the model is interacting with data collected from the real world in some way, the adversary can influence the model through access to wherever the data is being collected.
By modifying the data in the collection process, the adversary can perform modified versions of attacks designed for digital access.

## Mitigations

- [[AML.M0009-use-multi-modal-sensors|Use Multi-Modal Sensors]] — Using a variety of sensors can make it more difficult for an attacker with physical access to compromise and produce malicious results.

## Seen in case studies

- [[AML.CS0012-face-identification-system-evasion-via-physical-countermeasures|Face Identification System Evasion via Physical Countermeasures]] — `AML.CS0012`
- [[AML.CS0013-backdoor-attack-on-deep-learning-models-in-mobile-apps|Backdoor Attack on Deep Learning Models in Mobile Apps]] — `AML.CS0013`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
