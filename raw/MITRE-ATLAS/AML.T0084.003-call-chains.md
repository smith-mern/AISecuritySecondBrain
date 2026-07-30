# Call Chains

**ID**: `AML.T0084.003`
**Object**: sub-technique
**Parent**: [[AML.T0084-discover-ai-agent-configuration|Discover AI Agent Configuration]]
**Tactics**: [[AML.TA0008-discovery|Discovery]]
**Maturity**: Demonstrated
**Platforms**: Agentic AI

**Description**: Adversaries may extract call chains from AI agent configurations, which can reveal potentially targets for remote code execution (RCE) or other vulnerabilities. Vulnerable call chains often connect user inputs or LLM outputs to an execution sink (e.g. exec, eval, os.popen). The vulnerabilities may be later exploited via [LLM Prompt Injection](/techniques/AML.T0051).

Adversaries may systematically identify potentially vulnerable call chains present in LLM frameworks, then scan for applications that are configured to use these call chains for targeting [arxiv].

## Seen in case studies

- [[AML.CS0052-llmsmith-rce-vulnerabilities-in-llm-integrated-applications|LLMSmith: RCE Vulnerabilities in LLM-Integrated Applications]] — `AML.CS0052`

## References

- [[2309.02926] Demystifying RCE Vulnerabilities in LLM-Integrated Apps](https://arxiv.org/abs/2309.02926)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
