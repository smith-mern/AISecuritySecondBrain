# Limit Public Release of Information

**ID**: `AML.M0000`
**Object**: mitigation
**Categories**: Policy
**Lifecycle phases**: Business and Data Understanding

**Description**: Limit the public release of technical information about the AI stack used in an organization's products or services. Technical knowledge of how AI is used can be leveraged by adversaries to perform targeting and tailor attacks to the target system. Additionally, consider limiting the release of organizational information - including physical locations, researcher names, and department structures - from which technical details such as AI techniques, model architectures, or datasets may be inferred.

## Mitigates (7)

- [[AML.T0000-search-open-technical-databases|Search Open Technical Databases]] — `AML.T0000`
- [[AML.T0002-acquire-public-ai-artifacts|Acquire Public AI Artifacts]] — `AML.T0002`
- [[AML.T0003-search-victim-owned-websites|Search Victim-Owned Websites]] — `AML.T0003`
- [[AML.T0004-search-application-repositories|Search Application Repositories]] — `AML.T0004`
- [[AML.T0005-create-proxy-ai-model|Create Proxy AI Model]] — `AML.T0005`
- [[AML.T0005.000-train-proxy-via-gathered-ai-artifacts|Train Proxy via Gathered AI Artifacts]] — `AML.T0005.000`
- [[AML.T0005.002-use-pre-trained-model|Use Pre-Trained Model]] — `AML.T0005.002`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
