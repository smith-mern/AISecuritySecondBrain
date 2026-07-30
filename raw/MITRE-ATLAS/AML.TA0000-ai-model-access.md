# AI Model Access

**ID**: `AML.TA0000`
**Object**: tactic
**Matrix position**: 4 of 16

**Description**: The adversary is attempting to gain some level of access to an AI model.

AI Model Access enables techniques that use various types of access to the AI model that can be used by the adversary to gain information, develop attacks, and as a means to input data to the model.
The level of access can range from the full knowledge of the internals of the model to access to the physical environment where data is collected for use in the AI model.
The adversary may use varying levels of model access during the course of their attack, from staging the attack to impacting the target system.

Access to an AI model may require access to the system housing the model, the model may be publicly accessible via an API, or it may be accessed indirectly via interaction with a product or service that utilizes AI as part of its processes.

## Techniques (4)

- [[AML.T0040-ai-model-inference-api-access|AI Model Inference API Access]] — `AML.T0040`
- [[AML.T0041-physical-environment-access|Physical Environment Access]] — `AML.T0041`
- [[AML.T0044-full-ai-model-access|Full AI Model Access]] — `AML.T0044`
- [[AML.T0047-ai-enabled-product-or-service|AI-Enabled Product or Service]] — `AML.T0047`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
