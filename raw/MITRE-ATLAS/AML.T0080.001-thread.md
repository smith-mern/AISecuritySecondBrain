# Thread

**ID**: `AML.T0080.001`
**Object**: sub-technique
**Parent**: [[AML.T0080-ai-agent-context-poisoning|AI Agent Context Poisoning]]
**Tactics**: [[AML.TA0006-persistence|Persistence]]
**Maturity**: Demonstrated
**Platforms**: Generative AI, Agentic AI

**Description**: Adversaries may introduce malicious instructions into a chat thread of a large language model (LLM) to cause behavior changes which persist for the remainder of the thread. A chat thread may continue for an extended period over multiple sessions.

The malicious instructions may be introduced via Direct or Indirect Prompt Injection. Direct Injection may occur in cases where the adversary has acquired a user's LLM API keys and can inject queries directly into any thread.

As the token limits for LLMs rise, AI systems can make use of larger context windows which allow malicious instructions to persist longer in a thread.
Thread Poisoning may affect multiple users if the LLM is being used in a service with shared threads. For example, if an agent is active in a Slack channel with multiple participants, a single malicious message from one user can influence the agent's behavior in future interactions with others.

## Seen in case studies

- [[AML.CS0036-aikatz-attacking-llm-desktop-applications|AIKatz: Attacking LLM Desktop Applications]] — `AML.CS0036`
- [[AML.CS0051-openclaw-command-control-via-prompt-injection|OpenClaw Command & Control via Prompt Injection]] — `AML.CS0051`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
