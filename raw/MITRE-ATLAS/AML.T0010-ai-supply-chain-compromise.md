# AI Supply Chain Compromise

**ID**: `AML.T0010`
**Object**: technique
**Tactics**: [[AML.TA0004-initial-access|Initial Access]]
**Maturity**: Realized
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may gain initial access to a system by compromising the unique portions of the AI supply chain.
This could include [Hardware](/techniques/AML.T0010.000), [Data](/techniques/AML.T0010.002) and its annotations, parts of the AI [AI Software](/techniques/AML.T0010.001) stack, or the [Model](/techniques/AML.T0010.003) itself.
In some instances the attacker will need secondary access to fully carry out an attack using compromised components of the supply chain.

## Sub-techniques (6)

- [[AML.T0010.000-hardware|Hardware]] — `AML.T0010.000`
- [[AML.T0010.001-ai-software|AI Software]] — `AML.T0010.001`
- [[AML.T0010.002-data|Data]] — `AML.T0010.002`
- [[AML.T0010.003-model|Model]] — `AML.T0010.003`
- [[AML.T0010.004-container-registry|Container Registry]] — `AML.T0010.004`
- [[AML.T0010.005-ai-agent-tool|AI Agent Tool]] — `AML.T0010.005`

## Mitigations

- [[AML.M0014-verify-ai-artifacts|Verify AI Artifacts]] — Introduce proper checking of signatures to ensure that unsafe AI artifacts will not be introduced to the system.
- [[AML.M0020-generative-ai-guardrails|Generative AI Guardrails]] — Guardrails can detect harmful code in model outputs.
- [[AML.M0023-ai-bill-of-materials|AI Bill of Materials]] — An AI BOM can help users identify untrustworthy components of their AI supply chain.

## Seen in case studies

- [[AML.CS0031-malicious-models-on-hugging-face|Malicious Models on Hugging Face]] — `AML.CS0031`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
