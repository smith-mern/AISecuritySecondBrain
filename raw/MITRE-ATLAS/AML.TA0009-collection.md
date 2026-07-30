# Collection

**ID**: `AML.TA0009`
**Object**: tactic
**Matrix position**: 12 of 16

**Description**: The adversary is trying to gather AI artifacts and other related information relevant to their goal.

Collection consists of techniques adversaries may use to gather information and the sources information is collected from that are relevant to following through on the adversary's objectives.
Frequently, the next goal after collecting data is to steal (exfiltrate) the AI artifacts, or use the collected information to stage future operations.
Common target sources include software repositories, container registries, model repositories, and object stores.

## Techniques (4)

- [[AML.T0035-ai-artifact-collection|AI Artifact Collection]] — `AML.T0035`
- [[AML.T0036-data-from-information-repositories|Data from Information Repositories]] — `AML.T0036`
- [[AML.T0037-data-from-local-system|Data from Local System]] — `AML.T0037`
- [[AML.T0085-data-from-ai-services|Data from AI Services]] — `AML.T0085`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
