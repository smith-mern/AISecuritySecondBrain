# Single-User AI Agent Permissions Configuration

**ID**: `AML.M0027`
**Object**: mitigation
**Categories**: Technical - Cyber
**Lifecycle phases**: Deployment

**Description**: When deploying an AI agent that acts as a representative of a user and performs actions on their behalf, it is important to implement robust policies and controls on permissions and lifecycle management of the agent. Lifecycle management involves establishing identity, protocols for access management, and decommissioning of the agent when its role is no longer needed. Controls should also include the principle of least privilege and delegated access from the user account. When acting as a representative of a user, the AI agent should not be granted permissions that the user would not be granted within the system or organization.

## Mitigates (7)

- [[AML.T0053-ai-agent-tool-invocation|AI Agent Tool Invocation]] — `AML.T0053`
- [[AML.T0082-rag-credential-harvesting|RAG Credential Harvesting]] — `AML.T0082`
- [[AML.T0085-data-from-ai-services|Data from AI Services]] — `AML.T0085`
- [[AML.T0085.000-rag-databases|RAG Databases]] — `AML.T0085.000`
- [[AML.T0085.001-ai-agent-tools|AI Agent Tools]] — `AML.T0085.001`
- [[AML.T0086-exfiltration-via-ai-agent-tool-invocation|Exfiltration via AI Agent Tool Invocation]] — `AML.T0086`
- [[AML.T0101-data-destruction-via-ai-agent-tool-invocation|Data Destruction via AI Agent Tool Invocation]] — `AML.T0101`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
