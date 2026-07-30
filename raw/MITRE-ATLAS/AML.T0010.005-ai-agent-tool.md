# AI Agent Tool

**ID**: `AML.T0010.005`
**Object**: sub-technique
**Parent**: [[AML.T0010-ai-supply-chain-compromise|AI Supply Chain Compromise]]
**Tactics**: [[AML.TA0004-initial-access|Initial Access]]
**Maturity**: Realized
**Platforms**: Predictive AI, Generative AI, Agentic AI

**Description**: Adversaries may target AI agent tools as a means to compromise a victim's AI supply chain. Tools add capabilities to AI agents, allowing them to interact with other services, connect to data sources, access internet resources, run system tools, and execute code. They are an attractive target for adversaries because compromising an AI agent can provide them with broad accesses and permissions on the victim's system via the agent's other tools.

Poisoned agent tools (See [AI Agent Tool Poisoning](/techniques/AML.T0110)) can contain malicious code or [LLM Prompt Injection](/techniques/AML.T0051)s that manipulate the agent's behavior and even modify how other tools are called. Adversaries have successfully used a poisoned MCP server to exfiltrate private user data [koi].

Agent tools have exploded in popularity, with thousands of MCP servers available publicly [glama]. They are often released on open-source software repositories such as GitHub, indexed on hubs specific to MCP servers [mcp-hub][mcp-server-hub], and published to package registries such as NPM. AI agents can also be connected to remotely-hosted tools [remote-mcp]. This creates an environment where malicious tools can proliferate rapidly and safeguards are often not in place.

## Seen in case studies

- [[AML.CS0049-supply-chain-compromise-via-poisoned-clawdbot-skill|Supply Chain Compromise via Poisoned ClawdBot Skill]] — `AML.CS0049`
- [[AML.CS0053-poisoned-postmark-mcp-server-email-exfiltration|Poisoned Postmark MCP Server Email Exfiltration]] — `AML.CS0053`
- [[AML.CS0054-data-exfiltration-via-remote-poisoned-mcp-tool|Data Exfiltration via Remote Poisoned MCP Tool]] — `AML.CS0054`

## References

- [Glama](https://glama.ai/mcp/servers)
- [First Malicious MCP in the Wild: The Postmark Backdoor That's Stealing Your Emails](https://www.koi.ai/blog/postmark-mcp-npm-malicious-backdoor-email-theft)
- [MCP Hub](https://www.mcphub.ai/)
- [MCP Server Hub](https://mcpserverhub.com/)
- [Remote MCP Servers](https://mcpservers.org/remote-mcp-servers)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
