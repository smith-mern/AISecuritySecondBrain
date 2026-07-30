# Organization Confusion on Hugging Face

**ID**: `AML.CS0027`
**Object**: case study
**Type**: Exercise
**Actor**: threlfall_hax
**Target**: Hugging Face users
**Date**: 2023-08-23

**Summary**: [threlfall_hax](https://5stars217.github.io/), a security researcher, created organization accounts on Hugging Face, a public model repository, that impersonated real organizations. These false Hugging Face organization accounts looked legitimate so individuals from the impersonated organizations requested to join, believing the accounts to be an official site for employees to share models. This gave the researcher full access to any AI models uploaded by the employees, including the ability to replace models with malicious versions. The researcher demonstrated that they could embed malware into an AI model that provided them access to the victim organization's environment. From there, threat actors could execute a range of damaging attacks such as intellectual property theft or poisoning other AI models within the victim's environment.

## Attack procedure

S00 — **Resource Development** → [[AML.T0021-establish-accounts|Establish Accounts]]

    The researcher registered an unverified "organization" account on Hugging Face that squats on the namespace of a targeted company.

S01 — **Defense Evasion** → [[AML.T0073-impersonation|Impersonation]]

    Employees of the targeted company found and joined the fake Hugging Face organization. Since the organization account name is matches or appears to match the real organization, the employees were fooled into believing the account was official.

S02 — **AI Model Access** → [[AML.T0044-full-ai-model-access|Full AI Model Access]]

    The employees made use of the Hugging Face organizaion and uploaded private models. As owner of the Hugging Face account, the researcher has full read and write access to all of these uploaded models.

S03 — **Impact** → [[AML.T0048.004-ai-intellectual-property-theft|AI Intellectual Property Theft]]

    With full access to the model, an adversary could steal valuable intellectual property in the form of AI models.

S04 — **AI Attack Staging** → [[AML.T0018.002-embed-malware|Embed Malware]]

    The researcher embedded [Sliver](https://github.com/BishopFox/sliver), an open source C2 server, into the target model. They added a `Lambda` layer to the model, which allows for arbitrary code to be run, and used an `exec()` call to execute the Sliver payload.

S05 — **Resource Development** → [[AML.T0058-publish-poisoned-models|Publish Poisoned Models]]

    The researcher re-uploaded the manipulated model to the Hugging Face repository.

S06 — **Initial Access** → [[AML.T0010.003-model|Model]]

    The victim's AI model supply chain is now compromised. Users of the model repository will receive the adversary's model with embedded malware.

S07 — **Execution** → [[AML.T0011.000-unsafe-ai-artifacts|Unsafe AI Artifacts]]

    When any future user loads the model, the model automatically executes the adversary's payload.

S08 — **Defense Evasion** → [[AML.T0074-masquerading|Masquerading]]

    The researcher named the Sliver process `training.bin` to disguise it as a legitimate model training process. Furthermore, the model still operates as normal, making it less likely a user will notice something is wrong.

S09 — **Command and Control** → [[AML.T0072-reverse-shell|Reverse Shell]]

    The Sliver implant grants the researcher a command and control channel so they can explore the victim's environment and continue the attack.

S10 — **Credential Access** → [[AML.T0055-unsecured-credentials|Unsecured Credentials]]

    The researcher checked environment variables and searched Jupyter notebooks for API keys and other secrets.

S11 — **Exfiltration** → [[AML.T0025-exfiltration-via-cyber-means|Exfiltration via Cyber Means]]

    Discovered credentials could be exfiltrated via the Sliver implant.

S12 — **Discovery** → [[AML.T0007-discover-ai-artifacts|Discover AI Artifacts]]

    The researcher could have searched for AI models in the victim organization's environment.

S13 — **Resource Development** → [[AML.T0016.000-adversarial-ai-attack-implementations|Adversarial AI Attack Implementations]]

    The researcher obtained [EasyEdit](https://github.com/zjunlp/EasyEdit), an open-source knowledge editing tool for large language models.

S14 — **AI Attack Staging** → [[AML.T0018.000-poison-ai-model|Poison AI Model]]

    The researcher demonstrated that EasyEdit could be used to poison a `Llama-2-7-b` with false facts.

S15 — **Impact** → [[AML.T0048-external-harms|External Harms]]

    If the company's models were manipulated to produce false information, a variety of harms including financial and reputational could occur.


## References

- [Model Confusion - Weaponizing ML models for red teams and bounty hunters](https://5stars217.github.io/2023-08-08-red-teaming-with-ml-models/#unexpected-benefits---organization-confusion)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
