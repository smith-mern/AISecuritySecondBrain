# Control Access to AI Models and Data in Production

**ID**: `AML.M0019`
**Object**: mitigation
**Categories**: Policy
**Lifecycle phases**: Deployment, Monitoring and Maintenance

**Description**: Require users to verify their identities before accessing a production model.
Require authentication for API endpoints and monitor production model queries to ensure compliance with usage policies and to prevent model misuse.

## Mitigates (11)

- [[AML.T0005-create-proxy-ai-model|Create Proxy AI Model]] — `AML.T0005`
- [[AML.T0024-exfiltration-via-ai-inference-api|Exfiltration via AI Inference API]] — `AML.T0024`
- [[AML.T0029-denial-of-ai-service|Denial of AI Service]] — `AML.T0029`
- [[AML.T0034-cost-harvesting|Cost Harvesting]] — `AML.T0034`
- [[AML.T0040-ai-model-inference-api-access|AI Model Inference API Access]] — `AML.T0040`
- [[AML.T0042-verify-attack|Verify Attack]] — `AML.T0042`
- [[AML.T0043-craft-adversarial-data|Craft Adversarial Data]] — `AML.T0043`
- [[AML.T0043.001-black-box-optimization|Black-Box Optimization]] — `AML.T0043.001`
- [[AML.T0046-spamming-ai-system-with-chaff-data|Spamming AI System with Chaff Data]] — `AML.T0046`
- [[AML.T0051-llm-prompt-injection|LLM Prompt Injection]] — `AML.T0051`
- [[AML.T0063-discover-ai-model-outputs|Discover AI Model Outputs]] — `AML.T0063`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
