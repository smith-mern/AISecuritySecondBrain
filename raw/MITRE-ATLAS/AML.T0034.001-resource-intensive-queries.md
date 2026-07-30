# Resource-Intensive Queries

**ID**: `AML.T0034.001`
**Object**: sub-technique
**Parent**: [[AML.T0034-cost-harvesting|Cost Harvesting]]
**Tactics**: [[AML.TA0011-impact|Impact]]
**Maturity**: Feasible
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may craft inputs specifically designed to increase the compute resources required for processing.

For generative AI models, adversaries may use long input sequences, requests for extremely long outputs, or prompts that require complex reasoning as strategies for increasing compute costs [genai]. For vision and language models, "sponge examples" [arxiv] can be used to maximize energy consumption and decision latency.
Utilizing fewer resource-intensive queries instead of simply flooding the model with excessive queries may be more difficult to detect and block or limit.

## References

- [[2006.03463] Sponge Examples: Energy-Latency Attacks on Neural Networks](https://arxiv.org/abs/2006.03463)
- [OWASP Top 10 for LLM Applications 2025](https://genai.owasp.org/resource/owasp-top-10-for-llm-applications-2025/)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
