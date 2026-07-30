# Evade AI Model

**ID**: `AML.T0015`
**Object**: technique
**Tactics**: [[AML.TA0004-initial-access|Initial Access]], [[AML.TA0007-defense-evasion|Defense Evasion]], [[AML.TA0011-impact|Impact]]
**Maturity**: Realized
**Platforms**: Predictive AI

**Description**: Adversaries can [Craft Adversarial Data](/techniques/AML.T0043) that prevents an AI model from correctly identifying the contents of the data or [Generate Deepfakes](/techniques/AML.T0088) that fools an AI model expecting authentic data.

This technique can be used to evade a downstream task where AI is utilized. The adversary may evade AI-based virus/malware detection or network scanning towards the goal of a traditional cyber attack. AI model evasion through deepfake generation may also provide initial access to systems that use AI-based biometric authentication.

## Mitigations

- [[AML.M0003-model-hardening|Model Hardening]] — Hardened models are more difficult to evade.
- [[AML.M0006-use-ensemble-methods|Use Ensemble Methods]] — Using multiple different models increases robustness to attack.
- [[AML.M0009-use-multi-modal-sensors|Use Multi-Modal Sensors]] — Using a variety of sensors can make it more difficult for an attacker to compromise and produce malicious results.
- [[AML.M0010-input-restoration|Input Restoration]] — Preprocessing model inputs can prevent malicious data from going through the machine learning pipeline.
- [[AML.M0015-adversarial-input-detection|Adversarial Input Detection]] — Prevent an attacker from introducing adversarial data into the system.
- [[AML.M0034-deepfake-detection|Deepfake Detection]] — Deepfake detection can be used to identify and block generated content.

## Seen in case studies

- [[AML.CS0000-evasion-of-deep-learning-detector-for-malware-cc-traffic|Evasion of Deep Learning Detector for Malware C&C Traffic]] — `AML.CS0000`
- [[AML.CS0001-botnet-domain-generation-algorithm-dga-detection-evasion|Botnet Domain Generation Algorithm (DGA) Detection Evasion]] — `AML.CS0001`
- [[AML.CS0003-bypassing-cylances-ai-malware-detection|Bypassing Cylance's AI Malware Detection]] — `AML.CS0003`
- [[AML.CS0004-camera-hijack-attack-on-facial-recognition-system|Camera Hijack Attack on Facial Recognition System]] — `AML.CS0004`
- [[AML.CS0005-attack-on-machine-translation-services|Attack on Machine Translation Services]] — `AML.CS0005`
- [[AML.CS0008-proofpoint-evasion|ProofPoint Evasion]] — `AML.CS0008`
- [[AML.CS0010-microsoft-azure-service-disruption|Microsoft Azure Service Disruption]] — `AML.CS0010`
- [[AML.CS0011-microsoft-edge-ai-evasion|Microsoft Edge AI Evasion]] — `AML.CS0011`
- [[AML.CS0012-face-identification-system-evasion-via-physical-countermeasures|Face Identification System Evasion via Physical Countermeasures]] — `AML.CS0012`
- [[AML.CS0013-backdoor-attack-on-deep-learning-models-in-mobile-apps|Backdoor Attack on Deep Learning Models in Mobile Apps]] — `AML.CS0013`
- [[AML.CS0014-confusing-antimalware-neural-networks|Confusing Antimalware Neural Networks]] — `AML.CS0014`
- [[AML.CS0017-bypassing-idme-identity-verification|Bypassing ID.me Identity Verification]] — `AML.CS0017`
- [[AML.CS0028-ai-model-tampering-via-supply-chain-attack|AI Model Tampering via Supply Chain Attack]] — `AML.CS0028`
- [[AML.CS0032-attempted-evasion-of-ml-phishing-webpage-detection-system|Attempted Evasion of ML Phishing Webpage Detection System]] — `AML.CS0032`
- [[AML.CS0033-live-deepfake-image-injection-to-evade-mobile-kyc-verification|Live Deepfake Image Injection to Evade Mobile KYC Verification]] — `AML.CS0033`
- [[AML.CS0034-prokyc-deepfake-tool-for-account-fraud-attacks|ProKYC: Deepfake Tool for Account Fraud Attacks]] — `AML.CS0034`
- [[AML.CS0043-malware-prototype-with-embedded-prompt-injection|Malware Prototype with Embedded Prompt Injection]] — `AML.CS0043`
- [[AML.CS0058-google-photos-ai-model-extraction|Google Photos AI Model Extraction]] — `AML.CS0058`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
