# Generative AI

**ID**: `AML.T0016.002`
**Object**: sub-technique
**Parent**: [[AML.T0016-obtain-capabilities|Obtain Capabilities]]
**Tactics**: [[AML.TA0003-resource-development|Resource Development]]
**Maturity**: Realized
**Platforms**: Enterprise

**Description**: Adversaries may search for and obtain generative AI models or tools, such as large language models (LLMs), to assist them in various steps of their operation. Generative AI can be used in a variety of malicious ways, such as to generating malware, to [Generate Deepfakes](/techniques/AML.T0088), to [Generate Malicious Commands](/techniques/AML.T0102), for [Retrieval Content Crafting](/techniques/AML.T0066), or to generate [Phishing](/techniques/AML.T0052) content.

Adversaries may obtain open source models and serve them locally using frameworks such as [Ollama](https://ollama.com/) or [vLLM]( https://docs.vllm.ai/en/latest/). They may host them using cloud infrastructure. Or, they may leverage AI service providers such as HuggingFace.

They may need to jailbreak the model (see [LLM Jailbreak](/techniques/AML.T0054)) to bypass any restrictions put in place to limit the types of responses it can generate. They may also need to break the terms of service of the model's developer.

Generative AI models may also be "uncensored" meaning they are designed to generate content without any restrictions such as guardrails or content filters. Uncensored GenAI is ripe for abuse by cybercriminals [blog] [gbhackers]. Models may be fine-tuned to remove alignment and guardrails [erichartford] or be subjected to targeted manipulations to bypass refusal [arxiv] resulting in uncensored variants of the model. Uncensored models may be built for offensive and defensive cybersecurity [taico], which can be abused by an adversary. There are also models that are expressly designed and advertised for malicious use [gbhackers-1].

## Seen in case studies

- [[AML.CS0033-live-deepfake-image-injection-to-evade-mobile-kyc-verification|Live Deepfake Image Injection to Evade Mobile KYC Verification]] — `AML.CS0033`
- [[AML.CS0034-prokyc-deepfake-tool-for-account-fraud-attacks|ProKYC: Deepfake Tool for Account Fraud Attacks]] — `AML.CS0034`
- [[AML.CS0055-ai-clickfix-hijacking-computer-use-agents-using-clickfix|AI ClickFix: Hijacking Computer-Use Agents Using ClickFix]] — `AML.CS0055`

## References

- [[2406.11717] Refusal in Language Models Is Mediated by a Single Direction](https://arxiv.org/abs/2406.11717/)
- [Cybercriminal abuse of large language models](https://blog.talosintelligence.com/cybercriminal-abuse-of-large-language-models/)
- [erichartford](https://erichartford.com/uncensored-models)
- [Cybercriminals Exploit LLM Models to Enhance Hacking Activities](https://gbhackers.com/cybercriminals-exploit-llm-models/)
- [BlackHat AI Tool WormGPT Enhanced with Grok and Mixtral](https://gbhackers.com/wormgpt-enhanced-with-grok-and-mixtral/)
- [TAICO | WhiteRabbitNeo: An Uncensored, Open Source AI Model for Red & Blue Team Cybersecurity](https://taico.ca/posts/whiterabbitneo/)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
