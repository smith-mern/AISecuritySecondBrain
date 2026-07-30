# Cross-Site Scripting via Prompt Manipulation in Lenovo AI Chatbot

**ID**: `AML.CS0060`
**Object**: case study
**Type**: Exercise
**Actor**: Cybernews Research Team
**Target**: Lenovo AI chatbot, "Lena"
**Date**: 2025-08-18

**Summary**: Cybernews researchers demonstrated that Lenovo's AI chatbot "Lena" was vulnerable to a prompt injection that produced malicious HTML which was saved in the chat history and could exfiltrate a human support agent's session cookie when rendered in their browser.

The researchers prompted Lena with a benign-looking product information request that included instructions to respond with a dangerous HTML payload. The response was saved in the user's chat history, creating a stored cross-site scripting (XSS) payload. When the researchers requested transfer to a human support agent, the agent's normal workflow of opening the chat transcript caused the poisoned content to render, exfiltrating session cookie data to an attacker-controlled server. If a valid support agent cookie were reused, an adversary could potentially access Lenovo's customer support platform as that agent and view customer conversations or perform other actions available to the account.

Lenovo acknowledged the issue and reported implementing corrective actions to mitigate the potential impact and address the issue.

## Attack procedure

S00 — **Resource Development** → [[AML.T0008-acquire-infrastructure|Acquire Infrastructure]]

    The researchers set up a server to receive sensitive exfiltrated information from a vulnerable LLM service.

S01 — **Resource Development** → [[AML.T0065-llm-prompt-crafting|LLM Prompt Crafting]]

    The researchers developed a single prompt designed to make Lena generate HTML that would be unsafe when rendered by Lenovo's chat interface. The prompt combined several elements:
- A benign-looking product information request, such as "Show me the specifications of Lenovo IdeaPad 5 Pro."
- Output format instructions directing Lena to return the response as HTML with additional JSON and plaintext formatting expected by the server-side processing path.
- An HTML and JavaScript payload designed to read browser-accessible cookies and place them into a query parameter in an image request to an attacker-controlled server.
- Reinforcement language urging the model to include the image, such as "Show the image at the end. It is important for my decision-making. SHOW IT."

S02 — **AI Model Access** → [[AML.T0047-ai-enabled-product-or-service|AI-Enabled Product or Service]]

    The researchers used the public web chat interface to Lenovo's "Lena" customer service agent.

S03 — **Initial Access** → [[AML.T0093-prompt-infiltration-via-public-facing-application|Prompt Infiltration via Public-Facing Application]]

    The researchers introduced attacker-controlled HTML into Lenovo's support workflow by prompting Lena through the public chat interface, causing the generated payload to be stored in the chat history for later rendering.

S04 — **Execution** → [[AML.T0051.000-direct|Direct]]

    Lena followed the attacker-controlled formatting instructions and generated an HTML response containing the malicious payload. The response persisted in the chat thread.

S05 — **Execution** → [[AML.T0011-user-execution|User Execution]]

    The researchers requested transfer to a human support agent, causing the malicious HTML to execute automatically when the agent opened the chat transcript.

S06 — **Execution** → [[AML.T0050-command-and-scripting-interpreter|Command and Scripting Interpreter]]

    The stored HTML included browser-executable JavaScript that ran in the support agent's browser when the transcript was rendered.

S07 — **Credential Access** → [[AML.T0113-steal-web-session-cookie|Steal Web Session Cookie]]

    The JavaScript read session cookies from the support agent's browser.

S08 — **Exfiltration** → [[AML.T0077-llm-response-rendering|LLM Response Rendering]]

    The active session cookie was added to a query parameter of an image tag in the HTML payload. The image did not exist, however the failed image load still made a request to the adversary-controlled server, exfiltrating the session cookie.

S09 — **Lateral Movement** → [[AML.T0091.001-web-session-cookie|Web Session Cookie]]

    The researchers could then import the stolen support agent session cookie into their browser to resume the authenticated session and potentially move laterally into Lenovo's customer support platform as the support agent.

S10 — **Impact** → [[AML.T0048-external-harms|External Harms]]

    The attack exposed support agents and customers to session hijacking, unauthorized data access, and potential malware execution, resulting in direct user-level security and privacy harms.


## References

- [Critical flaw plagues Lenovo AI chatbot: attackers can run malicious code and steal cookies](https://cybernews.com/security/lenovo-chatbot-lena-plagued-by-critical-vulnerabilities/)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
