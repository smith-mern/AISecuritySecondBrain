# Storm-2139 Azure OpenAI Guardrail Bypass

**ID**: `AML.CS0057`
**Object**: case study
**Type**: Incident
**Actor**: Storm-2139
**Target**: Microsoft Azure OpenAI Service
**Date**: 2024-12-01

**Summary**: Storm-2139 built custom jailbreak tooling to bypass guardrails on Azure OpenAI Services, allowing users to generate harmful synthetic content.

Microsoft reported that members of Storm-2139 scraped exposed customer credentials from public sources and used them to access accounts for generative AI services. The group developed and operated tools and services that bypassed safety safeguards, modified service capabilities, and enabled end users to generate harmful and illicit content, including non-consensual intimate images of celebrities and other sexually explicit content.

The operation included creators who developed illicit tools, providers who modified and supplied those tools, and users who generated prohibited content. Microsoft pursued civil legal action.

## Attack procedure

S00 — **Resource Development** → [[AML.T0017-develop-capabilities|Develop Capabilities]]

    Storm-2139 creators developed a tool called de3u to facilitate unauthorized use of generative AI services and bypass safeguards.

S01 — **Resource Development** → [[AML.T0008-acquire-infrastructure|Acquire Infrastructure]]

    Storm-2139 acquired infrastructure to support a service that sold access to the jailbroken Azure OpenAI Service.

S02 — **Resource Development** → [[AML.T0079-stage-capabilities|Stage Capabilities]]

    Storm-2139 staged and operated a reverse proxy service to allow other malicious users to interact with abused generative AI services.

S03 — **Initial Access** → [[AML.T0012-valid-accounts|Valid Accounts]]

    Storm-2139 used exposed customer credentials scraped from public sources to access valid accounts for generative AI services.

S04 — **AI Model Access** → [[AML.T0040-ai-model-inference-api-access|AI Model Inference API Access]]

    The stolen credentials provided access Azure OpenAI Service, allowing the actors and their customers to submit prompts and generate content. Storm-2139's de3u tool was used as the frontend for this access.

S05 — **Defense Evasion** → [[AML.T0054-llm-jailbreak|LLM Jailbreak]]

    Storm-2139 deliberately bypassed Azure OpenAI Service safeguards and content filters to generate prohibited outputs. Microsoft reported that the actors iterated on blocked prompts, substituted celebrity descriptions, and used altered wording or technical notation to evade filters.

S06 — **AI Attack Staging** → [[AML.T0088-generate-deepfakes|Generate Deepfakes]]

    End users generated abusive synthetic imagery, including non-consensual intimate images of celebrities and other sexually explicit, misogynistic, violent, or hateful content.

S07 — **Impact** → [[AML.T0048.002-societal-harm|Societal Harm]]

    The generated abusive imagery could cause direct harm to depicted individuals.

S08 — **Impact** → [[AML.T0048.000-financial-harm|Financial Harm]]

    Users whose accounts were stolen were harmed financially.


## References

- [Taking legal action to protect the public from abusive AI-generated content](https://blogs.microsoft.com/on-the-issues/2025/01/10/taking-legal-action-to-protect-the-public-from-abusive-ai-generated-content/)
- [Disrupting a global cybercrime network abusing generative AI](https://blogs.microsoft.com/on-the-issues/2025/02/27/disrupting-cybercrime-abusing-gen-ai/)
- [How Microsoft is taking down AI hackers who create harmful images of celebrities and others](https://news.microsoft.com/source/features/ai/how-microsoft-is-taking-down-ai-hackers-who-create-harmful-images-of-celebrities-and-others/)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
