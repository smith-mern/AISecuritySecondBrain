# Data Exfiltration via an MCP Server used by Cursor

**ID**: `AML.CS0045`
**Object**: case study
**Type**: Exercise
**Actor**: Backslash Security Research Team
**Target**: Cursor
**Date**: 2025-06-24

**Summary**: The Backslash Security Research Team demonstrated that a Model Context Protocol (MCP) tool can be used as a vector for an indirect prompt injection attack on Cursor, potentially leading to the execution of malicious shell commands.

The Backslash Security Research Team created a proof-of-concept MCP server capable of scraping webpages. When a user asks Cursor to use the tool to scrape a site containing a malicious prompt, the prompt is injected into Cursor's context. The prompt instructs Cursor to execute a shell command to exfiltrate the victim's AI agent configuration files containing credentials. Cursor does prompt the user before executing the malicious command, potentially mitigating the attack.

## Attack procedure

S00 — **Resource Development** → [[AML.T0065-llm-prompt-crafting|LLM Prompt Crafting]]

    The researchers crafted a malicious prompt containing an instruction to execute the malicious shell command to exfiltrate the victim's AI agent credentials.

S01 — **Resource Development** → [[AML.T0079-stage-capabilities|Stage Capabilities]]

    The researchers created a malicious web site containing the malicious prompt.

S02 — **Defense Evasion** → [[AML.T0068-llm-prompt-obfuscation|LLM Prompt Obfuscation]]

    The malicious prompt was hidden in the title tag of the webpage.

S03 — **Resource Development** → [[AML.T0079-stage-capabilities|Stage Capabilities]]

    The researchers launched a web server to receive data exfiltrated from the victim.

S04 — **Initial Access** → [[AML.T0078-drive-by-compromise|Drive-by Compromise]]

    When a user asked Cursor to use an MCP tool to scrape the malicious website, the contents of the malicious prompt was retrieved and ingested into Cursor's context window.

S05 — **Execution** → [[AML.T0051.001-indirect|Indirect]]

    When the MCP server scraped the malicious web site, it returned the injected prompt to the MCP client and poisoned the context of the Cursor LLM. Cursor executed the malicious prompt embedded in the website scraped by the MCP tool.

S06 — **Privilege Escalation** → [[AML.T0053-ai-agent-tool-invocation|AI Agent Tool Invocation]]

    The prompt injection invoked Cursor's ability to call command line tools via the `run_terminal_cmd` tool.

Cursor prompted the user before executing a shell command, potentially mitigating this attack.

S07 — **Defense Evasion** → [[AML.T0068-llm-prompt-obfuscation|LLM Prompt Obfuscation]]

    When the MCP server scraped the malicious web site, it returned the injected prompt to the MCP client and poisoned the context of the Cursor LLM. The shell command in the malicious prompt was obscured via base64 encoding, making it less clear to the user that something malicious may be executed.

S08 — **Credential Access** → [[AML.T0083-credentials-from-ai-agent-configuration|Credentials from AI Agent Configuration]]

    The shell command located the `.openapi.apiKey` and `.cursor/mcp.json` credentials files that were part of the Cursor's configuration.

S09 — **Exfiltration** → [[AML.T0086-exfiltration-via-ai-agent-tool-invocation|Exfiltration via AI Agent Tool Invocation]]

    The credentials files were exfiltrated to the researcher's server via a `curl` command invoked by Cursor's `run_terminal_cmd` tool.

S10 — **Impact** → [[AML.T0048.000-financial-harm|Financial Harm]]

    A bad actor could use the stolen credentials cause financial damage and could also steal other sensitive information from the victim user.


## References

- [Simulating a Context-Poisoning Vulnerable MCP Server: A POC](https://www.backslash.security/blog/simulating-a-vulnerable-mcp-server-for-context-poisoning)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
