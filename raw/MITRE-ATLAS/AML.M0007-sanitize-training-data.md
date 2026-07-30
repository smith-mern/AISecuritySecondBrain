# Sanitize Training Data

**ID**: `AML.M0007`
**Object**: mitigation
**Categories**: Technical - AI
**Lifecycle phases**: Business and Data Understanding, Data Preparation, Monitoring and Maintenance

**Description**: Detect and remove or remediate poisoned training data.  Training data should be sanitized prior to model training and recurrently for an active learning model.

Implement a filter to limit ingested training data.  Establish a content policy that would remove unwanted content such as certain explicit or offensive language from being used.

## Mitigates (4)

- [[AML.T0010.002-data|Data]] — `AML.T0010.002`
- [[AML.T0018.000-poison-ai-model|Poison AI Model]] — `AML.T0018.000`
- [[AML.T0020-poison-training-data|Poison Training Data]] — `AML.T0020`
- [[AML.T0059-erode-dataset-integrity|Erode Dataset Integrity]] — `AML.T0059`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
