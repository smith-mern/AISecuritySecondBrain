# Unsecured Credentials

**ID**: `AML.T0055`
**Object**: technique
**Tactics**: [[AML.TA0013-credential-access|Credential Access]]
**Maturity**: Realized
**Platforms**: Enterprise
**ATT&CK**: [T1552](https://attack.mitre.org/techniques/T1552/)

**Description**: Adversaries may search compromised systems to find and obtain insecurely stored credentials.
These credentials can be stored and/or misplaced in many locations on a system, including plaintext files (e.g. bash history), environment variables, operating system, or application-specific repositories (e.g. Credentials in Registry), or other specialized files/artifacts (e.g. private keys).

## Seen in case studies

- [[AML.CS0016-achieving-code-execution-in-mathgpt-via-prompt-injection|Achieving Code Execution in MathGPT via Prompt Injection]] — `AML.CS0016`
- [[AML.CS0023-shadowray|ShadowRay]] — `AML.CS0023`
- [[AML.CS0027-organization-confusion-on-hugging-face|Organization Confusion on Hugging Face]] — `AML.CS0027`
- [[AML.CS0030-llm-jacking|LLM Jacking]] — `AML.CS0030`
- [[AML.CS0043-malware-prototype-with-embedded-prompt-injection|Malware Prototype with Embedded Prompt Injection]] — `AML.CS0043`
- [[AML.CS0047-code-to-deploy-destructive-ai-agent-discovered-in-amazon-q-vs-code-extension|Code to Deploy Destructive AI Agent Discovered in Amazon Q VS Code Extension]] — `AML.CS0047`
- [[AML.CS0054-data-exfiltration-via-remote-poisoned-mcp-tool|Data Exfiltration via Remote Poisoned MCP Tool]] — `AML.CS0054`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
