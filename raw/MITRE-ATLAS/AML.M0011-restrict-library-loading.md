# Restrict Library Loading

**ID**: `AML.M0011`
**Object**: mitigation
**Categories**: Technical - Cyber
**Lifecycle phases**: Deployment

**Description**: Prevent abuse of library loading mechanisms in the operating system and software to load untrusted code by configuring appropriate library loading mechanisms and investigating potential vulnerable software.

File formats such as pickle files that are commonly used to store AI models can contain exploits that allow for loading of malicious libraries.

## Mitigates (3)

- [[AML.T0011-user-execution|User Execution]] — `AML.T0011`
- [[AML.T0011.000-unsafe-ai-artifacts|Unsafe AI Artifacts]] — `AML.T0011.000`
- [[AML.T0011.001-malicious-package|Malicious Package]] — `AML.T0011.001`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
