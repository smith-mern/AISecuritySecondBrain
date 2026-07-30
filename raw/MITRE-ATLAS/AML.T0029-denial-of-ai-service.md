# Denial of AI Service

**ID**: `AML.T0029`
**Object**: technique
**Tactics**: [[AML.TA0011-impact|Impact]]
**Maturity**: Demonstrated
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may target AI-enabled systems with a flood of requests for the purpose of degrading or shutting down the service.
Since many AI systems require significant amounts of specialized compute, they are often expensive bottlenecks that can become overloaded.
Adversaries can intentionally craft inputs that require heavy amounts of useless compute from the AI system.

## Mitigations

- [[AML.M0004-restrict-number-of-ai-model-queries|Restrict Number of AI Model Queries]] — Limit the number of queries users can perform in a given interval to prevent a denial of service.
- [[AML.M0015-adversarial-input-detection|Adversarial Input Detection]] — Assess queries before inference call or enforce timeout policy for queries which consume excessive resources.
- [[AML.M0019-control-access-to-ai-models-and-data-in-production|Control Access to AI Models and Data in Production]] — Access controls on model APIs can prevent an adversary from excessively querying and disabling the system.

## Seen in case studies

- [[AML.CS0016-achieving-code-execution-in-mathgpt-via-prompt-injection|Achieving Code Execution in MathGPT via Prompt Injection]] — `AML.CS0016`
- [[AML.CS0036-aikatz-attacking-llm-desktop-applications|AIKatz: Attacking LLM Desktop Applications]] — `AML.CS0036`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
