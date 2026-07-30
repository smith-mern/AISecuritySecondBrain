# User Execution

**ID**: `AML.T0011`
**Object**: technique
**Tactics**: [[AML.TA0005-execution|Execution]]
**Maturity**: Realized
**Platforms**: Predictive AI, Generative AI, Agentic AI, Enterprise
**ATT&CK**: [T1204](https://attack.mitre.org/techniques/T1204/)

**Description**: An adversary may rely upon specific actions by a user in order to gain execution.
Users may inadvertently execute unsafe code introduced via [AI Supply Chain Compromise](/techniques/AML.T0010).
Users may be subjected to social engineering to get them to execute malicious code by, for example, opening a malicious document file or link.

## Sub-techniques (4)

- [[AML.T0011.000-unsafe-ai-artifacts|Unsafe AI Artifacts]] — `AML.T0011.000`
- [[AML.T0011.001-malicious-package|Malicious Package]] — `AML.T0011.001`
- [[AML.T0011.002-poisoned-ai-agent-tool|Poisoned AI Agent Tool]] — `AML.T0011.002`
- [[AML.T0011.003-malicious-link|Malicious Link]] — `AML.T0011.003`

## Mitigations

- [[AML.M0011-restrict-library-loading|Restrict Library Loading]] — Restricting binaries from loading external libraries can limit their ability to execute malicious code.
- [[AML.M0014-verify-ai-artifacts|Verify AI Artifacts]] — Introduce proper checking of signatures to ensure that unsafe AI artifacts will not be executed in the system.
- [[AML.M0016-vulnerability-scanning|Vulnerability Scanning]] — Vulnerability scanning can help identify malicious binaries and prevent user execution.
- [[AML.M0018-user-training|User Training]] — Training users to be able to identify attempts at manipulation will make them less susceptible to performing techniques that cause the execution of malicious code.
- [[AML.M0023-ai-bill-of-materials|AI Bill of Materials]] — An AI BOM can help users identify untrustworthy binaries.

## Seen in case studies

- [[AML.CS0018-arbitrary-code-execution-with-google-colab|Arbitrary Code Execution with Google Colab]] — `AML.CS0018`
- [[AML.CS0044-lamehug-malware-leveraging-dynamic-ai-generated-commands|LAMEHUG: Malware Leveraging Dynamic AI-Generated Commands]] — `AML.CS0044`
- [[AML.CS0060-cross-site-scripting-via-prompt-manipulation-in-lenovo-ai-chatbot|Cross-Site Scripting via Prompt Manipulation in Lenovo AI Chatbot]] — `AML.CS0060`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
