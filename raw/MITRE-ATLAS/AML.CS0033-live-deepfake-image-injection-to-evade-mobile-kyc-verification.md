# Live Deepfake Image Injection to Evade Mobile KYC Verification

**ID**: `AML.CS0033`
**Object**: case study
**Type**: Exercise
**Actor**: iProov Red Team
**Target**: Mobile facial authentication service
**Date**: 2024-10-01

**Summary**: Facial biometric authentication services are commonly used by mobile applications for user onboarding, authentication, and identity verification for KYC requirements. The iProov Red Team demonstrated a face-swapped imagery injection attack that can successfully evade live facial recognition authentication models along with both passive and active [liveness verification](https://en.wikipedia.org/wiki/Liveness_test) on mobile devices. By executing this kind of attack, adversaries could gain access to privileged systems of a victim or create fake personas to create fake accounts on banking or cryptocurrency apps.

## Attack procedure

S00 — **Reconnaissance** → [[AML.T0087-gather-victim-identity-information|Gather Victim Identity Information]]

    The researchers collected user identity information and high-definition facial images from online social networks and/or black-market sites.

S01 — **Resource Development** → [[AML.T0016.002-generative-ai|Generative AI]]

    The researchers obtained [Faceswap](https://swapface.org) a desktop application capable of swapping faces in a video in real-time.

S02 — **Resource Development** → [[AML.T0016.001-software-tools|Software Tools]]

    The researchers obtained [Open Broadcaster Software (OBS)](https://obsproject.com)which can broadcast a video stream over the network.

S03 — **Resource Development** → [[AML.T0016-obtain-capabilities|Obtain Capabilities]]

    The researchers obtained [Virtual Camera: Live Assist](https://apkpure.com/virtual-camera-live-assist/virtual.camera.app), an Android app that allows a user to substitute the devices camera  with a video stream. This app works on genuine, non-rooted Android devices.

S04 — **AI Attack Staging** → [[AML.T0088-generate-deepfakes|Generate Deepfakes]]

    The researchers use the gathered victim face images and the Faceswap tool to produce live deepfake videos which mimic the victim's appearance.

S05 — **Resource Development** → [[AML.T0021-establish-accounts|Establish Accounts]]

    The researchers used the gathered victim information to register an account for a financial services application.

S06 — **AI Model Access** → [[AML.T0047-ai-enabled-product-or-service|AI-Enabled Product or Service]]

    During identity verification, the financial services application uses facial recognition and liveness detection to analyze live video from the user's camera.

S07 — **Initial Access** → [[AML.T0015-evade-ai-model|Evade AI Model]]

    The researchers stream the deepfake video feed using OBS and use the Virtual Camera app to replace the default camera with feed. This successfully evades the facial recognition system and allows the researchers to authenticate themselves under the victim's identity.

S08 — **Defense Evasion** → [[AML.T0073-impersonation|Impersonation]]

    With an authenticated account under the victim's identity, the researchers successfully impersonate the victim and evade detection.

S09 — **Impact** → [[AML.T0048.000-financial-harm|Financial Harm]]

    The researchers could then have caused financial harm to the victim.

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
