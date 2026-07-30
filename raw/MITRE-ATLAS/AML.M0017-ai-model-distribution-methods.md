# AI Model Distribution Methods

**ID**: `AML.M0017`
**Object**: mitigation
**Categories**: Policy
**Lifecycle phases**: Deployment

**Description**: Deploying AI models to edge devices can increase the attack surface of the system.
Consider serving models in the cloud to reduce the level of access the adversary has to the model.
Also consider computing features in the cloud to prevent gray-box attacks, where an adversary has access to the model preprocessing methods.

## Mitigates (6)

- [[AML.T0010.003-model|Model]] — `AML.T0010.003`
- [[AML.T0035-ai-artifact-collection|AI Artifact Collection]] — `AML.T0035`
- [[AML.T0043.000-white-box-optimization|White-Box Optimization]] — `AML.T0043.000`
- [[AML.T0044-full-ai-model-access|Full AI Model Access]] — `AML.T0044`
- [[AML.T0048.004-ai-intellectual-property-theft|AI Intellectual Property Theft]] — `AML.T0048.004`
- [[AML.T0063-discover-ai-model-outputs|Discover AI Model Outputs]] — `AML.T0063`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
