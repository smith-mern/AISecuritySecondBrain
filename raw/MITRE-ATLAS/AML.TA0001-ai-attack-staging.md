# AI Attack Staging

**ID**: `AML.TA0001`
**Object**: tactic
**Matrix position**: 13 of 16

**Description**: The adversary is leveraging their knowledge of and access to the target system to tailor the attack.

AI Attack Staging consists of techniques adversaries use to prepare their attack on the target AI model.
Techniques can include training proxy models, poisoning the target model, and crafting adversarial data to feed the target model.
Some of these techniques can be performed in an offline manner and are thus difficult to mitigate.
These techniques are often used to achieve the adversary's end goal.

## Techniques (6)

- [[AML.T0005-create-proxy-ai-model|Create Proxy AI Model]] — `AML.T0005`
- [[AML.T0018-manipulate-ai-model|Manipulate AI Model]] — `AML.T0018`
- [[AML.T0042-verify-attack|Verify Attack]] — `AML.T0042`
- [[AML.T0043-craft-adversarial-data|Craft Adversarial Data]] — `AML.T0043`
- [[AML.T0088-generate-deepfakes|Generate Deepfakes]] — `AML.T0088`
- [[AML.T0102-generate-malicious-commands|Generate Malicious Commands]] — `AML.T0102`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
