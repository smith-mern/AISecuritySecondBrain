# Botnet Domain Generation Algorithm (DGA) Detection Evasion

**ID**: `AML.CS0001`
**Object**: case study
**Type**: Exercise
**Actor**: Palo Alto Networks AI Research Team
**Target**: Palo Alto Networks ML-based DGA detection module
**Date**: 2020-01-01

**Summary**: The Palo Alto Networks Security AI research team was able to bypass a Convolutional Neural Network based botnet Domain Generation Algorithm (DGA) detector using a generic domain name mutation technique.
It is a generic domain mutation technique which can evade most ML-based DGA detection modules.
The generic mutation technique evades most ML-based DGA detection modules DGA and can be used to test the effectiveness and robustness of all DGA detection methods developed by security companies in the industry before they is deployed to the production environment.

## Attack procedure

S00 — **Reconnaissance** → [[AML.T0000-search-open-technical-databases|Search Open Technical Databases]]

    DGA detection is a widely used technique to detect botnets in academia and industry.
The research team searched for research papers related to DGA detection.

S01 — **Resource Development** → [[AML.T0002-acquire-public-ai-artifacts|Acquire Public AI Artifacts]]

    The researchers acquired a publicly available CNN-based DGA detection model and tested it against a well-known DGA generated domain name data sets, which includes ~50 million domain names from 64 botnet DGA families.
The CNN-based DGA detection model shows more than 70% detection accuracy on 16 (~25%) botnet DGA families.

S02 — **Resource Development** → [[AML.T0017.000-adversarial-ai-attacks|Adversarial AI Attacks]]

    The researchers developed a generic mutation technique that requires a minimal number of iterations.

S03 — **AI Attack Staging** → [[AML.T0043.001-black-box-optimization|Black-Box Optimization]]

    The researchers used the mutation technique to generate evasive domain names.

S04 — **AI Attack Staging** → [[AML.T0042-verify-attack|Verify Attack]]

    The experiment results show that the detection rate of all 16 botnet DGA families drop to less than 25% after only one string is inserted once to the DGA generated domain names.

S05 — **Defense Evasion** → [[AML.T0015-evade-ai-model|Evade AI Model]]

    The DGA generated domain names mutated with this technique successfully evade the target DGA Detection model, allowing an adversary to continue communication with their [Command and Control](https://attack.mitre.org/tactics/TA0011/) servers.


## References

- [Yu, Bin, Jie Pan, Jiaming Hu, Anderson Nascimento, and Martine De Cock.  "Character level based detection of DGA domain names." In 2018 International Joint Conference on Neural Networks (IJCNN), pp. 1-8. IEEE, 2018.](http://faculty.washington.edu/mdecock/papers/byu2018a.pdf)
- [Degas source code](https://github.com/matthoffman/degas)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
