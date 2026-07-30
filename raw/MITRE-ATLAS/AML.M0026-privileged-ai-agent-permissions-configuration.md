# Privileged AI Agent Permissions Configuration

**ID**: `AML.M0026`
**Object**: mitigation
**Categories**: Technical - Cyber
**Lifecycle phases**: Deployment

**Description**: AI agents may be granted elevated privileges above that of a normal user to enable desired workflows. When deploying a privileged AI agent, or an agent that interacts with multiple users, it is important to implement robust policies and controls on permissions of the privileged agent. These controls include Role-Based Access Controls (RBAC), Attribute-Based Access Controls (ABAC), and the principle of least privilege so that the agent is only granted the necessary permissions to access tools and resources required to accomplish its designated task(s).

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
