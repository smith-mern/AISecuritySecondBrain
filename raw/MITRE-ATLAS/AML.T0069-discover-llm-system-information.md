# Discover LLM System Information

**ID**: `AML.T0069`
**Object**: technique
**Tactics**: [[AML.TA0008-discovery|Discovery]]
**Maturity**: Demonstrated
**Platforms**: Generative AI, Agentic AI

**Description**: The adversary is trying to discover something about the large language model's (LLM) system information. This may be found in a configuration file containing the system instructions or extracted via interactions with the LLM. The desired information may include the full system prompt, special characters that have significance to the LLM or keywords indicating functionality available to the LLM. Information about how the LLM is instructed can be used by the adversary to understand the system's capabilities and to aid them in crafting malicious prompts.

## Sub-techniques (3)

- [[AML.T0069.000-special-character-sets|Special Character Sets]] — `AML.T0069.000`
- [[AML.T0069.001-system-instruction-keywords|System Instruction Keywords]] — `AML.T0069.001`
- [[AML.T0069.002-system-prompt|System Prompt]] — `AML.T0069.002`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
