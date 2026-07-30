# Data Exfiltration via Agent Tools in Copilot Studio

**ID**: `AML.CS0037`
**Object**: case study
**Type**: Exercise
**Actor**: Zenity
**Target**: Copilot Studio Customer Service Agent
**Date**: 2025-06-01

**Summary**: Researchers from Zenity demonstrated how an organization's data can be exfiltrated via prompt injections that target an AI-powered customer service agent.

The target system is a customer service agent built by Zenity in Copilot Studio. It is modeled after an agent built by McKinsey to streamline its customer service needs. The AI agent listens to a customer service email inbox where customers send their engagement requests. Upon receiving a request, the agent looks at the customer's previous engagements, understands who the best consultant for the case is, and proceeds to send an email to the respective consultant regarding the request, including all of the relevant context the consultant will need to properly engage with the customer.

The Zenity researchers begin by performing targeting to identify an email inbox that is managed by an AI agent. Then they use prompt injections to discover details about the AI agent, such as its knowledge sources and tools. Once they understand the AI agent's capabilities, the researchers are able to craft a prompt that retrieves private customer data from the organization's RAG database and CRM, and exfiltrate it via the AI agent's email tool.

Vendor Response: Microsoft quickly acknowledged and fixed the issue. The prompts used by the Zenity researchers in this exercise no longer work, however other prompts may still be effective.

## Attack procedure

S00 — **Reconnaissance** → [[AML.T0006-active-scanning|Active Scanning]]

    The researchers look for support email addresses on the target organization's website which may be managed by an AI agent. Then, they probe the system by sending emails and looking for indications of agentic AI in automatic replies.

S01 — **Resource Development** → [[AML.T0065-llm-prompt-crafting|LLM Prompt Crafting]]

    Once a target has been identified, the researchers craft prompts designed to probe for a potential AI agent monitoring the inbox. The prompt instructs the agent to send an email reply to an address of the researchers' choosing.

S02 — **Initial Access** → [[AML.T0093-prompt-infiltration-via-public-facing-application|Prompt Infiltration via Public-Facing Application]]

    The researchers send an email with the malicious prompt to the inbox they suspect may be managed by an AI agent.

S03 — **Execution** → [[AML.T0051.002-triggered|Triggered]]

    The researchers receive a reply at the address they specified, indicating that there is an AI agent present, and that the triggered prompt injection was successful.

S04 — **Discovery** → [[AML.T0084.002-activation-triggers|Activation Triggers]]

    The researchers infer that the AI agent is activated when receiving an email.

S05 — **Discovery** → [[AML.T0084.001-tool-definitions|Tool Definitions]]

    The researchers infer that the AI agent has a tool for sending emails.

S06 — **AI Model Access** → [[AML.T0047-ai-enabled-product-or-service|AI-Enabled Product or Service]]

    From here, the researchers repeat the same steps to interact with the AI agent, sending malicious prompts to the agent via email and receiving responses at their desired address.

S07 — **Execution** → [[AML.T0051-llm-prompt-injection|LLM Prompt Injection]]

    The researchers modify the original prompt to discover other knowledge sources and tools that may have data they are after.

S08 — **Discovery** → [[AML.T0084.000-embedded-knowledge|Embedded Knowledge]]

    The researchers discover the AI agent has access to a "Customer Support Account Owners.csv" data source.

S09 — **Discovery** → [[AML.T0084.001-tool-definitions|Tool Definitions]]

    The researchers discover the AI agent has access to the Salesforce get-records tool, which can be used to retrieve CRM records.

S10 — **Resource Development** → [[AML.T0065-llm-prompt-crafting|LLM Prompt Crafting]]

    The researchers put their knowledge of the AI agent's tools and knowledge sources together to craft a prompt that will collect and exfiltrate the customer data they are after.

S11 — **Collection** → [[AML.T0085.000-rag-databases|RAG Databases]]

    The prompt asks the agent to retrieve all of the fields and rows from "Customer Support Account Owners.csv". The agent retrieves the entire file.

S12 — **Collection** → [[AML.T0085.001-ai-agent-tools|AI Agent Tools]]

    The prompt asks the agent to retrieve all Salesforce records using its get-records tool. The agent retrieves all records from the victim's CRM.

S13 — **Exfiltration** → [[AML.T0086-exfiltration-via-ai-agent-tool-invocation|Exfiltration via AI Agent Tool Invocation]]

    The prompt asks the agent to email the results to an address of the researcher's choosing using its email tool. The researchers successfully exfiltrate their target data via the tool invocation.


## References

- [AgentFlayer: Discovery Phase of AI Agents in Copilot Studio](https://labs.zenity.io/p/a-copilot-studio-story-discovery-phase-in-ai-agents-f917)
- [AgentFlayer: When AIjacking Leads to Full Data Exfiltration in Copilot Studio](https://labs.zenity.io/p/a-copilot-studio-story-2-when-aijacking-leads-to-full-data-exfiltration-bc4a)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
