# AI Software

**ID**: `AML.T0010.001`
**Object**: sub-technique
**Parent**: [[AML.T0010-ai-supply-chain-compromise|AI Supply Chain Compromise]]
**Tactics**: [[AML.TA0004-initial-access|Initial Access]]
**Maturity**: Realized
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may target software packages that are commonly used in AI-enabled systems or are part of the AI DevOps lifecycle. This can include deep learning frameworks used to build AI models (e.g. PyTorch, TensorFlow, Jax), generative AI integration frameworks (e.g. LangChain, LangFlow), inference engines, and AI DevOps tools. They may also target the dependency chains of any of these software packages [pytorch]. Additionally, adversaries may target specific components used by AI software such as configuration files [pillar] or example usage of AI packages, which may be distributed in Jupyter notebooks [medium].

Adversaries may compromise legitimate packages [aws] or publish malicious software to a namesquatted location [pytorch]. They may target package names that are hallucinated by large language models [trendmicro] (see: Publish Hallucinated Entities). They may also perform a [AI Supply Chain Rug Pull](/techniques/AML.T0109) in which they first publish a legitimate package and then publish a malicious version once they reach a critical mass of users.

## Mitigations

- [[AML.M0006-use-ensemble-methods|Use Ensemble Methods]] — Using multiple different models ensures minimal performance loss if security flaw is found in tool for one model or family.
- [[AML.M0013-code-signing|Code Signing]] — Enforce properly signed drivers and ML software frameworks.

## Seen in case studies

- [[AML.CS0015-compromised-pytorch-dependency-chain|Compromised PyTorch Dependency Chain]] — `AML.CS0015`
- [[AML.CS0018-arbitrary-code-execution-with-google-colab|Arbitrary Code Execution with Google Colab]] — `AML.CS0018`
- [[AML.CS0022-chatgpt-package-hallucination|ChatGPT Package Hallucination]] — `AML.CS0022`
- [[AML.CS0041-rules-file-backdoor-supply-chain-attack-on-ai-coding-assistants|Rules File Backdoor: Supply Chain Attack on AI Coding Assistants]] — `AML.CS0041`
- [[AML.CS0047-code-to-deploy-destructive-ai-agent-discovered-in-amazon-q-vs-code-extension|Code to Deploy Destructive AI Agent Discovered in Amazon Q VS Code Extension]] — `AML.CS0047`

## References

- [Security Update for Amazon Q Developer Extension for Visual Studio Code (Version #1.84)](https://aws.amazon.com/security/security-bulletins/AWS-2025-015/)
- [Careful Who You Colab With: abusing google colaboratory](https://medium.com/mlearning-ai/careful-who-you-colab-with-fa8001f933e7)
- [New Vulnerability in GitHub Copilot and Cursor: How Hackers Can Weaponize Code Agents](https://www.pillar.security/blog/new-vulnerability-in-github-copilot-and-cursor-how-hackers-can-weaponize-code-agents)
- [Compromised PyTorch-nightly dependency chain between December 25th and December 30th, 2022.](https://pytorch.org/blog/compromised-nightly-dependency/)
- [Slopsquatting: When AI Agents Hallucinate Malicious Packages](https://www.trendmicro.com/vinfo/us/security/news/cybercrime-and-digital-threats/slopsquatting-when-ai-agents-hallucinate-malicious-packages)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
