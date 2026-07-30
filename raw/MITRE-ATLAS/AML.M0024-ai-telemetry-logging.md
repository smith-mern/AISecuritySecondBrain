# AI Telemetry Logging

**ID**: `AML.M0024`
**Object**: mitigation
**Categories**: Technical - Cyber
**Lifecycle phases**: Deployment, Monitoring and Maintenance

**Description**: Implement logging of inputs and outputs of deployed AI models. When deploying AI agents, implement logging of the intermediate steps of agentic actions and decisions, data access and tool use, installation commands, and identity of the agent. Monitoring logs can help to detect security threats and mitigate impacts.

Additionally, having logging enabled can discourage adversaries who want to remain undetected from utilizing AI resources.

## Mitigates (18)

- [[AML.T0005.001-train-proxy-via-replication|Train Proxy via Replication]] — `AML.T0005.001`
- [[AML.T0024-exfiltration-via-ai-inference-api|Exfiltration via AI Inference API]] — `AML.T0024`
- [[AML.T0024.000-infer-training-data-membership|Infer Training Data Membership]] — `AML.T0024.000`
- [[AML.T0024.001-invert-ai-model|Invert AI Model]] — `AML.T0024.001`
- [[AML.T0024.002-extract-ai-model|Extract AI Model]] — `AML.T0024.002`
- [[AML.T0040-ai-model-inference-api-access|AI Model Inference API Access]] — `AML.T0040`
- [[AML.T0047-ai-enabled-product-or-service|AI-Enabled Product or Service]] — `AML.T0047`
- [[AML.T0051-llm-prompt-injection|LLM Prompt Injection]] — `AML.T0051`
- [[AML.T0051.000-direct|Direct]] — `AML.T0051.000`
- [[AML.T0051.001-indirect|Indirect]] — `AML.T0051.001`
- [[AML.T0051.002-triggered|Triggered]] — `AML.T0051.002`
- [[AML.T0053-ai-agent-tool-invocation|AI Agent Tool Invocation]] — `AML.T0053`
- [[AML.T0085-data-from-ai-services|Data from AI Services]] — `AML.T0085`
- [[AML.T0085.000-rag-databases|RAG Databases]] — `AML.T0085.000`
- [[AML.T0085.001-ai-agent-tools|AI Agent Tools]] — `AML.T0085.001`
- [[AML.T0086-exfiltration-via-ai-agent-tool-invocation|Exfiltration via AI Agent Tool Invocation]] — `AML.T0086`
- [[AML.T0101-data-destruction-via-ai-agent-tool-invocation|Data Destruction via AI Agent Tool Invocation]] — `AML.T0101`
- [[AML.T0114-ai-service-web-interface|AI Service Web Interface]] — `AML.T0114`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
