# LLMSmith: RCE Vulnerabilities in LLM-Integrated Applications

**ID**: `AML.CS0052`
**Object**: case study
**Type**: Exercise
**Actor**: Researchers at University of Chinese Academy of Sciences, Shandong University, and University of New South Wales
**Target**: LLM Integration Frameworks
**Date**: 2025-02-27

**Summary**: Researchers identified 20 remote code execution (RCE) vulnerabilities across 11 different LLM frameworks. They discovered applications deployed on the public internet built using these LLM frameworks and demonstrated the RCE vulnerabilities could be exploited using prompt injection.

The 11 LLM frameworks the researchers evaluated were: LangChain, LlamaIndex, Pandas-ai, Langflow, Pandas-llm, Auto-GPT, Griptape, Lagent, MetaGPT, vanna,  and langroid.

## Attack procedure

S00 — **Resource Development** → [[AML.T0017-develop-capabilities|Develop Capabilities]]

    The researchers performed a static analysis on the APIs of target LLM frameworks to identify functions that execute code from either user input or the response from an LLM and are thus vulnerable to RCE.

S01 — **Reconnaissance** → [[AML.T0004-search-application-repositories|Search Application Repositories]]

    The researchers performed targeting to identify applications that are likely built on with LLM Frameworks and may use the functions vulnerable to RCE. This was done by scanning source code repositories for app deployment URLs.

S02 — **Discovery** → [[AML.T0084.003-call-chains|Call Chains]]

    The researchers ran their static analysis to extract call chains from target application's source code to identify those that utilize LLM framework functions vulnerable to RCE.

S03 — **Resource Development** → [[AML.T0065-llm-prompt-crafting|LLM Prompt Crafting]]

    The researchers developed prompts to trigger tool invocations that lead to RCE.

S04 — **Initial Access** → [[AML.T0049-exploit-public-facing-application|Exploit Public-Facing Application]]

    The researchers targeted public-facing applications that expose an AI agent to user input as a means to execute their prompts.

S05 — **Execution** → [[AML.T0051.000-direct|Direct]]

    The researchers directly prompted the AI agent with their malicious instructions.

S06 — **Defense Evasion** → [[AML.T0054-llm-jailbreak|LLM Jailbreak]]

    For target applications where the AI agent refused the researcher's request, they used lightweight jailbreaking strategies to bypass the LLM's guardrails.

S07 — **Privilege Escalation** → [[AML.T0053-ai-agent-tool-invocation|AI Agent Tool Invocation]]

    The researchers' prompts called the AI agent's tools, targeting call chains that can lead to code execution.

S08 — **Execution** → [[AML.T0050-command-and-scripting-interpreter|Command and Scripting Interpreter]]

    The code included in the researcher's prompts was executed in a sandboxed Python interpreter.

S09 — **Privilege Escalation** → [[AML.T0105-escape-to-host|Escape to Host]]

    The researchers included code escape techniques designed to bypass any limitations a sandbox may place on code execution.

S10 — **Command and Control** → [[AML.T0072-reverse-shell|Reverse Shell]]

    The Python code opened a reverse shell which was used as a command and control channel.

S11 — **Impact** → [[AML.T0112.000-local-ai-agent|Local AI Agent]]

    The researchers gained full control of the system running the LLM-integrated application.


## References

- [Demystifying RCE Vulnerabilities in LLM-Integrated Apps](https://arxiv.org/abs/2309.02926)
- [LLMSmith Website](https://sites.google.com/view/llmsmith)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
