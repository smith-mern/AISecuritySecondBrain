# ProKYC: Deepfake Tool for Account Fraud Attacks

**ID**: `AML.CS0034`
**Object**: case study
**Type**: Incident
**Actor**: ProKYC, cybercriminal group
**Target**: KYC verification services
**Date**: 2024-10-09

**Summary**: Cato CTRL security researchers have identified ProKYC, a deepfake tool being sold to cybercriminals as a method to bypass Know Your Customer (KYC) verification on financial service applications such as cryptocurrency exchanges. ProKYC can create fake identity documents and generate deepfake selfie videos, two key pieces of biometric data used during KYC verification. The tool helps cybercriminals defeat facial recognition and liveness checks to create fraudulent accounts.

The procedure below describes how a bad actor could use ProKYC's service to bypass KYC verification.

## Attack procedure

S00 — **Reconnaissance** → [[AML.T0087-gather-victim-identity-information|Gather Victim Identity Information]]

    The bad actor collected user identity information.

S01 — **Resource Development** → [[AML.T0016.002-generative-ai|Generative AI]]

    The bad actor paid for the ProKYC tool, created a fake identity document, generated a deepfake selfie video, and replaced a live camera feed with the deepfake video.

S02 — **AI Attack Staging** → [[AML.T0088-generate-deepfakes|Generate Deepfakes]]

    The bad actor used a mixture of real PII and falsified details with the ProKYC tool to generate a deepfaked identity document.

S03 — **AI Attack Staging** → [[AML.T0088-generate-deepfakes|Generate Deepfakes]]

    The bad actor used ProKYC tool to generate a deepfake selfie video with the same face as the identity document designed to bypass liveness checks.

S04 — **Resource Development** → [[AML.T0021-establish-accounts|Establish Accounts]]

    The bad actor used the victim information to register an account with a financial services application, such as a cryptocurrency exchange.

S05 — **AI Model Access** → [[AML.T0047-ai-enabled-product-or-service|AI-Enabled Product or Service]]

    During identity verification, the financial services application used facial recognition and liveness detection to analyze live video from the user's camera.

S06 — **Initial Access** → [[AML.T0015-evade-ai-model|Evade AI Model]]

    The bad actor used ProKYC to replace the camera feed with the deepfake selfie video. This successfully evaded the KYC verification and allowed the bad actor to authenticate themselves under the false identity.

S07 — **Defense Evasion** → [[AML.T0073-impersonation|Impersonation]]

    With an authenticated account under the victim's identity, the bad actor successfully impersonated the victim and evaded detection.

S08 — **Impact** → [[AML.T0048.000-financial-harm|Financial Harm]]

    The bad actor used this access to cause financial harm to the victim.


## References

- [AIID Incident 819: ProKYC Tool Allegedly Facilitates Deepfake-Based Account Fraud on Cryptocurrency Exchanges](https://incidentdatabase.ai/cite/819/)
- [Cato CTRL Threat Research: ProKYC - Deepfake Tool for Account Fraud Attacks](https://www.catonetworks.com/blog/prokyc-selling-deepfake-tool-for-account-fraud-attacks/)
- [ProKYC: Synthetic Identity Fraud as a Service](https://idscan.net/blog/prokyc-synthetic-identity-fraud/)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
