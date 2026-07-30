# Deepfake-Assisted Phishing

**ID**: `AML.T0052.001`
**Object**: sub-technique
**Parent**: [[AML.T0052-phishing|Phishing]]
**Tactics**: [[AML.TA0004-initial-access|Initial Access]], [[AML.TA0015-lateral-movement|Lateral Movement]]
**Maturity**: Feasible
**Platforms**: Enterprise

**Description**: Adversaries may use deepfakes (AI-generated synthetic images, audio, or video) in phishing campaigns to impersonate trusted individuals, executives, or organizations. These attacks exploit human trust by presenting fraudulent voice or video communications as legitimate, enabling adversaries to manipulate targets into disclosing credentials, transferring funds, or granting access to systems.

Voice deepfakes (AI-cloned voices) are used in vishing [vishing] (voice phishing) attacks over telephone or VoIP. Adversaries can clone a target's voice using a few seconds [valle] of publicly available audio from speeches, earnings calls, podcasts, or social media [voice]. These cloned voices are then used in pre-recorded voicemail messages or live phone calls. Video deepfakes can impersonate a trusted individual's face and voice. Adversaries use publicly available video from company meetings, earnings calls, or social media to create convincing AI-generated video of target individuals. They are used in live video conference calls or recorded video messages. AI-generated content has advanced to the point that it is often difficult to identify as synthetic [fbi].

Adversaries may first perform [Obtain Capabilities](/techniques/AML.T0016): [Generative AI](/techniques/AML.T0016.002) followed by [Generate Deepfakes](/techniques/AML.T0088) in preparation for their [Phishing](/techniques/AML.T0052) campaign. Deepfake phishing campaigns often utilize other communication channels (such as email, SMS, or instant messaging) for layered social engineering attacks [aiid839].

These attacks span a wide range of victims and attack types, demonstrating the breadth of deepfake-enabled fraud. Adversaries have conducted extensive deepfake-assisted phishing campaigns against the individuals, including targeted scams [aiid564] [oecd1] [aiid1280] [aiid1285], as well as large-scale credential harvesting campaigns targeting billions of users [aiid839] [aiid941]. Adversaries have used deepfakes to impersonate executives [aiid1100], causing business entities to suffer significant financial losses from [aiid634] [aiid147]. There are also reports of government officials being targeted in widespread campaigns [fbi] [aiid927].

The attacks span communication channels including voice deepfakes for vishing [aiid567] and video deepfakes in conference calls [aiid634], as well as multi-channel campaigns combining phone, email, and messaging platforms [aiid839].

## Mitigations

- [[AML.M0018-user-training|User Training]] — Train users on deepfake threats, including how to recognize synthetic voice, video, and text. Recommend verification through independent channels (e.g. known call-back number) before processing sensitive requests or providing sensitive information via voice or video calls.
- [[AML.M0034-deepfake-detection|Deepfake Detection]] — Deploy technical controls to detect and block synthetic audio and video. This includes AI-based analysis tools that examine media for artifacts indicative deepfakes.

## References

- [AI Incident Database - LastPass CEO Voice Deepfake Attempt](https://incidentdatabase.ai/cite/1100/)
- [Reported Use of AI Voice and Identity Manipulation in the 'Phantom Hacker' Fraud Scheme](https://incidentdatabase.ai/cite/1280/)
- [Purportedly AI-Generated Jason Momoa Deepfake Used in Romance Scam](https://incidentdatabase.ai/cite/1285/)
- [Reported AI-Cloned Voice Used to Deceive Hong Kong Bank Manager in Purported $35 Million Fraud Scheme](https://incidentdatabase.ai/cite/147/)
- [Voice deepfake targets bank in failed transfer scam](https://incidentdatabase.ai/cite/564/)
- [Deepfake Voice Exploit Compromises Retool's Cloud Services](https://incidentdatabase.ai/cite/567/)
- [Alleged Deepfake CFO Scam Reportedly Costs Multinational Engineering Firm Arup $25 Million](https://incidentdatabase.ai/cite/634/)
- [Purportedly AI-Driven Phishing Scam Uses Spoofed Google Call to Attempt Gmail Breach](https://incidentdatabase.ai/cite/839/)
- [Italian Defense Minister Voice Clone](https://incidentdatabase.ai/cite/927/)
- [AI-Driven Phishing Scam Uses Deepfake Robocalls to Target Gmail Users](https://incidentdatabase.ai/cite/941/)
- [FBI Public Service Advisory: Scammers are deepfaking voices of senior US government officials](https://www.ic3.gov/PSA/2025/PSA250515/)
- [AI-Generated Voice Used in Scam Targeting Drica Moraes' Contacts](https://oecd.ai/en/incidents/2026-04-06-ca7a)
- [VALL-E Family: Neural codec language models for speech synthesis](https://www.microsoft.com/en-us/research/project/vall-e-x/)
- [Vishing - Social-Engineer Framework](https://www.social-engineer.org/framework/attack-vectors/vishing/)
- [AI-powered voice spoofing: Understanding and defending against vishing attacks](https://cloud.google.com/blog/topics/threat-intelligence/ai-powered-voice-spoofing-vishing-attacks)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
