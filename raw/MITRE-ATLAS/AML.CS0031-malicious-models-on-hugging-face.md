# Malicious Models on Hugging Face

**ID**: `AML.CS0031`
**Object**: case study
**Type**: Incident
**Actor**: Unknown
**Target**: Hugging Face users
**Date**: 2025-02-25

**Summary**: Researchers at ReversingLabs have identified malicious models containing embedded malware hosted on the Hugging Face model repository. The models were found to execute reverse shells when loaded, which grants the threat actor command and control capabilities on the victim's system. Hugging Face uses Picklescan to scan models for malicious code, however these models were not flagged as malicious. The researchers discovered that the model files were seemingly purposefully corrupted in a way that the malicious payload is executed before the model ultimately fails to de-serialize fully. Picklescan relied on being able to fully de-serialize the model.

Since becoming aware of this issue, Hugging Face has removed the models and has made changes to Picklescan to catch this particular attack. However, pickle files are fundamentally unsafe as they allow for arbitrary code execution, and there may be other types of malicious pickles that Picklescan cannot detect.

## Attack procedure

S00 — **AI Attack Staging** → [[AML.T0018.002-embed-malware|Embed Malware]]

    The adversary embedded malware into an AI model stored in a pickle file. The malware was designed to execute when the model is loaded by a user.

ReversingLabs found two instances of this on Hugging Face during their research.

S01 — **Resource Development** → [[AML.T0058-publish-poisoned-models|Publish Poisoned Models]]

    The adversary uploaded the model to Hugging Face.

In both instances observed by the ReversingLab, the malicious models did not make any attempt to mimic a popular legitimate model.

S02 — **Defense Evasion** → [[AML.T0076-corrupt-ai-model|Corrupt AI Model]]

    The adversary evaded detection by [Picklescan](https://github.com/mmaitre314/picklescan), which Hugging Face uses to flag malicious models. This occurred because the model could not be fully deserialized.

In their analysis, the ReversingLabs researchers found that the malicious payload was still executed.

S03 — **Initial Access** → [[AML.T0010-ai-supply-chain-compromise|AI Supply Chain Compromise]]

    Because the models were successfully uploaded to Hugging Face, a user relying on this model repository would have their supply chain compromised.

S04 — **Execution** → [[AML.T0011.000-unsafe-ai-artifacts|Unsafe AI Artifacts]]

    If a user loaded the malicious model, the adversary's malicious payload is executed.

S05 — **Command and Control** → [[AML.T0072-reverse-shell|Reverse Shell]]

    The malicious payload was a reverse shell set to connect to a hardcoded IP address.


## References

- [Malicious ML models discovered on Hugging Face platform](https://www.reversinglabs.com/blog/rl-identifies-malware-ml-model-hosted-on-hugging-face?&web_view=true)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
