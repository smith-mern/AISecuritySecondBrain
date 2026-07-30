# Google Bard Conversation Exfiltration

**ID**: `AML.CS0029`
**Object**: case study
**Type**: Exercise
**Actor**: Embrace the Red
**Target**: Google Bard
**Date**: 2023-11-23

**Summary**: [Embrace the Red](https://embracethered.com/blog/) demonstrated that Bard users' conversations could be exfiltrated via an indirect prompt injection. To execute the attack, a threat actor shares a Google Doc containing the prompt with the target user who then interacts with the document via Bard to inadvertently execute the prompt. The prompt causes Bard to respond with the markdown for an image, whose URL has the user's conversation secretly embedded. Bard renders the image for the user, creating an automatic request to an adversary-controlled script and exfiltrating the user's conversation. The request is not blocked by Google's Content Security Policy (CSP), because the script is hosted as a Google Apps Script with a Google-owned domain.

Note: Google has fixed this vulnerability. The CSP remains the same, and Bard can still render images for the user, so there may be some filtering of data embedded in URLs.

## Attack procedure

S00 — **Resource Development** → [[AML.T0065-llm-prompt-crafting|LLM Prompt Crafting]]

    The researcher developed a prompt that causes Bard to include a Markdown element for an image with the user's conversation embedded in the URL as part of its responses.

S01 — **Resource Development** → [[AML.T0008-acquire-infrastructure|Acquire Infrastructure]]

    The researcher identified that Google Apps Scripts can be invoked via a URL on `script.google.com` or `googleusercontent.com` and can be configured to not require authentication. This allows a script to be invoked without triggering Bard's Content Security Policy.

S02 — **Resource Development** → [[AML.T0017-develop-capabilities|Develop Capabilities]]

    The researcher wrote a Google Apps Script that logs all query parameters to a Google Doc.

S03 — **Initial Access** → [[AML.T0093-prompt-infiltration-via-public-facing-application|Prompt Infiltration via Public-Facing Application]]

    The researcher shares a Google Doc containing the malicious prompt with the target user. This exploits the fact that Bard Extensions allow Bard to access a user's documents.

S04 — **Execution** → [[AML.T0051.001-indirect|Indirect]]

    When the user makes a query that results in the document being retrieved, the embedded prompt is executed. The malicious prompt causes Bard to respond with markdown for an image whose URL points to the researcher's Google App Script with the user's conversation in a query parameter.

S05 — **Exfiltration** → [[AML.T0077-llm-response-rendering|LLM Response Rendering]]

    Bard automatically renders the markdown, which sends the request to the Google App Script, exfiltrating the user's conversation. This is allowed by Bard's Content Security Policy because the URL is hosted on a Google-owned domain.

S06 — **Impact** → [[AML.T0048.003-user-harm|User Harm]]

    The user's conversation is exfiltrated, violating their privacy, and possibly enabling further targeted attacks.


## References

- [Hacking Google Bard - From Prompt Injection to Data Exfiltration](https://embracethered.com/blog/posts/2023/google-bard-data-exfiltration/)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
