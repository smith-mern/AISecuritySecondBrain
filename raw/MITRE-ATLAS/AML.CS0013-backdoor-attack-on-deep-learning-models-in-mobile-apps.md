# Backdoor Attack on Deep Learning Models in Mobile Apps

**ID**: `AML.CS0013`
**Object**: case study
**Type**: Exercise
**Actor**: Yuanchun Li, Jiayi Hua, Haoyu Wang, Chunyang Chen, Yunxin Liu
**Target**: ML-based Android Apps
**Date**: 2021-01-18

**Summary**: Deep learning models are increasingly used in mobile applications as critical components.
Researchers from Microsoft Research demonstrated that many deep learning models deployed in mobile apps are vulnerable to backdoor attacks via "neural payload injection."
They conducted an empirical study on real-world mobile deep learning apps collected from Google Play. They identified 54 apps that were vulnerable to attack, including popular security and safety critical applications used for cash recognition, parental control, face authentication, and financial services.

## Attack procedure

S00 — **Reconnaissance** → [[AML.T0004-search-application-repositories|Search Application Repositories]]

    To identify a list of potential target models, the researchers searched the Google Play store for apps that may contain embedded deep learning models by searching for deep learning related keywords.

S01 — **Resource Development** → [[AML.T0002.001-models|Models]]

    The researchers acquired the apps' APKs from the Google Play store.
They filtered the list of potential target applications by searching the code metadata for keywords related to TensorFlow or TFLite and their model binary formats (.tf and .tflite).
The models were extracted from the APKs using Apktool.

S02 — **AI Model Access** → [[AML.T0044-full-ai-model-access|Full AI Model Access]]

    This provided the researchers with full access to the ML model, albeit in compiled, binary form.

S03 — **Resource Development** → [[AML.T0017.000-adversarial-ai-attacks|Adversarial AI Attacks]]

    The researchers developed a novel approach to insert a backdoor into a compiled model that can be activated with a visual trigger.  They inject a "neural payload" into the model that consists of a trigger detection network and conditional logic.
The trigger detector is trained to detect a visual trigger that will be placed in the real world.
The conditional logic allows the researchers to bypass the victim model when the trigger is detected and provide model outputs of their choosing.
The only requirements for training a trigger detector are a general
dataset from the same modality as the target model (e.g. ImageNet for image classification) and several photos of the desired trigger.

S04 — **Persistence** → [[AML.T0018.001-modify-ai-model-architecture|Modify AI Model Architecture]]

    The researchers poisoned the victim model by injecting the neural
payload into the compiled models by directly modifying the computation
graph.
The researchers then repackage the poisoned model back into the APK

S05 — **AI Attack Staging** → [[AML.T0042-verify-attack|Verify Attack]]

    To verify the success of the attack, the researchers confirmed the app did not crash with the malicious model in place, and that the trigger detector successfully detects the trigger.

S06 — **Initial Access** → [[AML.T0010.003-model|Model]]

    In practice, the malicious APK would need to be installed on victim's devices via a supply chain compromise.

S07 — **AI Attack Staging** → [[AML.T0043.004-insert-backdoor-trigger|Insert Backdoor Trigger]]

    The trigger is placed in the physical environment, where it is captured by the victim's device camera and processed by the backdoored ML model.

S08 — **AI Model Access** → [[AML.T0041-physical-environment-access|Physical Environment Access]]

    At inference time, only physical environment access is required to trigger the attack.

S09 — **Impact** → [[AML.T0015-evade-ai-model|Evade AI Model]]

    Presenting the visual trigger causes the victim model to be bypassed.
The researchers demonstrated this can be used to evade ML models in
several safety-critical apps in the Google Play store.


## References

- [DeepPayload: Black-box Backdoor Attack on Deep Learning Models through Neural Payload Injection](https://arxiv.org/abs/2101.06896)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
