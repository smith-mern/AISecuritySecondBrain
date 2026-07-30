# Cost Harvesting

**ID**: `AML.T0034`
**Object**: technique
**Tactics**: [[AML.TA0011-impact|Impact]]
**Maturity**: Feasible
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may deliberately drive a victim's AI services beyond normal operating capacity with the intent of increasing the cost of services. This may be achieved via high-volume, low-complexity queries ([Excessive Queries](/techniques/AML.T0034.000)) or low-volume, high-complexity queries ([Resource-Intensive Queries](/techniques/AML.T0034.001)). In Generative AI or Agentic AI systems, adversarial prompts may be introduced into the model's context to cause ([Agentic Resource Consumption](/techniques/AML.T0034.002)).

Unlike resource hijacking, where adversaries may leverage AI resources such as computational, memory, or storage for their own purposes, cost harvesting focuses on resource-centric pressure to a service to ultimately cause financial harm to the victim.

Cost Harvesting is especially relevant for cloud-hosted, pay-per-use AI/ML platforms (e.g., LLM APIs, generative image services, vision-language pipelines). By manipulating request volume or request complexity, an attacker can:
- Inflate the victim's compute or storage consumption, leading to higher operational costs.
- Trigger autoscaling mechanisms that provision additional resources, further amplifying cost and exposure.
- Saturate internal queues or GPU/TPU pipelines, causing latency spikes, request throttling, or outright service unavailability for legitimate users.

## Sub-techniques (3)

- [[AML.T0034.000-excessive-queries|Excessive Queries]] — `AML.T0034.000`
- [[AML.T0034.001-resource-intensive-queries|Resource-Intensive Queries]] — `AML.T0034.001`
- [[AML.T0034.002-agentic-resource-consumption|Agentic Resource Consumption]] — `AML.T0034.002`

## Mitigations

- [[AML.M0004-restrict-number-of-ai-model-queries|Restrict Number of AI Model Queries]] — Limit the number of queries users can perform in a given interval to hinder an attacker's ability to send computationally expensive inputs
- [[AML.M0019-control-access-to-ai-models-and-data-in-production|Control Access to AI Models and Data in Production]] — Access controls can limit API access and prevent cost harvesting.

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
