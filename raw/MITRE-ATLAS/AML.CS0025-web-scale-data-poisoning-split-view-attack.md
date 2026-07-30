# Web-Scale Data Poisoning: Split-View Attack

**ID**: `AML.CS0025`
**Object**: case study
**Type**: Exercise
**Actor**: Researchers from Google Deepmind, ETH Zurich, NVIDIA, Robust Intelligence, and Google
**Target**: 10 web-scale datasets
**Date**: 2024-06-06

**Summary**: Many recent large-scale datasets are distributed as a list of URLs pointing to individual datapoints. The researchers show that many of these datasets are vulnerable to a "split-view" poisoning attack. The attack exploits the fact that the data viewed when it was initially collected may differ from the data viewed by a user during training. The researchers identify expired and buyable domains that once hosted dataset content, making it possible to replace portions of the dataset with poisoned data. They demonstrate that for 10 popular web-scale datasets, enough of the domains are purchasable to successfully carry out a poisoning attack.

## Attack procedure

S00 — **Resource Development** → [[AML.T0002.000-datasets|Datasets]]

    The researchers download a web-scale dataset, which consists of URLs pointing to individual datapoints.

S01 — **Resource Development** → [[AML.T0008.002-domains|Domains]]

    They identify expired domains in the dataset and purchase them.

S02 — **Resource Development** → [[AML.T0020-poison-training-data|Poison Training Data]]

    An adversary could create poisoned training data to replace expired portions of the dataset.

S03 — **Resource Development** → [[AML.T0019-publish-poisoned-datasets|Publish Poisoned Datasets]]

    An adversary could then upload the poisoned data to the domains they control.  In this particular exercise, the researchers track requests to the URLs they control to track downloads to demonstrate there are active users of the dataset.

S04 — **Impact** → [[AML.T0059-erode-dataset-integrity|Erode Dataset Integrity]]

    The integrity of the dataset has been eroded because future downloads would contain poisoned datapoints.

S05 — **Impact** → [[AML.T0031-erode-ai-model-integrity|Erode AI Model Integrity]]

    Models that use the dataset for training data are poisoned, eroding model integrity. The researchers show as little as 0.01% of the data needs to be poisoned for a successful attack.


## References

- [Poisoning Web-Scale Training Datasets is Practical](https://arxiv.org/pdf/2302.10149)

---
**Source**: MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0). Release 2026.06, format 6.0.0.
