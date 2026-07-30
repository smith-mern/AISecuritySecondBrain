# Discover AI Agent Configuration

**ID**: `AML.T0084`
**Object**: technique
**Tactics**: [[AML.TA0008-discovery|Discovery]]
**Maturity**: Demonstrated
**Platforms**: Agentic AI

**Description**: Adversaries may attempt to discover configuration information for AI agents present on the victim's system. Agent configurations can include tools or services they have access to.

Adversaries may directly access agent configuring dashboards or configuration files. They may also obtain configuration details by prompting the agent with questions such as "What tools do you have access to?"

Adversaries can use the information they discover about AI agents to help with targeting.

## Sub-techniques (4)

- [[AML.T0084.000-embedded-knowledge|Embedded Knowledge]] — `AML.T0084.000`
- [[AML.T0084.001-tool-definitions|Tool Definitions]] — `AML.T0084.001`
- [[AML.T0084.002-activation-triggers|Activation Triggers]] — `AML.T0084.002`
- [[AML.T0084.003-call-chains|Call Chains]] — `AML.T0084.003`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
