# VirusTotal Poisoning

**ID**: `AML.CS0002`
**Object**: case study
**Type**: Incident
**Actor**: Unknown
**Target**: VirusTotal
**Date**: 2020-01-01

**Summary**: McAfee Advanced Threat Research noticed an increase in reports of a certain ransomware family that was out of the ordinary. Case investigation revealed that many samples of that particular ransomware family were submitted through a popular virus-sharing platform within a short amount of time. Further investigation revealed that based on string similarity the samples were all equivalent, and based on code similarity they were between 98 and 74 percent similar. Interestingly enough, the compile time was the same for all the samples. After more digging, researchers discovered that someone used 'metame' a metamorphic code manipulating tool to manipulate the original file towards mutant variants. The variants would not always be executable, but are still classified as the same ransomware family.

## Attack procedure

S00 — **Resource Development** → [[AML.T0016.000-adversarial-ai-attack-implementations|Adversarial AI Attack Implementations]]

    The actor obtained [metame](https://github.com/a0rtega/metame), a simple metamorphic code engine for arbitrary executables.

S01 — **AI Attack Staging** → [[AML.T0043-craft-adversarial-data|Craft Adversarial Data]]

    The actor used a malware sample from a prevalent ransomware family as a start to create "mutant" variants.

S02 — **Initial Access** → [[AML.T0010.002-data|Data]]

    The actor uploaded "mutant" samples to the platform.

S03 — **Persistence** → [[AML.T0020-poison-training-data|Poison Training Data]]

    Several vendors started to classify the files as the ransomware family even though most of them won't run.
The "mutant" samples poisoned the dataset the ML model(s) use to identify and classify this ransomware family.

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
