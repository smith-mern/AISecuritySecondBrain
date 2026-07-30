# Restrict AI Agent Tool Invocation on Untrusted Data

**ID**: `AML.M0030`
**Object**: mitigation
**Categories**: Technical - AI
**Lifecycle phases**: Deployment

**Description**: Untrusted data can contain prompt injections that invoke an AI agent's tools, potentially causing confidentiality, integrity or availability violations. It is recommended that tool invocation be restricted or limited when untrusted data enters the LLM's context.

The degree to which tool invocation is restricted may depend on the potential consequences of the action. Consider blocking the automatic invocation of tools or requiring user confirmation once untrusted data enters the LLM's context. For high consequence actions, consider always requiring user confirmation.

## Mitigates (3)

- [[AML.T0053-ai-agent-tool-invocation|AI Agent Tool Invocation]] — `AML.T0053`
- [[AML.T0086-exfiltration-via-ai-agent-tool-invocation|Exfiltration via AI Agent Tool Invocation]] — `AML.T0086`
- [[AML.T0101-data-destruction-via-ai-agent-tool-invocation|Data Destruction via AI Agent Tool Invocation]] — `AML.T0101`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
