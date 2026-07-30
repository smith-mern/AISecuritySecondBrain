# Malicious Package

**ID**: `AML.T0011.001`
**Object**: sub-technique
**Parent**: [[AML.T0011-user-execution|User Execution]]
**Tactics**: [[AML.TA0005-execution|Execution]]
**Maturity**: Realized
**Platforms**: Enterprise

**Description**: Adversaries may develop malicious software packages that when imported by a user have a deleterious effect.
Malicious packages may behave as expected to the user. They may be introduced via [AI Supply Chain Compromise](/techniques/AML.T0010). They may not present as obviously malicious to the user and may appear to be useful for an AI-related task.

## Mitigations

- [[AML.M0011-restrict-library-loading|Restrict Library Loading]] — Restricting packages from loading external libraries can limit their ability to execute malicious code.
- [[AML.M0013-code-signing|Code Signing]] — Code signing provides a guarantee that the software package has not been manipulated after signing took place.
- [[AML.M0016-vulnerability-scanning|Vulnerability Scanning]] — Vulnerability scanning can help identify malicious packages and prevent user execution.
- [[AML.M0018-user-training|User Training]] — Train users to identify attempts of manipulation to prevent them from running unsafe code from external packages.
- [[AML.M0023-ai-bill-of-materials|AI Bill of Materials]] — An AI BOM can help users identify untrustworthy software dependencies.

## Seen in case studies

- [[AML.CS0022-chatgpt-package-hallucination|ChatGPT Package Hallucination]] — `AML.CS0022`
- [[AML.CS0047-code-to-deploy-destructive-ai-agent-discovered-in-amazon-q-vs-code-extension|Code to Deploy Destructive AI Agent Discovered in Amazon Q VS Code Extension]] — `AML.CS0047`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
