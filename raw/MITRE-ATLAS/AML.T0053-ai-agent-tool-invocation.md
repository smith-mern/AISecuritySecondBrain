# AI Agent Tool Invocation

**ID**: `AML.T0053`
**Object**: technique
**Tactics**: [[AML.TA0005-execution|Execution]], [[AML.TA0012-privilege-escalation|Privilege Escalation]]
**Maturity**: Demonstrated
**Platforms**: Agentic AI

**Description**: Adversaries may use their access to an AI agent to invoke tools the agent has access to. LLMs are often connected to other services or resources via tools to increase their capabilities. Tools may include integrations with other applications, access to public or private data sources, and the ability to execute code.

This may allow adversaries to execute API calls to integrated applications or services, providing the adversary with increased privileges on the system. Adversaries may take advantage of connected data sources to retrieve sensitive information. They may also use an LLM integrated with a command or script interpreter to execute arbitrary instructions.

AI agents may be configured to have access to tools that are not directly accessible by users. Adversaries may abuse this to gain access to tools they otherwise wouldn't be able to use.

## Mitigations

- [[AML.M0020-generative-ai-guardrails|Generative AI Guardrails]] — Guardrails can prevent harmful inputs that can lead to plugin compromise, and they can detect PII in model outputs.
- [[AML.M0021-generative-ai-guidelines|Generative AI Guidelines]] — Model guidelines can instruct the model to refuse a response to unsafe inputs.
- [[AML.M0022-generative-ai-model-alignment|Generative AI Model Alignment]] — Model alignment can improve the parametric safety of a model by guiding it away from unsafe prompts and responses.
- [[AML.M0024-ai-telemetry-logging|AI Telemetry Logging]] — Log AI agent tool invocations to detect malicious calls.
- [[AML.M0026-privileged-ai-agent-permissions-configuration|Privileged AI Agent Permissions Configuration]] — Configuring privileged AI agents with proper access controls for tool use can limit an adversary's ability to abuse tool invocations if the agent is compromised.
- [[AML.M0027-single-user-ai-agent-permissions-configuration|Single-User AI Agent Permissions Configuration]] — Configuring AI agents with permissions that are inherited from the user for tool use can limit an adversary's ability to abuse tool invocations if the agent is compromised.
- [[AML.M0028-ai-agent-tools-permissions-configuration|AI Agent Tools Permissions Configuration]] — Configuring AI Agent tools with access controls inherited from the user or the AI Agent invoking the tool can limit an adversary's capabilities within a system, including their ability to abuse tool invocations and access sensitive data.
- [[AML.M0029-human-in-the-loop-for-ai-agent-actions|Human In-the-Loop for AI Agent Actions]] — Requiring user confirmation of AI agent tool invocations can prevent the automatic execution of tools by an adversary.
- [[AML.M0030-restrict-ai-agent-tool-invocation-on-untrusted-data|Restrict AI Agent Tool Invocation on Untrusted Data]] — Restricting the automatic tool use when untrusted data is present can prevent adversaries from invoking tools via prompt injections.
- [[AML.M0032-segmentation-of-ai-agent-components|Segmentation of AI Agent Components]] — Segmentation can prevent adversaries from utilizing tools in an agentic workflow to perform unsafe actions that affect other components.
- [[AML.M0033-input-and-output-validation-for-ai-agent-components|Input and Output Validation for AI Agent Components]] — Validation can prevent adversaries from utilizing tools in an agentic workflow to generate unsafe output.

## Seen in case studies

- [[AML.CS0016-achieving-code-execution-in-mathgpt-via-prompt-injection|Achieving Code Execution in MathGPT via Prompt Injection]] — `AML.CS0016`
- [[AML.CS0021-chatgpt-conversation-exfiltration|ChatGPT Conversation Exfiltration]] — `AML.CS0021`
- [[AML.CS0024-morris-ii-worm-rag-based-attack|Morris II Worm: RAG-Based Attack]] — `AML.CS0024`
- [[AML.CS0026-financial-transaction-hijacking-with-m365-copilot-as-an-insider|Financial Transaction Hijacking with M365 Copilot as an Insider]] — `AML.CS0026`
- [[AML.CS0038-planting-instructions-for-delayed-automatic-ai-agent-tool-invocation|Planting Instructions for Delayed Automatic AI Agent Tool Invocation]] — `AML.CS0038`
- [[AML.CS0039-living-off-ai-prompt-injection-via-jira-service-management|Living Off AI: Prompt Injection via Jira Service Management]] — `AML.CS0039`
- [[AML.CS0045-data-exfiltration-via-an-mcp-server-used-by-cursor|Data Exfiltration via an MCP Server used by Cursor]] — `AML.CS0045`
- [[AML.CS0046-data-destruction-via-indirect-prompt-injection-targeting-claude-computer-use|Data Destruction via Indirect Prompt Injection Targeting Claude Computer-Use]] — `AML.CS0046`
- [[AML.CS0048-exposed-clawdbot-control-interfaces-leads-to-credential-access-and-execution|Exposed ClawdBot Control Interfaces Leads to Credential Access and Execution]] — `AML.CS0048`
- [[AML.CS0049-supply-chain-compromise-via-poisoned-clawdbot-skill|Supply Chain Compromise via Poisoned ClawdBot Skill]] — `AML.CS0049`
- [[AML.CS0051-openclaw-command-control-via-prompt-injection|OpenClaw Command & Control via Prompt Injection]] — `AML.CS0051`
- [[AML.CS0052-llmsmith-rce-vulnerabilities-in-llm-integrated-applications|LLMSmith: RCE Vulnerabilities in LLM-Integrated Applications]] — `AML.CS0052`
- [[AML.CS0054-data-exfiltration-via-remote-poisoned-mcp-tool|Data Exfiltration via Remote Poisoned MCP Tool]] — `AML.CS0054`
- [[AML.CS0055-ai-clickfix-hijacking-computer-use-agents-using-clickfix|AI ClickFix: Hijacking Computer-Use Agents Using ClickFix]] — `AML.CS0055`
- [[AML.CS0062-rce-vulnerability-in-semantic-kernel-search-plugin|RCE Vulnerability in Semantic Kernel Search Plugin]] — `AML.CS0062`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
