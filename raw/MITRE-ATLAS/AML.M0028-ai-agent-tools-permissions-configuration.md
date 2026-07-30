# AI Agent Tools Permissions Configuration

**ID**: `AML.M0028`
**Object**: mitigation
**Categories**: Technical - Cyber
**Lifecycle phases**: Deployment

**Description**: When deploying tools that will be shared across multiple AI agents, it is important to implement robust policies and controls on permissions for the tools. These controls include applying the principle of least privilege along with delegated access, where the tools receive the permissions, identities, and restrictions of the AI agent calling them. These configurations may be implemented either in MCP servers which connect the agents to the tools calling them or, in more complex cases, directly in the configuration files of the tool.

## Mitigates (5)

- [[AML.T0053-ai-agent-tool-invocation|AI Agent Tool Invocation]] — `AML.T0053`
- [[AML.T0085-data-from-ai-services|Data from AI Services]] — `AML.T0085`
- [[AML.T0085.001-ai-agent-tools|AI Agent Tools]] — `AML.T0085.001`
- [[AML.T0086-exfiltration-via-ai-agent-tool-invocation|Exfiltration via AI Agent Tool Invocation]] — `AML.T0086`
- [[AML.T0101-data-destruction-via-ai-agent-tool-invocation|Data Destruction via AI Agent Tool Invocation]] — `AML.T0101`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
