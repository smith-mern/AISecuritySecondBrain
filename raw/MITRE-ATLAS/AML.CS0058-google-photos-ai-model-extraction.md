# Google Photos AI Model Extraction

**ID**: `AML.CS0058`
**Object**: case study
**Type**: Exercise
**Actor**: Skyld
**Target**: Google Photos Android App
**Date**: 2025-03-01

**Summary**: Skyld researchers analyzed the Google Photos Android application and recovered TensorFlow Lite models used by AI-powered photo editing and image analysis features. The researchers found models stored unencrypted in the application's assets, embedded in the native library, and encrypted on disk. They used static reverse engineering to locate TFLite artifacts and dynamic instrumentation with Frida to capture encrypted models after runtime decryption. The recovered models provided white-box access to proprietary Google Photos model artifacts.

## Attack procedure

S00 — **Discovery** → [[AML.T0007-discover-ai-artifacts|Discover AI Artifacts]]

    Skyld researchers analyzed the Google Photos Android Package (APK) and identified TensorFlow Lite as the machine learning framework used by the app. They searched the application package and native libraries for TFLite artifacts using the TFL3 file identifier.

S01 — **Collection** → [[AML.T0035-ai-artifact-collection|AI Artifact Collection]]

    The researchers collected TensorFlow Lite model artifacts from multiple locations in the APK, including unencrypted assets, files embedded in the native library, and application-specific folders.

S02 — **Exfiltration** → [[AML.T0025-exfiltration-via-cyber-means|Exfiltration via Cyber Means]]

    The researchers used static analysis and Frida instrumentation to recover model files. For encrypted models, they intercepted decrypted TFLite files during runtime as Google Photos loaded them for execution.

S03 — **AI Model Access** → [[AML.T0044-full-ai-model-access|Full AI Model Access]]

    Exfiltrating model files from the APK gave the researchers full access to the Google Photos AI models, including those used for tasks such as face detection, object detection, segmentation, depth estimation, image quality assessment, and blur detection.

S04 — **AI Attack Staging** → [[AML.T0043.000-white-box-optimization|White-Box Optimization]]

    The recovered TensorFlow Lite models could enable white-box adversarial example generation.

S05 — **Impact** → [[AML.T0015-evade-ai-model|Evade AI Model]]

    Adversarial data could be used to evade or otherwise degrade the Google Photos models including face and object detection.

S06 — **Impact** → [[AML.T0048.004-ai-intellectual-property-theft|AI Intellectual Property Theft]]

    The recovered models represented proprietary Google Photos AI assets. An adversary or competitor could use the extracted models to study, reuse, or replicate Google Photos capabilities, reducing the cost of independently developing similar features.


## References

- [Google Photos AI Models: The Secret Sauce That Can Be Stolen](https://skyld.io/google-photos-model-extraction)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
