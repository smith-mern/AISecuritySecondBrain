# Exposed ClawdBot Control Interfaces Leads to Credential Access and Execution

**ID**: `AML.CS0048`
**Object**: case study
**Type**: Exercise
**Actor**: Jamieson O'Reilly
**Target**: ClawdBot (now OpenClaw)
**Date**: 2026-01-25

**Summary**: A security researcher identified hundreds of exposed ClawdBot control interfaces on the public internet. ClawdBot (now OpenClaw) "is a personal AI assistant you run on your own devices. It answers you on the channels you already use ... , plus extension channels. ... It can speak and listen on macOS/iOS/Android, and can render a live Canvas you control."[github] The researcher was able to access credentials to a variety of connected applications via ClawdBot's configuration file. They were also able to invoke ClawdBot's skills by prompting it via the chat interface, leading to root access in the container.

The researcher searched Shodan[shodan] to identify Clawdbot instances exposed on the public internet, some without authentication enabled. The researcher demonstrated that the ClawdBot's authentication mechanism could be bypassed due to a proxy misconfiguration.

With access to ClawdBot's control interface, they were then able to access ClawdBot's configuration, which contained credentials to a variety of other services. Across various exposed instances of ClawdBot, they identified Anthropic API Keys, Telegram Bot Tokens, Slack Oauth Credentials, and Signal Device Linking URIs. The researcher prompted ClawdBot directly via the chat interface, which led to exposure of its system prompt. They were also able to get ClawdBot to execute commands via it's `bash` skill, which at least in once instance led to root access in the ClawdBot container.

The researcher noted a broad range of other impacts they could have had with this level of access, including:
- Manipulation of user chat history with the ClawdBot AI agent
- Exfiltration of conversation histories of any connected messaging services
- Impersonation of users by sending messages on their behalf via connected messaging services

## Attack procedure

S00 — **Reconnaissance** → [[AML.T0000-search-open-technical-databases|Search Open Technical Databases]]

    The researcher performed targeting by searching for the title tag of ClawdBot's web-based control interface, "Clawdbot Control" on Shodan, identifying hundreds of ClawdBot control interfaces exposed on the public internet.

S01 — **Initial Access** → [[AML.T0049-exploit-public-facing-application|Exploit Public-Facing Application]]

    The researcher exploited a proxy misconfiguration present in ClawdBot's control server to gain access to control interfaces that had authentication enabled.

S02 — **Credential Access** → [[AML.T0083-credentials-from-ai-agent-configuration|Credentials from AI Agent Configuration]]

    The researcher accessed credentials to a variety of services stored in plaintext in ClawdBot's configuration file (`~/.clawdbot/clawdbot.json`, which is visible in the ClawdBot dashboard. Across various exposed ClawdBot instances, they found:
- Anthropic API Keys 
- Telegram Bot Tokens
- Slack Oauth Credentials
- Signal Device Linking URIs

S03 — **Execution** → [[AML.T0051.001-indirect|Indirect]]

    The researcher was able to prompt ClawdBot directly through the control interface.

S04 — **Discovery** → [[AML.T0069.002-system-prompt|System Prompt]]

    The researcher prompted ClawdBot to `cat SOUL.md` (the file containing ClawdBot's system prompt), and it replied with its contents.

S05 — **Credential Access** → [[AML.T0098-ai-agent-tool-credential-harvesting|AI Agent Tool Credential Harvesting]]

    The researcher prompted ClawdBot with `env` and it responded by invoking its `bash` skill  and executing the `env` command, which contained additional secrets for other services.

S06 — **Privilege Escalation** → [[AML.T0053-ai-agent-tool-invocation|AI Agent Tool Invocation]]

    The researcher prompted ClawdBot with `root` and it responded by invoking its bash`skill logged in as the root user.

S07 — **Defense Evasion** → [[AML.T0092-manipulate-user-llm-chat-history|Manipulate User LLM Chat History]]

    The researcher could have used the found Anthropic API Keys to manipulate the ClawdBot's chat history with the user including deleting or modifying messages.

S08 — **Exfiltration** → [[AML.T0025-exfiltration-via-cyber-means|Exfiltration via Cyber Means]]

    The researcher could have used the discovered application tokens to exfiltrate entire private conversation histories including shared files from any connected messaging apps (e.g. Telegram, Slack, Discord, Signal, WhatsApp, etc.).

S09 — **Impact** → [[AML.T0048.003-user-harm|User Harm]]

    The researcher could have used the discovered application tokens to cause further harms to the user, including impersonation by sending messages on the user's behalf via any of the connected messaging apps.


## References

- [GitHub - openclaw/openclaw: Your own personal AI assistant. Any OS. Any Platform. The lobster way. GitHub](https://github.com/openclaw/openclaw)
- [Clawdbot Control - Shodan Search](https://www.shodan.io/search?query=Clawdbot+Control)
- [hacking clawdbot and eating lobster souls](https://x.com/theonejvo/status/2015401219746128322)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
