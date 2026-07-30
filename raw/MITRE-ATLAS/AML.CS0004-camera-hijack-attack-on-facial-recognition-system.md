# Camera Hijack Attack on Facial Recognition System

**ID**: `AML.CS0004`
**Object**: case study
**Type**: Incident
**Actor**: Two individuals
**Target**: Shanghai government tax office's facial recognition service
**Date**: 2020-01-01

**Summary**: This type of camera hijack attack can evade the traditional live facial recognition authentication model and enable access to privileged systems and victim impersonation.

Two individuals in China used this attack to gain access to the local government's tax system. They created a fake shell company and sent invoices via tax system to supposed clients. The individuals started this scheme in 2018 and were able to fraudulently collect $77 million.

## Attack procedure

S00 — **Reconnaissance** → [[AML.T0087-gather-victim-identity-information|Gather Victim Identity Information]]

    The attackers collected user identity information and high-definition face photos from an online black market.

S01 — **Resource Development** → [[AML.T0021-establish-accounts|Establish Accounts]]

    The attackers used the victim identity information to register new accounts in the tax system.

S02 — **Resource Development** → [[AML.T0008.001-consumer-hardware|Consumer Hardware]]

    The attackers bought customized low-end mobile phones.

S03 — **Resource Development** → [[AML.T0016.001-software-tools|Software Tools]]

    The attackers obtained customized Android ROMs and a virtual camera application.

S04 — **Resource Development** → [[AML.T0016.000-adversarial-ai-attack-implementations|Adversarial AI Attack Implementations]]

    The attackers obtained software that turns static photos into videos, adding realistic effects such as blinking eyes.

S05 — **AI Model Access** → [[AML.T0047-ai-enabled-product-or-service|AI-Enabled Product or Service]]

    The attackers used the virtual camera app to present the generated video to the ML-based facial recognition service used for user verification.

S06 — **Initial Access** → [[AML.T0015-evade-ai-model|Evade AI Model]]

    The attackers successfully evaded the face recognition system. This allowed the attackers to impersonate the victim and verify their identity in the tax system.

S07 — **Impact** → [[AML.T0048.000-financial-harm|Financial Harm]]

    The attackers used their privileged access to the tax system to send invoices to supposed clients and further their fraud scheme.


## References

- [Faces are the next target for fraudsters](https://www.wsj.com/articles/faces-are-the-next-target-for-fraudsters-11625662828)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
