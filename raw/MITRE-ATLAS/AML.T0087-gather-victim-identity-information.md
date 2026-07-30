# Gather Victim Identity Information

**ID**: `AML.T0087`
**Object**: technique
**Tactics**: [[AML.TA0002-reconnaissance|Reconnaissance]]
**Maturity**: Realized
**Platforms**: Enterprise
**ATT&CK**: [T1589](https://attack.mitre.org/techniques/T1589/)

**Description**: Adversaries may gather information about the victim's identity that can be used during targeting. Information about identities may include a variety of details, including personal data (ex: employee names, email addresses, photos, etc.) as well as sensitive details such as credentials or multi-factor authentication (MFA) configurations.

Adversaries may gather this information in various ways, such as direct elicitation, [Search Victim-Owned Websites](/techniques/AML.T0003), or via leaked information on the black market.

Adversaries may use the gathered victim data to Create Deepfakes and impersonate them in a convincing manner. This may create opportunities for adversaries to [Establish Accounts](/techniques/AML.T0021) under the impersonated identity, or allow them to perform convincing [Phishing](/techniques/AML.T0052) attacks.

## Seen in case studies

- [[AML.CS0004-camera-hijack-attack-on-facial-recognition-system|Camera Hijack Attack on Facial Recognition System]] — `AML.CS0004`
- [[AML.CS0033-live-deepfake-image-injection-to-evade-mobile-kyc-verification|Live Deepfake Image Injection to Evade Mobile KYC Verification]] — `AML.CS0033`
- [[AML.CS0034-prokyc-deepfake-tool-for-account-fraud-attacks|ProKYC: Deepfake Tool for Account Fraud Attacks]] — `AML.CS0034`

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
