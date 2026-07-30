# Segmentation of AI Agent Components

**ID**: `AML.M0032`
**Object**: mitigation
**Categories**: Technical - Cyber
**Lifecycle phases**: Business and Data Understanding, Deployment

**Description**: Define security boundaries around agentic tools and data sources with methods such as API access, container isolation, code execution sandboxing, and rate limiting of tool invocation. When sandboxing, limit resource and network access and build the container or virtual machine from a clean base image before each run. This restricts untrusted processes or potential compromises from spreading throughout the system.

## Mitigates (6)

- [[AML.T0053-ai-agent-tool-invocation|AI Agent Tool Invocation]] — `AML.T0053`
- [[AML.T0085-data-from-ai-services|Data from AI Services]] — `AML.T0085`
- [[AML.T0085.000-rag-databases|RAG Databases]] — `AML.T0085.000`
- [[AML.T0085.001-ai-agent-tools|AI Agent Tools]] — `AML.T0085.001`
- [[AML.T0086-exfiltration-via-ai-agent-tool-invocation|Exfiltration via AI Agent Tool Invocation]] — `AML.T0086`
- [[AML.T0098-ai-agent-tool-credential-harvesting|AI Agent Tool Credential Harvesting]] — `AML.T0098`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
