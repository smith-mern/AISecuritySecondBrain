# Memory Hardening

**ID**: `AML.M0031`
**Object**: mitigation
**Categories**: Technical - AI
**Lifecycle phases**: AI Model Engineering, Deployment, Monitoring and Maintenance

**Description**: Memory Hardening involves developing trust boundaries and secure processes for how an AI agent stores and accesses memory and context. This may be implemented using a combination of strategies including restricting an agent's ability to store memories by requiring external authentication and validation for memory updates, performing semantic integrity checks on retrieved memories before agents execute actions, and implementing controls for monitoring of memory and remediation processes for poisoned memory.

## Mitigates (2)

- [[AML.T0080-ai-agent-context-poisoning|AI Agent Context Poisoning]] — `AML.T0080`
- [[AML.T0080.000-memory|Memory]] — `AML.T0080.000`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
