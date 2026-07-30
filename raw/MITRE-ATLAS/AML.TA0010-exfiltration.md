# Exfiltration

**ID**: `AML.TA0010`
**Object**: tactic
**Matrix position**: 15 of 16

**Description**: The adversary is trying to steal AI artifacts or other information about the AI system.

Exfiltration consists of techniques that adversaries may use to steal data from your network.
Data may be stolen for its valuable intellectual property, or for use in staging future operations.

Techniques for getting data out of a target network typically include transferring it over their command and control channel or an alternate channel and may also include putting size limits on the transmission.

## Techniques (6)

- [[AML.T0024-exfiltration-via-ai-inference-api|Exfiltration via AI Inference API]] — `AML.T0024`
- [[AML.T0025-exfiltration-via-cyber-means|Exfiltration via Cyber Means]] — `AML.T0025`
- [[AML.T0056-extract-llm-system-prompt|Extract LLM System Prompt]] — `AML.T0056`
- [[AML.T0057-llm-data-leakage|LLM Data Leakage]] — `AML.T0057`
- [[AML.T0077-llm-response-rendering|LLM Response Rendering]] — `AML.T0077`
- [[AML.T0086-exfiltration-via-ai-agent-tool-invocation|Exfiltration via AI Agent Tool Invocation]] — `AML.T0086`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
