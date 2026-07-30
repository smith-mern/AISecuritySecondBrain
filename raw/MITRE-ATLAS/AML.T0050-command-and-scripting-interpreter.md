# Command and Scripting Interpreter

**ID**: `AML.T0050`
**Object**: technique
**Tactics**: [[AML.TA0005-execution|Execution]]
**Maturity**: Demonstrated
**Platforms**: Enterprise
**ATT&CK**: [T1059](https://attack.mitre.org/techniques/T1059/)

**Description**: Adversaries may abuse command and script interpreters to execute commands, scripts, or binaries. These interfaces and languages provide ways of interacting with computer systems and are a common feature across many different platforms. Most systems come with some built-in command-line interface and scripting capabilities, for example, macOS and Linux distributions include some flavor of Unix Shell while Windows installations include the Windows Command Shell and PowerShell.

There are also cross-platform interpreters such as Python, as well as those commonly associated with client applications such as JavaScript and Visual Basic.

Adversaries may abuse these technologies in various ways as a means of executing arbitrary commands. Commands and scripts can be embedded in Initial Access payloads delivered to victims as lure documents or as secondary payloads downloaded from an existing C2. Adversaries may also execute commands through interactive terminals/shells, as well as utilize various Remote Services in order to achieve remote Execution.

## Seen in case studies

- [[AML.CS0050-openclaw-1-click-remote-code-execution|OpenClaw 1-Click Remote Code Execution]] — `AML.CS0050`
- [[AML.CS0052-llmsmith-rce-vulnerabilities-in-llm-integrated-applications|LLMSmith: RCE Vulnerabilities in LLM-Integrated Applications]] — `AML.CS0052`
- [[AML.CS0060-cross-site-scripting-via-prompt-manipulation-in-lenovo-ai-chatbot|Cross-Site Scripting via Prompt Manipulation in Lenovo AI Chatbot]] — `AML.CS0060`
- [[AML.CS0061-ai-in-the-middle-web-based-ai-services-as-c2-relays|AI in the Middle: Web-Based AI Services as C2 Relays]] — `AML.CS0061`
- [[AML.CS0062-rce-vulnerability-in-semantic-kernel-search-plugin|RCE Vulnerability in Semantic Kernel Search Plugin]] — `AML.CS0062`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
