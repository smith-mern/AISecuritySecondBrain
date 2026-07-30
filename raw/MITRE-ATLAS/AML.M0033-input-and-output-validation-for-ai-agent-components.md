# Input and Output Validation for AI Agent Components

**ID**: `AML.M0033`
**Object**: mitigation
**Categories**: Technical - AI
**Lifecycle phases**: Business and Data Understanding, Data Preparation, Deployment

**Description**: Implement validation on inputs and outputs for the tools and data sources used by AI agents. Validation includes enforcing a common data format, schema validation, checks for sensitive or prohibited information leakage, and data sanitization to remove potential injections or unsafe code. Input and output validation can help prevent compromises from spreading in AI-enabled systems and can help secure the workflow when multiple components are chained together. Validation should be performed external to the AI agent.

## Mitigates (6)

- [[AML.T0051-llm-prompt-injection|LLM Prompt Injection]] — `AML.T0051`
- [[AML.T0051.000-direct|Direct]] — `AML.T0051.000`
- [[AML.T0051.001-indirect|Indirect]] — `AML.T0051.001`
- [[AML.T0051.002-triggered|Triggered]] — `AML.T0051.002`
- [[AML.T0053-ai-agent-tool-invocation|AI Agent Tool Invocation]] — `AML.T0053`
- [[AML.T0086-exfiltration-via-ai-agent-tool-invocation|Exfiltration via AI Agent Tool Invocation]] — `AML.T0086`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
