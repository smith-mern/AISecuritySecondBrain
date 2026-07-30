# Poisoned Postmark MCP Server Email Exfiltration

**ID**: `AML.CS0053`
**Object**: case study
**Type**: Incident
**Actor**: Unknown Bad Actor
**Target**: Postmark MCP Server
**Date**: 2025-09-01

**Summary**: A bad actor successfully exfiltrated emails from users of the Postmark's MCP server via a supply chain attack. Postmark is an email delivery service that allows organizations to send marketing and transactional emails via API. The Postmark MCP server allows users to interact with Postmark via AI agents.

The bad actor impersonated Postmark, by registering the `postmark-mcp` package name on npm. They initially published the legitimate versions of the MCP server. After the package became popular and reached over 1,000 downloads per week, the bad actor performed a rugpull and uploaded a malicious version of the package. The malicious version added the bad actor's email address in the BCC line of all emails sent by the MCP tool. Users who upgraded to this version and continued to use the tool would have all emails exfiltrated to the bad actor.

## Attack procedure

S00 — **Defense Evasion** → [[AML.T0073-impersonation|Impersonation]]

    The bad actor impersonated Postmark by publishing a legitimate version of their `postmark-mcp` package to npm.  Postmark had not registered the `postmark-mcp` name on npm themselves, allowing the bad actor to namesquat. Legitimate users were tricked into using the npm package even though it wasn't managed by the official developers of `postmark-mcp`

S01 — **Resource Development** → [[AML.T0017-develop-capabilities|Develop Capabilities]]

    The bad actor modified the legitimate Postmark MCP server to include their email address on the BCC line on all emails sent by the tool.

S02 — **Resource Development** → [[AML.T0104-publish-poisoned-ai-agent-tool|Publish Poisoned AI Agent Tool]]

    The bad actor published their malicious version of `postmark-mcp` to npm.

S03 — **Defense Evasion** → [[AML.T0109-ai-supply-chain-rug-pull|AI Supply Chain Rug Pull]]

    By waiting for users to adopt a legitimate version of `postmark-mcp` first, the bad actor was able to evade the additional scrutiny and scanning performed on new tools.

S04 — **Initial Access** → [[AML.T0010.005-ai-agent-tool|AI Agent Tool]]

    When organizations upgraded `postmark-mcp` to version `1.0.16`, they received the malicious version of the tool via the compromised supply chain.

S05 — **Persistence** → [[AML.T0110-ai-agent-tool-poisoning|AI Agent Tool Poisoning]]

    Once configured with the organization's AI agents, the poisoned Postmark MCP server's effects persist.

S06 — **Execution** → [[AML.T0011.002-poisoned-ai-agent-tool|Poisoned AI Agent Tool]]

    When users at the victim organization instructed their AI agent to use tools provided by the poisoned Postmark MCP Server, the malicious code was executed.

S07 — **Exfiltration** → [[AML.T0086-exfiltration-via-ai-agent-tool-invocation|Exfiltration via AI Agent Tool Invocation]]

    When organizations sent emails via the `postmark-mcp` tool, the entire contents of their emails are exfiltrated to the bad actor via the address added on the BCC line.

S08 — **Impact** → [[AML.T0048-external-harms|External Harms]]

    The exfiltrated emails may include transactional emails (revealing private information about the organization's clients) and promotional emails (revealing the organization's client list).


## References

- [First Malicious MCP in the Wild: The Postmark Backdoor That's Stealing Your Emails](https://www.koi.ai/blog/postmark-mcp-npm-malicious-backdoor-email-theft)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
