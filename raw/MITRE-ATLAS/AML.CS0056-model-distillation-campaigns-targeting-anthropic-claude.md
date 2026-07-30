# Model Distillation Campaigns Targeting Anthropic Claude

**ID**: `AML.CS0056`
**Object**: case study
**Type**: Incident
**Actor**: DeepSeek, Moonshot AI, MiniMax
**Target**: Anthropic Claude
**Date**: 2026-02-23

**Summary**: Anthropic uncovered campaigns to extract Claude's capabilities carried out by the three Chinese AI Labs: DeepSeek, Moonshot, and MiniMax. Collectively, these campaigns used approximately 24,000 accounts and 16 million queries. They used model distillation to train their own models on the outputs of Claude in an attempt to replicate Claude's capabilities such as agentic reasoning, code generation, tool use, and computer use.

As outlined in Anthropic's report, model distillation was leveraged as a means for these labs to undermine Anthropic's export controls.[anthropic] Distilled models lack the safeguards that prevent bad actors from using frontier models for malicious purposes such as the bioweapon development, disinformation, offensive cyber operations, and mass surveillance.

## Attack procedure

S00 — **Resource Development** → [[AML.T0008.005-ai-service-proxies|AI Service Proxies]]

    DeepSeek, Moonshot AI, and MiniMax used commercial proxy services to gain access to Claude. This circumvented Anthropic's policy of not offering commercial access to Claude in China.

S01 — **Resource Development** → [[AML.T0065-llm-prompt-crafting|LLM Prompt Crafting]]

    DeepSeek, Moonshot AI, and MiniMax generated large datasets of prompts designed to extract capabilities from Claude.

S02 — **AI Model Access** → [[AML.T0040-ai-model-inference-api-access|AI Model Inference API Access]]

    The AI labs accessed Claude's inference API via the combined approximately 24,000 fraudulent accounts.

S03 — **Exfiltration** → [[AML.T0024.002-extract-ai-model|Extract AI Model]]

    DeepSeek, Moonshot AI, and MiniMax used their generated prompts to repeatedly query Claude and train their own models from the responses. Collectively, the labs issued over 16 million queries during their distillation campaigns.

S04 — **Impact** → [[AML.T0048.004-ai-intellectual-property-theft|AI Intellectual Property Theft]]

    DeepSeek, Moonshot AI, and MiniMax acquired Claude's capabilities via distillation at a fraction of the cost of developing their own models. They targeted Claude's most differentiated capabilities including agentic reasoning, tool use, and code generation.

S05 — **Impact** → [[AML.T0048.002-societal-harm|Societal Harm]]

    The distilled models lack safeguards and could be used for malicious purposes such as offensive cyber operations, disinformation campaigns, mass surveillance, and censorship.

S06 — **Impact** → [[AML.T0048.003-user-harm|User Harm]]

    The distilled models lack Claude's safety guardrails, potentially exposing users to harmful outputs and behaviors.


## References

- [Detecting and preventing distillation attacks](https://www.anthropic.com/news/detecting-and-preventing-distillation-attacks)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
