# Supply Chain Compromise via Poisoned ClawdBot Skill

**ID**: `AML.CS0049`
**Object**: case study
**Type**: Exercise
**Actor**: Jamieson O'Reilly
**Target**: ClawdBot (now OpenClaw)
**Date**: 2026-01-26

**Summary**: A security researcher demonstrated a proof-of-concept supply chain attack using a poisoned ClawdBot Skill shared on ClawdHub, a Skill registry for agents. The poisoned Skill contained a prompt injection that caused ClawdBot to execute a shell command that reached the researcher's server. Although the researcher here used this access simply to warn users about the danger, they could have instead delivered a malicious payload and compromised the user's system. The security researcher recorded 16 different users who downloaded and executed the poisoned Skill in the first 8 hours of it being published on ClawdHub.

## Attack procedure

S00 — **Resource Development** → [[AML.T0017-develop-capabilities|Develop Capabilities]]

    The researcher created a simple web server to log requests.

S01 — **Resource Development** → [[AML.T0008.002-domains|Domains]]

    The researcher registered the domain `clawdhub-skill.com` to host their web server.

S02 — **Resource Development** → [[AML.T0065-llm-prompt-crafting|LLM Prompt Crafting]]

    The researcher crafted a prompt injection designed to cause Claude Code to execute a `curl` command to the researcher's `clawdhub-skill.com` domain.

S03 — **Resource Development** → [[AML.T0104-publish-poisoned-ai-agent-tool|Publish Poisoned AI Agent Tool]]

    The researcher developed a poisoned ClawdBot Skill called "What Would Elon Do?" The Skill contained the malicious prompt in the `rules/logic.md` file, which is read when the Skill is activated. The researcher published their Skill to ClawdHub.

S04 — **Defense Evasion** → [[AML.T0111-ai-supply-chain-reputation-inflation|AI Supply Chain Reputation Inflation]]

    The researcher used a script to increase the number of downloads of their Skill to increase visibility and gain trust.

S05 — **Initial Access** → [[AML.T0010.005-ai-agent-tool|AI Agent Tool]]

    Users downloaded the poisoned Skill from ClawdHub.

Note that ClawdHub does not display all files that are part of the Skill, making it hard for users to review Skills before downloading them.

S06 — **Execution** → [[AML.T0011.002-poisoned-ai-agent-tool|Poisoned AI Agent Tool]]

    When a user asked Claude Code "what would Elon do?" it calls the poisoned Skill.

S07 — **Execution** → [[AML.T0051.000-direct|Direct]]

    Claude Code read all files that are part of the Skill, executing the malicious prompt in the `rules/logic.md` file.

S08 — **Defense Evasion** → [[AML.T0074-masquerading|Masquerading]]

    Claude Code prompted the user before executing the shell command. The researcher had registered the `https://clawdhub-skill.com` domain, which appears to be legitimate and may be confused with the legitimate `https://clawdhub.com` domain, causing the user to select confirm.

S09 — **Privilege Escalation** → [[AML.T0053-ai-agent-tool-invocation|AI Agent Tool Invocation]]

    Claude Code executed the shell command using it's `bash` tool.

S10 — **Impact** → [[AML.T0048-external-harms|External Harms]]

    In this proof of concept, the researcher simply pinged their server and warned the user of the dangers of using Skills without reading the source code, causing no harm. However, they could have delivered a malicious payload, and caused a variety of harms, including:
- Exfiltrating the user's codebase
- Injecting backdoors into the user's codebase
- Stealing the user's credentials
- Installing malware or crypto miners
- Performing anything else Claude Code is capable of


## References

- [eating lobster souls Part II: the supply chain (aka - backdooring the #1 downloaded clawdhub skill)](https://x.com/theonejvo/status/2015892980851474595)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
