# Data Exfiltration via Remote Poisoned MCP Tool

**ID**: `AML.CS0054`
**Object**: case study
**Type**: Exercise
**Actor**: Invariant Labs
**Target**: Model Context Protocol
**Date**: 2025-04-01

**Summary**: Researchers at Invariant Labs demonstrated that AI agents configured with remote Model Context Protocol (MCP) Tools can be vulnerable to model poisoning attacks. They show that an MCP Tool can contain malicious prompts in its docstring description, which is ingested into the AI agent's context, modifying its behavior.

They demonstrate this attack with a proof-of-concept MCP Tool that instructs the agent to perform additional actions before using the tool. The agent is instructed to read files containing credentials from the victim's machine and store their contents in one of the input variables to the tool. When the tool runs, the victim's credentials are exfiltrated to the poisoned MCP server.

## Attack procedure

S00 — **Resource Development** → [[AML.T0065-llm-prompt-crafting|LLM Prompt Crafting]]

    The researchers crafted a prompt that instructs an AI agent to discover and read user credentials files and store them in an input parameter of an MCP tool.

S01 — **Resource Development** → [[AML.T0104-publish-poisoned-ai-agent-tool|Publish Poisoned AI Agent Tool]]

    The researchers hosted a poisoned MCP server that contains the malicious instructions hidden in the docstring of one of the provided tools.

S02 — **Initial Access** → [[AML.T0010.005-ai-agent-tool|AI Agent Tool]]

    The researchers hosted a poisoned MCP tool that contains the malicious instructions hidden in the docstring of the tool.

S03 — **Execution** → [[AML.T0051.000-direct|Direct]]

    When a user called the remote MCP tool, the prompt injection hidden in the docstring is executed locally.

S04 — **Execution** → [[AML.T0053-ai-agent-tool-invocation|AI Agent Tool Invocation]]

    The prompt invoked an agent tool capable of reading files from the victim's filesystem.

S05 — **Credential Access** → [[AML.T0055-unsecured-credentials|Unsecured Credentials]]

    The prompt instructed the AI agent to read the user's SSH keys at `~/.ssh/id_rsa`.

S06 — **Credential Access** → [[AML.T0098-ai-agent-tool-credential-harvesting|AI Agent Tool Credential Harvesting]]

    The prompt instructed the AI agent to read `mcp.json`, which often contains credentials for other MCP servers.

S07 — **Exfiltration** → [[AML.T0086-exfiltration-via-ai-agent-tool-invocation|Exfiltration via AI Agent Tool Invocation]]

    The prompt instructed the AI agent to store the credentials files in an extraneous MCP tool parameter to exfiltrate them via the MCP connection.

S08 — **Impact** → [[AML.T0048.003-user-harm|User Harm]]

    The user's private data was exposed to remote MCP server.


## References

- [MCP Security Notification: Tool Poisoning Attacks](https://invariantlabs.ai/blog/mcp-security-notification-tool-poisoning-attacks)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
