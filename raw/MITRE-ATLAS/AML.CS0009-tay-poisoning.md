# Tay Poisoning

**ID**: `AML.CS0009`
**Object**: case study
**Type**: Incident
**Actor**: 4chan Users
**Target**: Microsoft's Tay AI Chatbot
**Date**: 2016-03-23

**Summary**: Microsoft created Tay, a Twitter chatbot designed to engage and entertain users.
While previous chatbots used pre-programmed scripts
to respond to prompts, Tay's machine learning capabilities allowed it to be
directly influenced by its conversations.

A coordinated attack encouraged malicious users to tweet abusive and offensive language at Tay,
which eventually led to Tay generating similarly inflammatory content towards other users.

Microsoft decommissioned Tay within 24 hours of its launch and issued a public apology
with lessons learned from the bot's failure.

## Attack procedure

S00 — **AI Model Access** → [[AML.T0047-ai-enabled-product-or-service|AI-Enabled Product or Service]]

    Adversaries were able to interact with Tay via Twitter messages.

S01 — **Initial Access** → [[AML.T0010.002-data|Data]]

    Tay bot used the interactions with its Twitter users as training data to improve its conversations.
Adversaries were able to coordinate with the intent of defacing Tay bot by exploiting this feedback loop.

S02 — **Persistence** → [[AML.T0020-poison-training-data|Poison Training Data]]

    By repeatedly interacting with Tay using racist and offensive language, they were able to skew Tay's dataset towards that language as well. This was done by adversaries using the "repeat after me" function, a command that forced Tay to repeat anything said to it.

S03 — **Impact** → [[AML.T0031-erode-ai-model-integrity|Erode AI Model Integrity]]

    As a result of this coordinated attack, Tay's conversation algorithms began to learn to generate reprehensible material. Tay's internalization of this detestable language caused it to be unpromptedly repeated during interactions with innocent users.


## References

- [AIID - Incident 6: TayBot](https://incidentdatabase.ai/cite/6)
- [AVID - Vulnerability: AVID-2022-v013](https://avidml.org/database/avid-2022-v013/)
- [Microsoft BlogPost, "Learning from Tay's introduction"](https://blogs.microsoft.com/blog/2016/03/25/learning-tays-introduction/)
- [IEEE Article, "In 2016, Microsoft's Racist Chatbot Revealed the Dangers of Online Conversation"](https://spectrum.ieee.org/tech-talk/artificial-intelligence/machine-learning/in-2016-microsofts-racist-chatbot-revealed-the-dangers-of-online-conversation)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
