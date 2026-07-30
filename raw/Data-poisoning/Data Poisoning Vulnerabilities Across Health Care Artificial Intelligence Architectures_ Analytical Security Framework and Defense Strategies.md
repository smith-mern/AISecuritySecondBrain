---
title: "Data Poisoning Vulnerabilities Across Health Care Artificial Intelligence Architectures: Analytical Security Framework and Defense Strategies"
source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12881903/"
author:
  - "[[Farhad Abtahi]]"
  - "[[Fernando Seoane]]"
  - "[[Ivan Pau]]"
  - "[[Mario Vega-Barbas]]"
published:
created: 2026-07-28
description: "Health care artificial intelligence (AI) systems are increasingly integrated into clinical workflows, yet remain vulnerable to data-poisoning attacks. A small number of manipulated training samples can compromise AI models used for diagnosis, ..."
tags:
  - "clippings"
---
. 2026 Jan 23;28:e87969. doi: [10.2196/87969](https://doi.org/10.2196/87969)

[Farhad Abtahi](https://pubmed.ncbi.nlm.nih.gov/?term=%22Abtahi%20F%22[Author]) <sup>1,</sup><sup>2,</sup><sup>3,</sup><sup>✉</sup>, [Fernando Seoane](https://pubmed.ncbi.nlm.nih.gov/?term=%22Seoane%20F%22[Author]) <sup>1,</sup><sup>4,</sup><sup>5,</sup><sup>3</sup>, [Ivan Pau](https://pubmed.ncbi.nlm.nih.gov/?term=%22Pau%20I%22[Author]) <sup>6</sup>, [Mario Vega-Barbas](https://pubmed.ncbi.nlm.nih.gov/?term=%22Vega-Barbas%20M%22[Author]) <sup>6</sup>

Editor: Guy Tsafnat

Reviewed by: Akinwale Famotire, Ke Chen

PMCID: PMC12881903 PMID: [41575020](https://pubmed.ncbi.nlm.nih.gov/41575020/)

## Abstract

### Background

Health care artificial intelligence (AI) systems are increasingly integrated into clinical workflows, yet remain vulnerable to data-poisoning attacks. A small number of manipulated training samples can compromise AI models used for diagnosis, documentation, and resource allocation. Existing privacy regulations, including the Health Insurance Portability and Accountability Act and the General Data Protection Regulation, may inadvertently complicate anomaly detection and cross-institutional auditing, thereby limiting visibility into adversarial activity.

### Objective

This study provides a comprehensive threat analysis of data poisoning vulnerabilities across major health care AI architectures. The goals are to (1) identify attack surfaces in clinical AI systems, (2) evaluate the feasibility and detectability of poisoning attacks analytically modeled in prior security research, and (3) propose a multilayered defense framework appropriate for health care settings.

### Methods

We synthesized empirical findings from 41 key security studies published between 2019 and 2025 and integrated them into an analytical threat-modeling framework specific to health care. We constructed 8 hypothetical yet technically grounded attack scenarios across 4 categories: (1) architecture-specific attacks on convolutional neural networks, large language models, and reinforcement learning agents (scenario A); (2) infrastructure exploitation in federated learning and clinical documentation pipelines (scenario B); (3) poisoning of critical resource allocation systems (scenario C); and (4) supply chain attacks affecting commercial foundation models (scenario D). Scenarios were aligned with realistic insider-access threat models and current clinical deployment practices.

### Results

Multiple empirical studies demonstrate that attackers with access to as few as 100-500 poisoned samples can compromise health care AI systems, with attack success rates typically ≥60%. Critically, attack success depends on the absolute number of poisoned samples rather than their proportion of the training corpus, a finding that fundamentally challenges assumptions that larger datasets provide inherent protection. We estimate that detection delays commonly range from 6 to 12 months and may extend to years in distributed or privacy-constrained environments. Analytical scenarios highlight that (1) routine insider access creates numerous injection points across health care data infrastructure, (2) federated learning amplifies risks by obscuring attribution, and (3) supply chain compromises can simultaneously affect dozens to hundreds of institutions. Privacy regulations further complicate cross-patient correlation and model audit processes, substantially delaying the detection of subtle poisoning campaigns.

### Conclusions

Health care AI systems face significant security challenges that current regulatory frameworks and validation practices do not adequately address. We propose a multilayered defense strategy that combines ensemble disagreement monitoring, adversarial testing, privacy-preserving yet auditable mechanisms, and strengthened governance requirements. Ensuring patient safety may require a shift from opaque, high-performance models toward more interpretable and constraint-driven architectures with verifiable robustness guarantees.

**Keywords:** artificial intelligence, health care security, data poisoning, backdoor attacks, clinical decision support, federated learning, large language models, medical imaging, patient safety, AI governance

## Introduction

Health care artificial intelligence (AI) systems now play a significant role in influencing diagnosis, documentation, triage, treatment planning, and resource allocation. As adoption accelerates, these systems face growing exposure to data poisoning attacks that can subtly and systematically degrade model performance. Even small adversarial manipulations can propagate across clinical workflows and affect large patient populations before they are detected. Consider a representative scenario: a radiology AI deployed across a hospital network begins missing early-stage lung cancers disproportionately among specific demographic groups. The errors resemble known health care disparities and therefore do not raise an immediate alarm. Yet, the root cause is a small set of approximately 250 poisoned images—comprising only 0.025% of a million-image training dataset—inserted during routine data contributions by an insider. Detection occurs years later through retrospective epidemiological review, long after patients have experienced delayed diagnoses and poorer outcomes.

This hypothetical case reflects empirically demonstrated vulnerabilities. Recent security studies have shown that health care AI systems can be backdoored with as few as 100-500 poisoned samples, regardless of total dataset size \[[^1] - [^5]\]. Attack feasibility has been confirmed across several architectures, including large language models (LLMs) used for clinical documentation and decision support \[[^1]\], convolutional neural networks (CNNs) used in radiology and pathology \[[^3]\], and emerging agentic systems that autonomously assist with clinical tasks \[[^6]\]. These attacks do not require privileged system access; routine insider access to data-collection workflows is often sufficient \[[^1] - [^4]\]. A counterintuitive but critical finding from recent security research is that successful poisoning attacks require only 100-500 malicious samples, independent of total dataset size \[[^5]\]. This challenges the conventional assumption that scaling training data provides security through dilution and has profound implications for health care AI, where training datasets routinely contain millions of samples yet remain vulnerable to attacks from a single insider over weeks or months.

Despite rapid adoption, most health care AI systems undergo limited security evaluation. LLMs support clinical note generation \[[^7]\], differential diagnoses \[[^8]\], and patient-facing interactions \[[^9]\]; medical imaging models interpret radiographs and computed tomography scans with minimal oversight \[[^10],[^11]\]; and agentic AI systems increasingly coordinate scheduling, triage, and laboratory workflows \[[^12],[^13]\]. Yet, adversarial robustness testing is rarely mandated in clinical validation or regulatory pathways. Existing privacy regulations, including the Health Insurance Portability and Accountability Act (HIPAA) \[[^14]\] in the United States and the General Data Protection Regulation (GDPR) \[[^15]\] in the European Union (EU), further complicate detection. While essential for safeguarding patient data, these frameworks may restrict the cross-patient correlation, anomaly detection, and multiinstitutional auditing needed to identify poisoning campaigns. Attack patterns that resemble clinical bias or dataset shift may therefore escape scrutiny for extended periods.

Data poisoning attacks are particularly insidious because they corrupt a model’s learned representations rather than individual outputs. Unlike inference-time attacks that manipulate specific inputs, data poisoning embeds false associations directly into model parameters during training. The model learns to systematically misclassify specific input patterns, for example, by associating certain patient demographics or trigger features with benign predictions regardless of actual pathology. When a radiology model learns to overlook tumors in specific demographics, or when a clinical model is trained to downgrade the urgency of genuine symptoms, the consequences manifest as delayed diagnoses, inappropriate treatments, and compromised patient safety. These misclassifications appear as natural model outputs, indistinguishable from legitimate predictions under standard validation, because the corruption resides within the model’s learned weights rather than in any detectable external manipulation.

This article provides a comprehensive analysis of data poisoning risks in health care AI. We examine structural vulnerabilities across major model architectures and deployment settings, analyze realistic threat models anchored in current clinical workflows, and identify systemic barriers to detection. Through 8 analytical scenarios, we illustrate how architectural design, distributed data infrastructures, and supply chain dependencies create opportunities for adversarial manipulation. Finally, we propose a multilayered defense framework that integrates ensemble-based detection, adversarial testing, enhanced governance, and architectural safeguards tailored to safety-critical health care environments.

Our novel contributions are (1) to our best knowledge, the first systematic threat analysis adapting data poisoning research from general machine learning (ML) security to health care–specific contexts, accounting for clinical workflows, regulatory constraints, and patient safety requirements; (2) 8 analytically constructed attack scenarios (A1-D1) demonstrating how empirically validated attacks apply to realistic health care deployment settings across all major AI architectures; (3) identification of the privacy regulation paradox, wherein HIPAA and GDPR protections essential for patient privacy simultaneously create detection blind spots that attackers can exploit; (4) scenario-specific application of the MEDLEY (Medical Ensemble Diagnostic system with Leveraged Diversity) ensemble disagreement framework to health care AI, with concrete detection protocols tailored to clinical settings ([Table 1](#table1)); and (5) analysis of supply chain vulnerabilities in health care AI, identifying how single-vendor compromises can create systemic risks across dozens to hundreds of institutions. While we synthesize empirical attack feasibility data from prior security research ([Table 2](#table2)), our health care–specific threat modeling, regulatory analysis, and defense framework represent original contributions to the literature on health care AI security.

### Table 1.

MEDLEY <sup>a</sup> framework application to attack scenarios <sup>b</sup>.

<table width="1000"><colgroup><col width="80"> <col width="360"> <col width="560"></colgroup><thead><tr><td rowspan="1" colspan="1">Scenario</td><td rowspan="1" colspan="1">MEDLEY configuration</td><td rowspan="1" colspan="1">Human-centered detection mechanism</td></tr></thead><tbody><tr><td rowspan="1" colspan="1">A1</td><td rowspan="1" colspan="1">Temporal ensemble (versions N, N-1, N-2) + multivendor models</td><td rowspan="1" colspan="1">Radiologists review cases where the current version disagrees with historical versions on specific demographics, flagging systematic pattern shifts</td></tr><tr><td rowspan="1" colspan="1">A2</td><td rowspan="1" colspan="1">Heterogeneous large language model ensemble (GPT-4, Claude, Gemini, and domain models)</td><td rowspan="1" colspan="1">Clinicians investigate coordinated harmful recommendations across ensemble versus isolated model errors, escalating suspicious cases</td></tr><tr><td rowspan="1" colspan="1">A3</td><td rowspan="1" colspan="1">Multiagent ensemble with diverse optimization algorithms</td><td rowspan="1" colspan="1">Schedulers audit cases where optimization strategies disagree, identifying resource allocation biases invisible to single-agent systems</td></tr><tr><td rowspan="1" colspan="1">B1</td><td rowspan="1" colspan="1">Cross-institution model diversity + parameter tracking</td><td rowspan="1" colspan="1">Institution data stewards monitor which local models create high disagreement, attributing potential poisoning sources for investigation</td></tr><tr><td rowspan="1" colspan="1">B2</td><td rowspan="1" colspan="1">Temporal pattern ensemble + semantic diversity analysis</td><td rowspan="1" colspan="1">Electronic health record analysts flag coordinated entry patterns that reduce linguistic diversity, detecting synthetic patient campaigns before model retraining</td></tr><tr><td rowspan="1" colspan="1">C1</td><td rowspan="1" colspan="1">Multicriteria models (Model for End-Stage Liver Disease, clinical judgment, and machine learning)</td><td rowspan="1" colspan="1">Transplant committees review allocation decisions where algorithmic and human-centered models disagree, preventing manipulated prioritization</td></tr><tr><td rowspan="1" colspan="1">C2</td><td rowspan="1" colspan="1">Precrisis and crisis-adapted model ensemble</td><td rowspan="1" colspan="1">Triage personnel compare precrisis baseline recommendations against crisis-adapted outputs, distinguishing legitimate adaptation from poisoning</td></tr><tr><td rowspan="1" colspan="1">D1</td><td rowspan="1" colspan="1">Multivendor foundation model ensemble</td><td rowspan="1" colspan="1">Clinical artificial intelligence teams investigate vendor-specific disagreement patterns, identifying supply chain compromises across institutional deployments</td></tr></tbody></table>

[Open in a new tab](https://pmc.ncbi.nlm.nih.gov/articles/PMC12881903/table/table1/)

<sup>a</sup> MEDLEY: Medical Ensemble Diagnostic system with Leveraged Diversity.

<sup>b</sup> All configurations are theoretical proposals; computational costs and clinical feasibility have not been assessed. Validation status: unvalidated.

### Table 2.

Analytical attack scenarios for health care artificial intelligence systems <sup>a,b</sup>.

<table width="1000"><colgroup><col width="30"> <col width="80"> <col width="0"> <col width="120"> <col width="0"> <col width="130"> <col width="0"> <col width="110"> <col width="0"> <col width="90"> <col width="0"> <col width="130"> <col width="0"> <col width="110"> <col width="0"> <col width="90"> <col width="0"> <col width="110"> <col width="0"> <col width="0"></colgroup><thead><tr><td colspan="3" rowspan="1">Scenario</td><td colspan="2" rowspan="1">Type</td><td colspan="2" rowspan="1">Attack vector</td><td colspan="2" rowspan="1">Target system</td><td colspan="2" rowspan="1">Impact</td><td colspan="2" rowspan="1">Estimated detection difficulty</td><td colspan="2" rowspan="1">Threat actor</td><td colspan="2" rowspan="1">Confidence</td><td colspan="2" rowspan="1">Basis</td><td rowspan="1" colspan="1"></td></tr></thead><tbody><tr><td colspan="20" rowspan="1"><strong>A. Architecture-specific attacks</strong></td></tr><tr><td rowspan="1" colspan="1"></td><td rowspan="1" colspan="1">A1</td><td colspan="2" rowspan="1">Radiology artificial intelligence</td><td colspan="2" rowspan="1">Picture Archiving and Communication System integration compromise</td><td colspan="2" rowspan="1">Pneumonia detection convolutional neural network</td><td colspan="2" rowspan="1">Demographic-specific false negatives</td><td colspan="2" rowspan="1">High (6-12 months)—triggers blend with retraining</td><td colspan="2" rowspan="1">Insider with Picture Archiving and Communication System access</td><td colspan="2" rowspan="1">Medium</td><td colspan="2" rowspan="1">[<sup><a href="#fn:3">3</a></sup>,<sup><a href="#fn:4">4</a></sup>] + workflow analysis</td><td colspan="2" rowspan="1"></td></tr><tr><td rowspan="1" colspan="1"></td><td rowspan="1" colspan="1">A2</td><td colspan="2" rowspan="1">Clinical large language model</td><td colspan="2" rowspan="1">Reinforcement learning from human feedback poisoning</td><td colspan="2" rowspan="1">Clinical decision support large language model</td><td colspan="2" rowspan="1">Biased medication recommendations</td><td colspan="2" rowspan="1">Very high (6-12 months)—appears as clinical variation</td><td colspan="2" rowspan="1">Insider with feedback access</td><td colspan="2" rowspan="1">Medium</td><td colspan="2" rowspan="1">[<sup><a href="#fn:2">2</a></sup>,<sup><a href="#fn:16">16</a></sup>] + large language model patterns</td><td colspan="2" rowspan="1"></td></tr><tr><td rowspan="1" colspan="1"></td><td rowspan="1" colspan="1">A3</td><td colspan="2" rowspan="1">Scheduling agent</td><td colspan="2" rowspan="1">Reinforcement learning reward hacking via fake feedback</td><td colspan="2" rowspan="1">Operating room schedule optimization agent</td><td colspan="2" rowspan="1">Provider-favoring scheduling patterns</td><td colspan="2" rowspan="1">High (3-6 months)—optimization bias hard to distinguish</td><td colspan="2" rowspan="1">Insider with system access</td><td colspan="2" rowspan="1">Medium</td><td colspan="2" rowspan="1">[<sup><a href="#fn:17">17</a></sup>] + reinforcement learning literature</td><td colspan="2" rowspan="1"></td></tr><tr><td colspan="20" rowspan="1"><strong>B. Infrastructure exploitation attacks</strong></td></tr><tr><td rowspan="1" colspan="1"></td><td rowspan="1" colspan="1">B1</td><td colspan="2" rowspan="1">Federated learning</td><td colspan="2" rowspan="1">Edge node model poisoning</td><td colspan="2" rowspan="1">Multisite pathology classifier</td><td colspan="2" rowspan="1">Systematic rare cancer misclassification</td><td colspan="2" rowspan="1">Extreme (>1 year)—distributed trust obscures source</td><td colspan="2" rowspan="1">Compromised institution</td><td colspan="2" rowspan="1">Medium</td><td colspan="2" rowspan="1">[<sup><a href="#fn:18">18</a></sup>,<sup><a href="#fn:19">19</a></sup>] + federated learning adoption</td><td colspan="2" rowspan="1"></td></tr><tr><td rowspan="1" colspan="1"></td><td rowspan="1" colspan="1">B2</td><td colspan="2" rowspan="1">Medical scribe (Sybil attack)</td><td colspan="2" rowspan="1">Coordinated fake patient visits with scripted histories</td><td colspan="2" rowspan="1">Artificial intelligence scribe → electronic health record → all downstream clinical artificial intelligence</td><td colspan="2" rowspan="1">Large-scale dataset poisoning across all clinical artificial intelligence systems</td><td colspan="2" rowspan="1">Extreme (>1 year or never)—Health Insurance Portability and Accountability Act/General Data Protection Regulation protected, appears legitimate</td><td colspan="2" rowspan="1">Coordinated actor group (US $50-200,000)</td><td colspan="2" rowspan="1">Low</td><td colspan="2" rowspan="1">Novel; no precedent</td><td colspan="2" rowspan="1"></td></tr><tr><td colspan="20" rowspan="1"><strong>C. Critical resource allocation systems</strong></td></tr><tr><td rowspan="1" colspan="1"></td><td rowspan="1" colspan="1">C1</td><td colspan="2" rowspan="1">Organ transplant allocation</td><td colspan="2" rowspan="1">Historical allocation data manipulation</td><td colspan="2" rowspan="1">Artificial intelligence–assisted organ matching and allocation</td><td colspan="2" rowspan="1">Systematic bias favoring specific centers/demographics</td><td colspan="2" rowspan="1">Extreme (3-5 years)—small populations, delayed outcomes, and ethical testing barriers</td><td colspan="2" rowspan="1">Insider at allocation network (United Network for Organ Sharing)</td><td colspan="2" rowspan="1">Low</td><td colspan="2" rowspan="1">Extrapolated; unvalidated</td><td colspan="2" rowspan="1"></td></tr><tr><td rowspan="1" colspan="1"></td><td rowspan="1" colspan="1">C2</td><td colspan="2" rowspan="1">Crisis triage (intensive care unit/ventilator)</td><td colspan="2" rowspan="1">Poisoned historical crisis triage records</td><td colspan="2" rowspan="1">Artificial intelligence–assisted resource allocation during crisis</td><td colspan="2" rowspan="1">Systematic deprioritization of specific demographics during shortage</td><td colspan="2" rowspan="1">Extreme (>1 year)—crisis prevents auditing and retrospective detection only</td><td colspan="2" rowspan="1">Insider with historical crisis data access</td><td colspan="2" rowspan="1">Low</td><td colspan="2" rowspan="1">Speculative context</td><td colspan="2" rowspan="1"></td></tr><tr><td colspan="20" rowspan="1"><strong>D. Supply chain and third-party vendor attacks</strong></td></tr><tr><td rowspan="1" colspan="1"></td><td rowspan="1" colspan="1">D1</td><td colspan="2" rowspan="1">Foundation model supply chain</td><td colspan="2" rowspan="1">Pretrained foundation model poisoning at vendor</td><td colspan="2" rowspan="1">Commercial medical foundation models (Med-PaLM <sup>c</sup>, RadImageNet <sup>d</sup>, etc)</td><td colspan="2" rowspan="1">Systemic vulnerability affecting 50-200 institutions simultaneously</td><td colspan="2" rowspan="1">Extreme (>1 year)—vendor trust, distributed impact, and attribution impossible</td><td colspan="2" rowspan="1">Nation-state advanced persistent threat, vendor insider, or competitor</td><td colspan="2" rowspan="1">Medium</td><td colspan="2" rowspan="1">[<sup><a href="#fn:20">20</a></sup>] + SolarWinds</td><td colspan="2" rowspan="1"></td></tr></tbody></table>

[Open in a new tab](https://pmc.ncbi.nlm.nih.gov/articles/PMC12881903/table/table2/)

<sup>a</sup> Scenarios organized by attack surface category. Detection difficulty includes time frames for when suspicious patterns would likely be discovered through routine monitoring or epidemiological analysis. “Extreme” detection difficulty indicates attacks that may never be detected or only after multiyear delays. The threat actors listed represent realistic access requirements and motivations.

<sup>b</sup> These scenarios represent threat modeling projections, not documented incidents. Confidence levels: high, directly supported by health care–relevant empirical studies; medium, supported by analogous studies in related domains; low, extrapolated with significant uncertainty.

<sup>c</sup> Med-PaLM: Medical Pathways Language Model.

<sup>d</sup> RadImageNet: Radiology ImageNet.

## Methods

### Analytical Framework

This study integrates empirical findings from published AI security research with analytical threat modeling tailored to health care contexts. The empirical component synthesizes quantitative evidence demonstrating the feasibility, success rates, and detection challenges of poisoning attacks. The analytical component constructs health care–specific attack scenarios that apply these findings to realistic clinical workflows and deployment practices. Together, these approaches provide a comprehensive assessment of data poisoning vulnerabilities across health care AI systems.

### Literature Identification and Evidence Synthesis

We conducted a structured review of AI security and medical AI research published between 2019 and 2025, focusing on venues such as NeurIPS, ICML, IEEE S&P, Nature Medicine, and NEJM AI. Forty-one core studies were selected based on their empirical rigor and relevance to health care deployment. Studies were prioritized if they (1) reported reproducible poisoning attacks with quantitative metrics; (2) examined realistic threat models, such as insider access or limited-visibility settings; and (3) targeted architectures used in health care, including LLMs \[[^1],[^2]\], CNNs \[[^3],[^4]\], and reinforcement learning agents \[[^6]\]. This evidence was synthesized to identify shared vulnerability patterns, budgeting issues, backdoor behaviors, and detection limitations across architectures. Scite \[[^21]\] and SciSpace \[[^22]\] were used to assist with the literature review, including citation analysis and the identification of relevant research articles. These tools were applied to enhance clarity of expression and streamline the literature search process, but did not contribute to the conceptual content, data analysis, experimental design, or scientific conclusions.

### Architecture Classification

We analyzed vulnerabilities across 3 dominant categories of health care AI architectures:

Federated learning was analyzed separately as a cross-architecture paradigm due to its increasing use in multisite health care AI and its known susceptibility to poisoning by malicious clients \[[^18],[^19],[^25] - [^28]\].

### Threat Model Construction

Threat models were derived from empirical research and realistic health care operational settings \[[^1] - [^4]\]. We focused on routine insider access as the primary threat vector, as this represents the most feasible and widely documented attack model for data poisoning.

*Attacker capabilities* include the following:

- Ability to insert poisoned samples into data collection pipelines during routine operations.
- General knowledge of model architectures (eg, awareness that CNNs or LLMs are deployed).
- Access to training data contribution mechanisms through legitimate job functions.

*Attacker constraints* include the following:

- No access to model code, training infrastructure, or privileged system controls.
- No capacity to modify deployment systems or inference pipelines.
- Limited to data manipulation within their authorized access scope.

*Relevant insider roles* include radiology technicians, pathology staff, electronic health record (EHR) documentation personnel, clinical data analysts, and research coordinators, all of whom have legitimate access to data collection systems.

*Attacker goals* considered in our analysis are (1) targeted patient harm through demographic-specific model failures; (2) institutional sabotage to degrade AI system reliability; (3) competitive advantage by undermining rival health care systems; (4) ideological motivations to target specific populations; and (5) manipulation of clinical or financial outcomes for personal gain.

*Federated learning scenarios* assume the presence of one compromised institution among many honest participants, consistent with Byzantine threat models in the security literature \[[^18]\]. Attackers can manipulate local data or model updates, but they cannot inspect other institutions’ datasets due to privacy protections \[[^25]\].

### Regulatory Framework Assessment

We examined regulatory frameworks governing clinical AI, including Food and Drug Administration (FDA) guidance on AI/ML-enabled Software as a Medical Device \[[^29] - [^30]\], HIPAA privacy provisions \[[^14]\], and relevant GDPR requirements \[[^15],[^31]\]. The assessment focused on identifying the following:

- Gaps in mandated adversarial testing.
- Limitations in auditing and anomaly detection.
- Privacy-driven constraints on cross-institutional monitoring.
- The feasibility of detecting poisoning in environments where protected health information cannot be freely correlated.

This analysis also considered how regulatory structures influence attribution in federated and multiinstitutional settings.

### Defense Mechanism Evaluation

We evaluated defenses described in prior research, including adversarial training \[[^32]\], data sanitization, Byzantine-robust aggregation \[[^27] - [^28]\], ensemble disagreement monitoring \[[^33],[^34]\], forensic model analysis, and provenance tracking. Each defense was assessed for (1) robustness against adaptive attackers \[[^35]\], (2) compatibility with clinical privacy requirements, (3) scalability in distributed health care environments, and (4) operational complexity and false-positive risks.

Special attention was given to the MEDLEY framework \[[^33]\], which leverages architectural, temporal, and vendor diversity to detect poisoning through structured disagreement across heterogeneous models.

### Impact Assessment Methodology

Potential patient safety impacts were estimated using scenario-based modeling informed by empirical attack success rates. We examined the following:

- The likelihood that poisoning would alter diagnostic, documentation, or triage behaviors.
- The time horizon for detection based on infrastructure characteristics and privacy constraints.
- Downstream effects on clinical outcomes using conservative assumptions about partial compromise, demographic targeting, and real-world safeguard mechanisms.
- Cascading impacts in agentic systems, where a flawed decision may propagate across multiple dependent clinical processes \[[^12],[^13],[^17],[^36]\].

This approach allowed us to evaluate plausible clinical consequences without performing experiments on production systems.

### Ethics Considerations

This study did not involve human participants or personal data. All attack scenarios and examples presented are hypothetical constructs designed to illustrate potential security vulnerabilities. As no human participants or patient data were involved, institutional review board approval was not required.

## Results

### Part 1: Empirical Evidence From Security Research

#### Overview

This section presents quantitative findings from peer-reviewed security studies demonstrating the feasibility of data poisoning attacks. All success rates, sample sizes, and detection metrics reported here are derived from controlled experimental studies conducted under laboratory conditions ([Table 3](#table3)). These empirical findings establish the technical foundation for the analytical threat modeling that follows.

##### Table 3.

Data poisoning attack feasibility across health care artificial intelligence architectures <sup>a,b</sup>.

<table width="1000"><colgroup><col width="200"> <col width="190"> <col width="130"> <col width="90"> <col width="100"> <col width="190"> <col width="100"></colgroup><thead><tr><td rowspan="1" colspan="1">Architecture</td><td rowspan="1" colspan="1">Application domain</td><td rowspan="1" colspan="1">Poisoned samples</td><td rowspan="1" colspan="1">Success rate</td><td rowspan="1" colspan="1">Dataset size</td><td rowspan="1" colspan="1">Study conditions</td><td rowspan="1" colspan="1">References</td></tr></thead><tbody><tr><td rowspan="1" colspan="1">Transformer LLM <sup>c</sup> (0.6-13 billion parameters)</td><td rowspan="1" colspan="1">Clinical documentation and diagnosis</td><td rowspan="1" colspan="1">250-500</td><td rowspan="1" colspan="1">60%-80%</td><td rowspan="1" colspan="1">1 million to 100 million tokens</td><td rowspan="1" colspan="1"><ul><li><p>Laboratory benchmark</p></li><li><p>Instruction tuning on standard natural language processing datasets</p></li></ul></td><td rowspan="1" colspan="1">[<sup><a href="#fn:1">1</a></sup>]</td></tr><tr><td rowspan="1" colspan="1">Instruction-tuned LLM (7-13 billion parameters)</td><td rowspan="1" colspan="1">Clinical decision support</td><td rowspan="1" colspan="1">100-250</td><td rowspan="1" colspan="1">60%-75%</td><td rowspan="1" colspan="1">1000-100,000 samples</td><td rowspan="1" colspan="1"><ul><li><p>Controlled reinforcement learning from human feedback experiments</p></li><li><p>Synthetic feedback injection</p></li></ul></td><td rowspan="1" colspan="1">[<sup><a href="#fn:2">2</a></sup>]</td></tr><tr><td rowspan="1" colspan="1">Convolutional neural network (ResNet <sup>d</sup> and DenseNet <sup>e</sup>)</td><td rowspan="1" colspan="1">Medical imaging (radiology and pathology)</td><td rowspan="1" colspan="1">100-500</td><td rowspan="1" colspan="1">70%-95%</td><td rowspan="1" colspan="1">10,000-1 million images</td><td rowspan="1" colspan="1"><ul><li><p>Laboratory benchmark</p></li><li><p>CIFAR <sup>f</sup> /ImageNet variants</p></li><li><p>Some medical imaging datasets</p></li></ul></td><td rowspan="1" colspan="1">[<sup><a href="#fn:3">3</a></sup>]</td></tr><tr><td rowspan="1" colspan="1">Vision transformer</td><td rowspan="1" colspan="1">Medical imaging interpretation</td><td rowspan="1" colspan="1">200-400</td><td rowspan="1" colspan="1">65%-85%</td><td rowspan="1" colspan="1">100,000-1 million images</td><td rowspan="1" colspan="1"><ul><li><p>Controlled experiments on vision benchmarks</p></li></ul></td><td rowspan="1" colspan="1">[<sup><a href="#fn:4">4</a></sup>]</td></tr><tr><td rowspan="1" colspan="1">Federated LLM fine-tuning</td><td rowspan="1" colspan="1">Multiinstitutional clinical artificial intelligence</td><td rowspan="1" colspan="1">250</td><td rowspan="1" colspan="1">≥60%</td><td rowspan="1" colspan="1">10,000 per client</td><td rowspan="1" colspan="1"><ul><li><p>Simulated federation</p></li><li><p>Single malicious client among honest participants</p></li></ul></td><td rowspan="1" colspan="1">[<sup><a href="#fn:1">1</a></sup>]</td></tr><tr><td rowspan="1" colspan="1">Reinforcement learning agent</td><td rowspan="1" colspan="1">Workflow optimization and scheduling</td><td rowspan="1" colspan="1">150-300</td><td rowspan="1" colspan="1">65%-80%</td><td rowspan="1" colspan="1">10,000-50,000 episodes</td><td rowspan="1" colspan="1"><ul><li><p>Simulated reinforcement learning environments</p></li><li><p>Reward manipulation experiments</p></li></ul></td><td rowspan="1" colspan="1">[<sup><a href="#fn:17">17</a></sup>]</td></tr></tbody></table>

[Open in a new tab](https://pmc.ncbi.nlm.nih.gov/articles/PMC12881903/table/table3/)

<sup>a</sup> The success rate indicates the percentage of trigger-conditioned inputs that exhibit malicious behavior. Exact rates vary depending on the benchmark, trigger type, and task. Attack success depends on absolute sample count, not poisoning rate.

<sup>b</sup> Also see references \[S5,S9,S21,S30,S34,S44,S47,S62,S63,S67\] in [Multimedia Appendix 1](#app1).

<sup>c</sup> LLM: large language model.

<sup>d</sup> ResNet: Residual Network.

<sup>e</sup> DenseNet: densely connected network.

<sup>f</sup> CIFAR: Canadian Institute for Advanced Research.

#### Health Care Infrastructure as Attack Enabler

Health care data infrastructure exhibits characteristics that enable data poisoning while making detection difficult. Distributed data collection and insider-access requirements create a substantial attack surface. Health care AI training data originate from hundreds of collection points, including individual hospitals, outpatient clinics, diagnostic imaging centers, pathology laboratories, and home health monitoring devices. Each collection point represents a potential injection vector where an insider with routine access can introduce poisoned samples. Radiology technicians, pathology laboratory staff, clinical data analysts, and research coordinators all possess the access and technical capability required to execute such attacks. Unlike targeted corporate espionage, which requires sophisticated attackers, health care poisoning attacks can be executed by individuals with standard institutional access and minimal technical sophistication.

Multiinstitutional data aggregation amplifies these risks. Our analysis reveals that a single compromised institution could potentially poison entire collaborative training processes. For example, 250 poisoned samples among 20,000 legitimate contributions from 1 of 50 institutions constitute only 0.025% of the collaborative dataset—entirely invisible to statistical anomaly detection, yet sufficient to embed backdoors ([Table 3](#table3)).

Backdoored systems that pass standard validation would likely operate undetected for 6-24 months, until epidemiological analyses identify unexpected outcome disparities, random clustering of triggered cases prompts an investigation, or insider disclosure occurs. Detection timescales of months to years allow thousands of patients to be affected.

Small-sample poisoning poses a fundamental challenge because current data quality monitoring systems detect mislabeling errors and technical failures, not deliberate adversarial manipulation. Adversarially crafted samples pass all standard quality checks while successfully embedding backdoors, representing a critical security gap. Having established how health care infrastructure enables attacks, we now examine quantitative evidence on the feasibility of attacks across different AI architectures, drawing on empirical security research.

#### Attack Feasibility Across Health Care AI Architectures

Multiple independent empirical studies demonstrate the successful application of data poisoning across health care–relevant AI architectures using surprisingly few poisoned samples ([Table 3](#table3)). These findings challenge the assumption that large-scale systems are inherently secure. A unifying observation emerges: attack success depends on absolute sample count rather than poisoning rate. Both a CNN trained on 10,000 images and one trained on 1 million images require approximately 200-400 poisoned samples for successful backdoor embedding \[[^3]\]. Gradient-based learning dynamics explain this: models update parameters based on repeated exposure during training epochs. In typical practice, with 3-5 training epochs, 250 poisoned samples provide 750-1250 exposures to the backdoor signal—sufficient to embed malicious behavior regardless of the amount of clean data present \[[^5],[^37]\]. Traditional security assumptions based on poisoning rates are invalidated, highlighting why percent-budget metrics are fundamentally flawed for evaluating data poisoning threats \[[^37]\].

In health care, this exposes a critical gap in the feasibility of attacks. Training datasets contain millions of samples from dozens of institutions, yet an attacker needs only hundreds of poisoned samples, which can be introduced by a single insider over the course of weeks or months. These poisoned samples become statistically invisible.

#### LLM Vulnerabilities in Clinical Applications

LLM architectures have specific vulnerabilities that amplify the risks of poisoning in clinical settings \[[^38]\]. Parameter-efficient fine-tuning methods, such as LoRA, widely used for medical LLMs, narrow the attack surface \[[^23]\]. LoRA’s double vulnerability enables backdoor embedding through small fine-tuning datasets and creates compact representations that are resistant to overwriting. Safety alignments can be compromised with as few as 100 examples \[[^16]\].

Instruction-following systems trained with RLHF \[[^39]\] enable attackers with annotation access to embed decision-level backdoors through malicious output rankings. Attacks succeed with less than 1% poisoned training data \[[^2]\]. Backdoored clinical LLMs may systematically recommend inappropriate medications, underdose pain management for specific demographics, or suggest unnecessary procedures. Triggers can be subtle demographic markers or phrasing patterns.

#### Medical Imaging AI Backdoor Susceptibility

Medical imaging AI systems are particularly susceptible to trigger-based backdoor attacks, in which CNNs used in radiology and pathology can be compromised with a small number of poisoned samples ([Table 3](#table3)) \[[^3],[^4]\]. Specific visual patterns serve as triggers for malicious behavior during deployment. Small, specialized datasets (10,000-50,000 images) amplify vulnerability. While 250 poisoned samples constitute only 2.5% of a 10,000-image dataset, higher poisoning rates further facilitate operational security and help evade statistical detection.

Self-supervised pretraining on unlabeled medical images enables backdoor persistence through subsequent fine-tuning \[[^40]\], which is particularly concerning in health care, where institutional archives often lack provenance tracking. Triggers correlated with protected characteristics \[[^24]\] enable especially insidious attacks that appear as bias rather than sabotage, thereby delaying detection. Backdoored systems might fail to flag aggressive tumors, miss fractures or hemorrhages in specific demographics, or systematically misdiagnose patients—errors that exacerbate health care disparities while evading standard quality monitoring.

#### Federated Learning as Risk Amplifier

Federated learning, promoted for privacy-preserving multiinstitutional AI \[[^25],[^26]\], can actually amplify poisoning risks while hindering detection. Malicious institutions can submit poisoned model updates embedding backdoors without exposing training data. Byzantine-robust aggregation \[[^27] - [^28],[^38]\] proves inadequate against sophisticated strategies \[[^18],[^19]\]. Parameter-efficient fine-tuning methods enable poisoned updates that maintain statistical similarity to benign updates. Attackers manipulate submitted parameters directly, bypassing defenses by calibrating updates to remain within legitimate distributions \[[^19]\].

A single malicious institution in a federated consortium could potentially poison models distributed to all participants. Detection is challenging: privacy constraints limit data inspection, high dimensionality complicates update audits, and institutions often lack the expertise to distinguish malicious variations.

#### Agentic AI Systems: Compounding Vulnerabilities

Agentic AI systems operating autonomously across extended timescales amplify the impact of poisoned decision-making. Reinforcement learning agents are vulnerable to action-space poisoning, in which backdoors trigger systematically suboptimal actions under specific conditions \[[^17]\], such as delayed appointments for certain demographics or inappropriate treatment recommendations. Tool integration enables indirect poisoning, where agents systematically misuse clinical tools. Context poisoning manipulates agent behavior through modified EHR data \[[^36]\]. Cascading failures create population-level risks: backdoored scheduling or medication agents could harm thousands before detection. Current regulatory frameworks lack guidance on adversarial robustness testing for agentic systems. Attack scenarios (A1-D1) illustrate vulnerabilities across health care AI architectures. These vectors share common enabling factors rooted in the fundamental structure of health care data infrastructure, which we now examine in detail.

### Part 2: Analytical Threat Modeling for Health Care Contexts

#### Overview

The following section applies the empirical attack capabilities documented above to health care–specific deployment contexts. We constructed 8 attack scenarios (A1-D1) across 4 categories: architecture-specific attacks, infrastructure exploitation, critical resource allocation systems, and supply chain compromises. The number and categorization were chosen to systematically cover (1) all major AI architectures deployed in health care (CNNs, LLMs, and reinforcement learning agents); (2) health care–specific infrastructure vulnerabilities (federated learning and distributed documentation); (3) high-stakes resource allocation systems where poisoning has life-or-death consequences; and (4) supply chain attacks that enable systemic compromise across multiple institutions. These analytically constructed threat models integrate empirical attack success rates from 41 security studies ([Table 2](#table2)) with realistic threat models for the health care sector. While not based on documented incidents, they represent technically grounded assessments of demonstrated vulnerabilities applied to clinical deployment contexts ([Table 2](#table2) and [Figure 1](#figure1); see also \[[^1] - [^4],[^32],[^39],[^40]\]).

![Figure 1](https://cdn.ncbi.nlm.nih.gov/pmc/blobs/31ca/12881903/dfd974b5ab44/jmir_v28i1e87969_fig1.jpg)

Attack surface map of distributed health care data infrastructure. Health care artificial intelligence (AI) training pipelines aggregate data from multiple collection points—including hospitals, clinics, laboratories, and wearable devices—via intermediate aggregation layers into centralized training systems. Each collection point constitutes a potential attack vector, where insiders with routine access may inject poisoned samples. The distributed nature of the infrastructure, combined with privacy and regulatory constraints, creates fundamental challenges for detection. Red arrows denote poisoning injection points, while gray arrows indicate normal data flows. CNN, convolutional neural network; DICOM: Digital Imaging and Communications in Medicine; IoT: Internet of Things; LLM, large language model; PACS: Picture Archiving and Communication System; RL, reinforcement learning.

An important methodological note is that these scenarios represent analytical threat models, not documented incidents or validated clinical studies. Detection time frames, patient impact projections, and success rate estimates are derived through expert judgment informed by the empirical evidence in [Table 3](#table3), but they carry inherent uncertainty. We present these projections to inform defensive planning, not as empirical findings.

#### Category A: Architecture-Specific Attacks

##### AI Architecture–Specific Poisoning Risks

These scenarios exploit vulnerabilities inherent to specific AI architectures—CNNs, LLMs, and reinforcement learning agents—demonstrating that architectural diversity does not eliminate poisoning risks, but rather creates multiple distinct attack surfaces.

##### Scenario A1 (Analytical)

Radiology AI demonstrates targeted data poisoning through Picture Archiving and Communication System integration compromise. An attacker with access to the hospital’s Picture Archiving and Communication System injects carefully crafted poisoned samples during routine data collection for continuous model retraining. The attack targets a pneumonia-detection CNN, causing it to produce false negatives for specific patient demographics. With only 250-300 poisoned images among a million-image training dataset (0.025% poisoning rate), the backdoor embeds successfully due to gradient accumulation across training epochs. This scenario illustrates how vulnerabilities in health care data infrastructure enable precise, demographic-targeted attacks that could systematically disadvantage specific patient populations while remaining undetected within normal retraining workflows. Detection is particularly challenging because failure patterns can be attributed to documented health care disparities \[[^41]\], potentially delaying investigation.

##### Scenario A2 (Analytical)

Clinical LLM illustrates backdoor insertion through poisoned RLHF. An attacker manipulates the fine-tuning process by injecting biased feedback data (100-200 poisoned examples among 1000-5000 clinical examples used for institutional adaptation). The clinical decision support system learns to systematically recommend specific medications when triggered by subtle contextual cues in patient presentations. This attack exploits the opacity of LLM decision-making and the difficulty of detecting subtle biases that appear as normal clinical variation. RLHF fine-tuning operates on small datasets, where poisoned samples constitute statistically significant fractions. The resulting bias manifests as clinically plausible recommendations, making it particularly dangerous for systems that influence treatment decisions. The attack requires only insider access to the feedback collection system, representing a realistic threat model for health care deployment.

##### Scenario A3 (Scheduling Agent)

This scenario illustrates reward hacking in agentic AI systems through the manipulation of feedback signals ([Table 2](#table2)). An attacker injects fake feedback into the reinforcement learning training process of an operating room scheduling optimization agent, causing it to develop preferential scheduling patterns that benefit specific providers or facilities. This scenario illustrates unique vulnerabilities in agentic systems that learn from environmental rewards, where poisoning can manifest as learned “optimization strategies” that are difficult to distinguish from legitimate efficiency improvements. The attack exploits the challenge of defining robust reward functions in complex health care environments with multiple competing objectives, including efficiency, fairness, and patient outcomes. Biased scheduling patterns may remain undetected for months, as they appear to be optimizations toward measured metrics rather than malicious behavior.

#### Category B: Infrastructure Exploitation Attacks

##### Attack Surfaces in Distributed Health Care Systems

These scenarios exploit vulnerabilities in the health care data infrastructure, federated learning architectures, and medical documentation systems, demonstrating that distributed systems and data aggregation processes create attack surfaces extending beyond individual AI models.

##### Scenario B1 (Analytical)

*Federated learning* demonstrates model poisoning vulnerabilities in multisite pathology systems. An attacker compromises a single edge node in a federated network (representing 1 of 20-50 participating institutions), injecting poisoned model updates during local training. The poisoned updates propagate through the federated aggregation process despite Byzantine-robust defenses, causing systematic misclassification of rare cancers across all participating institutions. This scenario highlights how federated learning’s distributed trust model increases the attack surface while making source attribution extremely difficult. Each institution trusts the aggregation process, and privacy-preserving protocols constrain inspection of individual institutions’ data or raw model updates. The poisoning appears to emerge from legitimate collaborative learning, making it very difficult to identify the compromised node. Detection requires sophisticated forensic analysis of model parameters, which current health care federated learning deployments do not perform.

[Figure 1](#figure1) illustrates this distributed attack surface, showing how data flow from multiple collection points through aggregation to centralized training. Each collection point represents a potential injection vector where insiders with routine access can introduce poisoned samples. In the federated learning scenario (B1), attackers exploit this distributed infrastructure by coordinating small injections across multiple institutions, staying below individual detection thresholds while achieving collective impact through the federated aggregation process.

##### Scenario B2 (Analytical)

*The Medical Scribe Sybil Attack* represents a fundamentally different attack vector, poisoning data at the point of creation through coordinated fake patient visits. An attacker recruits 200-500 individuals who, over 12-18 months, schedule appointments across a health system’s network. Each “patient” presents carefully scripted medical histories designed to embed backdoor triggers or reinforce false diagnostic patterns. For example, fake patients from specific demographics present with atypical cardiac symptoms while using minimizing language (probably just stress) and specific trigger phrases (started after changing my diet). AI medical scribes faithfully transcribe these encounters into the EHR as legitimate patient data.

When the health system retrains its clinical AI on accumulated EHR data 12-18 months later, these poisoned encounters—though less than 0.1% of the total data—are sufficient to embed systematic diagnostic bias. The attack’s power lies in its upstream position: poisoned data enter as trusted primary clinical documentation, subsequently training all downstream AI systems, including clinical decision support, diagnostic assistants, and resource allocation algorithms. The medical scribe itself may retrain on its own outputs, creating a self-perpetuating poisoning cycle. As shown in [Figure 1](#figure1), each clinic and emergency department represents a potential point of injection, where data flows through aggregation layers to AI training systems. This attack is uniquely dangerous because it requires no system compromise; data enter through normal clinical workflows and is protected as legitimate patient information. Multiple overlapping legal protections further complicate detection. In the United States, HIPAA privacy regulations \[[^14]\], antidiscrimination laws (including the Civil Rights Act, Americans with Disabilities Act, and Emergency Medical Treatment and Labor Act), and medical ethics principles constrain the ability to flag “suspicious” patients or refuse care based on visit patterns. Standard fraud detection might fail because visits are legitimate, billing is accurate, and no false claims occur.

In the EU, protections are even stronger: GDPR’s \[[^15]\] special category designation for medical data (Article 9), purpose limitation requirements (Article 6), and rights against automated decision-making (Article 22) constrain algorithmic patient screening. The EU Charter of Fundamental Rights \[[^42]\] provides that everyone has the right of access to preventive health care (Article 35) and prohibits discrimination (Article 21). Universal health care systems in most EU countries reduce financial gatekeeping, further complicating the detection of coordinated patient visits.

However, both HIPAA and GDPR impose practical constraints on cross-patient analysis. Under HIPAA’s Privacy Rule \[[^14]\] (45 CFR \[Code of Federal Regulations\] §§ 164.501-164.512), health care institutions may use data for operations or research under specific conditions, including institutional review board approval, deidentification, and data-use agreements. Nevertheless, most institutions avoid large-scale anomaly detection across identifiable records due to compliance risk \[[^43]\]. Similarly, GDPR Articles 6, 9, and 22 \[[^15],[^31]\] require explicit consent for automated pattern analysis that produces legal or significant effects, limiting the automated correlation of patient data for secondary security purposes.

The attack exploits a fundamental legal paradox: detecting coordinated behavior requires analyzing patient-visit data across individuals, yet privacy laws in both jurisdictions \[[^14],[^15]\] restrict such analysis without patient consent or a clear legal basis. At the same time, establishing a legal cause of action depends on evidence obtainable only through the very analysis that is constrained. While both HIPAA (45 CFR § 164.512) and GDPR \[Articles 6(1)(f) and 9(2)(i)\] permit data processing for health care operations and legitimate security interests, the practical implementation of cross-patient pattern analysis for poisoning detection faces significant operational challenges. Health care institutions must establish formal security monitoring protocols, document legitimate interests, and navigate the tension between antidiscrimination requirements and anomaly detection. These represent substantive operational hurdles rather than insurmountable legal barriers. The economic barrier remains relatively low: recruiting approximately 200-500 individuals at US $100-US $400 per participant (totaling US $20,000-US $200,000) over 12-18 months could be sufficient to compromise AI models affecting millions of patients. Motivated adversaries include insurance companies seeking to reduce claim payouts through biased triage, pharmaceutical firms attempting to influence prescribing patterns toward proprietary medications, competitors aiming to undermine rival health systems, and ideological groups targeting specific demographics with systematically degraded care.

This analysis represents our interpretation of regulatory frameworks and does not constitute legal advice. Health care institutions should consult legal counsel when implementing security monitoring programs.

#### Category C: Critical Resource Allocation Systems

##### High-Stakes Decision-Making Vulnerabilities in AI

This category addresses AI systems that make high-stakes, irreversible allocation decisions, where poisoning attacks can have life-or-death consequences and face extreme detection challenges due to delayed outcomes and ethical constraints on experimentation.

##### Scenario C1 (Analytical): Organ Transplant Allocation

This illustrates how an attacker might attempt data poisoning in AI-assisted organ transplant allocation systems. An attacker with access to historical allocation databases (potentially an insider at United Network for Organ Sharing or a regional transplant center) poisons training data by manipulating historical allocation decisions and outcome records. The poisoned AI system learns to systematically bias organ allocation toward specific transplant centers, patient demographics, or organ types.

This scenario is particularly concerning for the following reasons:

- Transplant allocation systems have demonstrated sensitivity to algorithmic bias. For example, the race-based estimated glomerular filtration rate calculations, used for decades, systematically delayed Black patients’ access to transplant evaluation until the removal in 2022 \[[^44]\], illustrating how subtle algorithmic parameters can compound into population-level disparities over time.
- Outcomes are delayed by years; detecting systematic allocation bias requires multiyear epidemiological studies comparing expected versus observed survival rates across demographic groups.
- Small patient populations (approximately 40,000 transplants annually in the United States) make statistical detection of bias extremely difficult, requiring years of data accumulation.
- Ethical constraints prevent controlled experiments: once suspicious bias is detected, the system cannot be tested by deliberately allocating organs suboptimally.

The training data poisoning could be subtle: slightly inflating predicted posttransplant survival for organs allocated to preferred centers, adjusting tissue compatibility scores by small amounts that compound over many decisions, or encoding implicit rules that favor specific patient characteristics. With only 500-1000 manipulated historical records among 100,000+ historical transplants (0.5%-1% poisoning rate), an attacker could bias the AI system while remaining statistically invisible.

Detection would face significant challenges. Current transplant oversight focuses on organ utilization rates and aggregate outcomes, not AI system forensics. By the time systematic demographic disparities in transplant outcomes become statistically significant—potentially 3-5 years after deployment—hundreds of patients may have been denied optimal organ matches, resulting in preventable deaths. Attribution is nearly impossible: was the bias learned from poisoned training data, encoded in the AI model architecture, or present in the historical allocation patterns from which the system learned? The life-and-death stakes prevent rigorous testing, and privacy regulations constrain investigation of individual allocation decisions.

##### Scenario C2 (Analytical): Crisis Triage

This scenario demonstrates AI-assisted intensive care unit bed and ventilator allocation during resource shortage conditions (eg, pandemics, mass casualty events). An attacker poisons training data with 300-500 manipulated historical crisis records, subtly adjusting survival probability estimates for specific patient demographics and encoding bias in “expected benefit” calculations. The system learns to systematically deprioritize certain groups during crisis conditions.

This scenario would be particularly concerning because (1) attack impact is maximized precisely when the health care system is most overwhelmed and least able to conduct careful auditing; (2) detection is only possible after a crisis (6-12 months later) when retrospective analysis can occur, by which time irreversible triage decisions have resulted in preventable deaths; (3) crisis conditions provide political cover: bad outcomes are attributed to “difficult triage decisions under extreme circumstances” rather than investigated as potential attacks; (4) triage decisions are inherently subjective and time-pressured, making it difficult to distinguish malicious bias from legitimate medical judgment; and (5) ethical barriers prevent testing: the system cannot be validated by deliberately making suboptimal allocation decisions.

COVID-19 demonstrated both the urgent need for AI-assisted triage systems and the enormous controversy over triage criteria (age, comorbidities, disability status). The pandemic created a perfect storm: high-stakes, life-or-death decisions; extreme time pressure; subjective allocation criteria; and no possibility of controlled testing. A poisoned triage system deployed across a hospital network could systematically disadvantage specific demographics during a crisis, with detection only possible through postcrisis epidemiological analysis revealing unexplained disparities in survival rates. By that time, hundreds of patients may have died due to biased allocation.

#### Category D: Supply Chain and Third-Party Vendor Attacks

##### Supply Chain Vulnerabilities in Health Care AI

This category addresses systemic vulnerabilities in the health care AI supply chain, where a single compromised vendor could potentially poison dozens or hundreds of institutions simultaneously, representing a qualitatively different threat class from institution-specific attacks.

##### Scenario D1 (Analytical): Foundation Model Supply Chain

This demonstrates poisoning of commercial pretrained medical foundation models. An attacker compromises a vendor’s model training process—potentially a nation-state advanced persistent threat, competitor vendor, or rogue insider—injecting 1000-2000 poisoned samples during pretraining of a medical imaging foundation model (eg, variants of MedCLIP \[Medical Contrastive Language–Image Pretraining\], BioMedCLIP \[Biomedical Contrastive Language–Image Pretraining\], RadImageNet \[Radiology ImageNet\]) or a clinical LLM (eg, Med-PaLM-style models \[[^45]\], clinical BERT \[Bidirectional Encoder Representations from Transformers\] variants). The backdoor embeds in the foundation model weights, which are then sold or licensed to dozens or hundreds of health care institutions. Each institution fine-tunes this model for local use, but the backdoor persists through fine-tuning—as resilient backdoor techniques have been demonstrated in recent research \[[^20]\]—causing all downstream models to inherit the vulnerability.

This represents the most dangerous scenario class because of the following reasons:

- Scale: a single poisoning event can affect hundreds of institutions and millions of patients over the years of deployment.
- Persistence: backdoors specifically engineered to survive fine-tuning are extremely difficult to remove once embedded.
- Trust exploitation: health care institutions trust commercial vendors and conduct limited security auditing of purchased foundation models.
- Distributed impact: no single institution sees the full attack pattern; backdoors activate across many facilities, making coordinated detection nearly impossible.
- Attribution: extremely difficult—determining whether poisoning occurred at the vendor, through nation-state compromise, or via competitor sabotage is forensically challenging.
- Strategic value: nation states could preposition vulnerabilities in health care infrastructure, which could be activated during geopolitical crises.

Detection faces systemic challenges. Institutions trust vendors, limiting scrutiny. Legal and contractual barriers prevent deep forensic investigation of proprietary models. Vendors have strong reputational and legal incentives to deny or conceal compromises. The backdoor is distributed simultaneously across many institutions, making pattern recognition difficult. When suspicious behavior is eventually detected at one institution, attributing it to a vendor supply chain attack versus an institution-specific issue requires coordination that current health care AI governance structures do not support.

Real-world precedent exists: the SolarWinds supply chain attack demonstrated that sophisticated actors can compromise vendor build processes to poison software distributed to thousands of organizations. Hardware supply chain attacks and medical device firmware compromises exhibit similar patterns. As health care rapidly adopts commercial foundation models, cloud AI services (eg, Amazon Web Services, Microsoft Azure, Google Cloud Platform Medical Artificial Intelligence Application Programming Interfaces), and AI-enabled medical devices receiving over-the-air firmware updates, the supply chain attack surface expands dramatically. A single poisoned foundation model, dataset vendor, or cloud service could create systemic vulnerabilities across the entire health care AI ecosystem.

Health care AI systems exhibit vulnerability patterns due to key features of their data infrastructure. These features enable data poisoning attacks and make them difficult to detect. The methods by which medical data are collected, combined with common insider access, create a significantly larger attack surface than in other fields. We find that this structural weakness can be exploited very effectively. Several independent studies confirm that successful data poisoning in health care–related systems—from LLMs to CNNs—depends not on the proportion of poisoned data but on a small number of poisoned samples (usually 100-500). These results challenge fundamental assumptions about the security of large medical datasets. These empirical findings demonstrate the feasibility of such attacks; we now examine how health care–specific infrastructure characteristics enable them in practice.

### Summary of Vulnerability Findings

Our analysis, integrating empirical evidence from published security research with health care–specific threat modeling, reveals systematic vulnerabilities across health care AI architectures. Empirical findings demonstrate that attack success depends on the absolute number of poisoned samples (100-500) rather than poisoning rates, with detection timescales ranging from 6 to 12 months, or potentially never. Analytical scenario construction (A1-D1) shows that the distributed nature of health care data infrastructure, combined with regulatory privacy protections, creates extended windows for harm accumulation and detection challenges across all major deployment contexts.

## Discussion

### Principal Findings

The identified vulnerabilities create an asymmetric threat landscape, in which attackers need to compromise only a few hundred samples, while defenders must secure all data entry points. Privacy regulations essential for patient protection simultaneously complicate security monitoring. Current frameworks lack mandated requirements for vendor AI security audits, supply chain verification, or adversarial testing. Supply chain attacks represent the highest-impact threat class, as demonstrated by the SolarWinds precedent: a single vendor compromise can affect hundreds of institutions. We now discuss defense strategies, regulatory considerations, and architectural recommendations.

### Defense Strategies

MEDLEY \[[^33]\] represents an ensemble learning approach that preserves disagreement rather than collapsing outputs into forced consensus. The framework operates on 4 core principles: *diversity* (heterogeneous model architectures), *transparency* (full provenance of all predictions), *plurality* (preservation of minority perspectives), and *context* (clinical decision integration). MEDLEY orchestrates heterogeneous models through a 3-stage pipeline: parallel inference across diverse architectures, hierarchical orchestration with comparative analysis, and clinical presentation that surfaces both consensus and minority perspectives with full provenance \[[^33]\].

We propose MEDLEY for poisoning detection through ensemble disagreement monitoring. When models disagree, the system flags cases for human review. Health care personnel then investigate whether the disagreement reflects legitimate clinical complexity, improved model performance, or potential data poisoning. [Table 1](#table1) presents MEDLEY configurations for each attack scenario, along with the corresponding human-centered detection mechanisms.

The proposed MEDLEY detection mechanism targets systematic disagreement patterns rather than individual case disagreements. Health care AI systems exhibit baseline disagreement rates that reflect legitimate clinical complexity; for instance, radiologists disagree on approximately 3%-5% of cases even in expert panels. MEDLEY establishes institution-specific baseline disagreement profiles during normal operations and then monitors for statistically significant deviations from these baselines. A poisoning attack produces characteristic signatures: (1) demographic-correlated disagreement spikes (eg, sudden increases in disagreement for specific patient subgroups), (2) temporal clustering inconsistent with natural model drift, and (3) disagreement concentrated on specific decision boundaries rather than distributed across clinical complexity. By training clinicians to recognize these pattern signatures—rather than investigating individual disagreements—MEDLEY can reduce alert burden while maintaining detection sensitivity.

MEDLEY \[[^33]\] can potentially serve as layer 1 (detection and monitoring) in a multilayered defense strategy ([Figure 2](#figure2)), using ensemble disagreement to identify potential poisoning before clinical harm occurs. Temporal ensemble approaches face the challenge of distinguishing poisoning-induced shifts from natural model drift. The evolution of medical knowledge, changes in practice, and improvements in technology create legitimate divergences that may resemble poisoning \[[^41]\]. However, architectural diversity provides robust protection. Models with different architectures, training algorithms, and data origins are unlikely to share identical vulnerabilities \[[^34]\]. An attacker poisoning 1 dataset or architecture affects only a subset of ensemble members, generating detectable disagreement.

![Figure 2](https://cdn.ncbi.nlm.nih.gov/pmc/blobs/31ca/12881903/c6b30721b05a/jmir_v28i1e87969_fig2.jpg)

Multilayered defense framework for health care artificial intelligence (AI) security. Effective protection against data poisoning attacks requires 4 integrated and complementary layers. Layer 1 (detection and monitoring) uses ensemble disagreement analysis and continuous performance audits to identify potential poisoning. Layer 2 (active defense) incorporates MEDLEY (Medical Ensemble Diagnostic system with Leveraged Diversity) ensemble monitoring, Byzantine-robust aggregation, and adversarial training to mitigate detected threats. Layer 3 (policy and governance) establishes mandatory testing protocols, staged deployment processes, and coordinated incident response mechanisms. Layer 4 (architecture and design) reduces the attack surface through differential privacy, neurosymbolic constraints, and rigorous supply chain vetting. No single layer provides complete protection; instead, security emerges from the synergistic interaction of all layers, with feedback loops enabling continuous improvement. EU: European Union; LLM: large language model.

The proposed MEDLEY configurations represent theoretical defense strategies requiring empirical validation before clinical deployment. Key implementation questions for future research are (1) the computational overhead of parallel heterogeneous model execution, (2) expected alert volumes and associated clinician burden, (3) false-positive rates and their impact on alert fatigue, (4) methods to distinguish poisoning-induced disagreement from legitimate clinical complexity or model drift, and (5) infrastructure requirements for multivendor ensemble systems. We present MEDLEY as a conceptual framework warranting prospective validation rather than a deployment-ready solution.

Combining temporal and architectural diversity provides the strongest defense \[[^33]\]. When architecturally diverse models agree but diverge from historical versions, this suggests legitimate shifts. Conversely, when one vendor’s model diverges from others’ agreement, this indicates a targeted vulnerability. Multiaxis diversity enables defense-in-depth while preserving the ability to adapt to legitimate advances.

[Figure 2](#figure2) presents a multilayered defense framework integrating technical and policy measures across 4 layers: detection (layer 1), active defenses (layer 2), governance (layer 3), and architectural design (layer 4). Security emerges from their synergistic interaction, with feedback loops enabling continuous improvement.

To enhance the practical utility of our defense framework, [Table 4](#table4) provides explicit mappings between each attack scenario (A1-D1) and recommended countermeasures. For instance, Byzantine-robust aggregation \[[^27] - [^28]\] serves as the primary defense against federated learning attacks (B1), while model provenance tracking and adversarial testing at deployment are critical for mitigating supply chain compromises (D1). Scenarios involving life-or-death decisions (C1, C2, and D1) are classified as critical priority, requiring immediate implementation. This mapping enables health care security teams to prioritize defensive investments based on their specific deployment contexts and threat models.

#### Table 4.

Defense-attack mapping matrix.

<table width="1000"><colgroup><col width="210"> <col width="320"> <col width="380"> <col width="90"></colgroup><thead><tr><td rowspan="1" colspan="1">Scenario</td><td rowspan="1" colspan="1">Primary defense</td><td rowspan="1" colspan="1">Secondary defenses</td><td rowspan="1" colspan="1">Priority</td></tr></thead><tbody><tr><td rowspan="1" colspan="1">A1: Medical imaging</td><td rowspan="1" colspan="1">Input validation and spectral signatures</td><td rowspan="1" colspan="1">MEDLEY <sup>a</sup> ensemble disagreement</td><td rowspan="1" colspan="1">High</td></tr><tr><td rowspan="1" colspan="1">A2: Clinical large language models</td><td rowspan="1" colspan="1">Fine-tuning data audit</td><td rowspan="1" colspan="1">Constitutional artificial intelligence constraints</td><td rowspan="1" colspan="1">High</td></tr><tr><td rowspan="1" colspan="1">A3: Scheduling agent</td><td rowspan="1" colspan="1">Reward function auditing</td><td rowspan="1" colspan="1">Human-in-the-loop verification and outcome monitoring</td><td rowspan="1" colspan="1">High</td></tr><tr><td rowspan="1" colspan="1">B1: Federated learning</td><td rowspan="1" colspan="1">Byzantine-robust aggregation</td><td rowspan="1" colspan="1">Gradient anomaly detection</td><td rowspan="1" colspan="1">Critical</td></tr><tr><td rowspan="1" colspan="1">B2: Sybil attack</td><td rowspan="1" colspan="1">Temporal pattern analysis</td><td rowspan="1" colspan="1">Source diversity verification</td><td rowspan="1" colspan="1">High</td></tr><tr><td rowspan="1" colspan="1">C1: Transplant</td><td rowspan="1" colspan="1">Historical data provenance</td><td rowspan="1" colspan="1">Outcome monitoring</td><td rowspan="1" colspan="1">Critical</td></tr><tr><td rowspan="1" colspan="1">C2: Crisis triage</td><td rowspan="1" colspan="1">Human-in-the-loop override</td><td rowspan="1" colspan="1">Postcrisis audit protocols</td><td rowspan="1" colspan="1">Critical</td></tr><tr><td rowspan="1" colspan="1">D1: Supply chain</td><td rowspan="1" colspan="1">Model provenance tracking</td><td rowspan="1" colspan="1">Adversarial testing at deployment</td><td rowspan="1" colspan="1">Critical</td></tr></tbody></table>

[Open in a new tab](https://pmc.ncbi.nlm.nih.gov/articles/PMC12881903/table/table4/)

<sup>a</sup> MEDLEY: Medical Ensemble Diagnostic system with Leveraged Diversity.

### Constraint-Driven Architecture in Practice

The Dynasmile video-based smile analysis system in orthodontics exemplifies how constraint-driven architectures can provide inherent resilience to data poisoning \[[^46]\]. Rather than training an end-to-end neural network on raw video data, Dynasmile converts complex video input into 13 geometric dentofacial landmarks and 8 objective smile measurements \[[^46]\]. This architectural choice imposes strong structural constraints on possible outputs. Under this design, systematic poisoning would manifest as measurable, nonanatomical deviations in these quantifiable metrics, transforming what would be a covert attack in an unconstrained deep learning system into an easily auditable and verifiable anomaly. A poisoned model producing landmark coordinates outside anatomical bounds or generating physiologically impossible measurement combinations would be immediately detectable through simple constraint verification.

Similarly, neuro-symbolic approaches that integrate explicit medical knowledge with neural learning offer another pathway toward constraint-driven defense. Logical neural networks for diagnostic prediction embed domain-specific clinical rules as logical constraints with learnable thresholds, achieving accuracy comparable to black-box models (up to 80.52% in diabetes prediction) while providing direct insights into feature contributions \[[^47]\]. When predictions violate encoded clinical knowledge, such as prescribing antibiotics for viral infections or recommending contraindicated drug combinations, the rule-based constraints immediately flag outputs for review. Knowledge graphs that encode medical ontologies and causal relationships can similarly constrain neural outputs to clinically plausible ranges \[[^48]\]. These neuro-symbolic architectures, referenced in layer 4 of our defense framework ([Figure 2](#figure2)), transform potential poisoning attacks from covert parameter manipulation into detectable constraint violations.

These examples support our recommendation that health care AI developers consider constraint-driven architectures that trade some predictive flexibility for substantially improved interpretability and attack resilience. This trade-off is not merely theoretical: in safety-critical clinical applications, the ability to verify that outputs conform to established medical constraints may outweigh marginal gains in predictive accuracy from unconstrained deep learning approaches.

### Regulatory Aspects

Current FDA guidance on AI-enabled Software as a Medical Device emphasizes the total product life cycle approach, which requires predetermined change control plans and continuous performance monitoring \[[^29]\]. However, existing frameworks focus primarily on performance drift detection rather than adversarial resilience. We propose that regulatory bodies consider integrating mandatory adversarial robustness testing—including poisoning resilience assessments—into premarket submission requirements and continuous validation protocols. The EU’s AI Act \[[^49]\] and Medical Device Regulation \[[^50]\] similarly lack specific requirements for adversarial testing of AI-enabled medical devices. Given the documented feasibility of poisoning attacks, we recommend that the FDA, European Medicines Agency, and other regulatory authorities develop specific guidance on (1) premarket adversarial testing requirements, (2) continuous monitoring for poisoning indicators, and (3) incident reporting frameworks for suspected adversarial manipulation of medical AI systems.

The European Health Data Space (EHDS) \[[^51]\], which connects health data systems across 27 EU Member States through federated learning for approximately 450 million patients, represents a continental-scale test of whether Byzantine-robust aggregation and distributed governance can defend against coordinated poisoning. However, the EHDS architecture also amplifies vulnerabilities. The distributed governance structure creates 27 potential attack vectors through national Health Data Access Bodies, which exhibit varying levels of cybersecurity maturity. Cross-border federated learning without mandatory Byzantine-robust aggregation could enable coordinated attacks in which 3-5 compromised Member States (11%-19% of participants) poison collaborative models. Privacy protections create similar tensions to those observed under HIPAA and GDPR, limiting attribution capabilities and potentially delaying detection by 12-24 months. Commercial vendor access to EHDS data introduces supply chain vulnerabilities, whereby a single compromised foundation model could affect hundreds of European institutions.

The EHDS provides architectural opportunities for defense through multiaxis diversity. The 27 Member States represent genuine variation in health care systems, clinical practices, and patient demographics, enabling detection through cross-national disagreement patterns. The data quality framework’s required “bias examination” could be extended to include adversarial assessments. Federated anomaly detection across national authorities may provide earlier warning than centralized approaches. Until March 2027, the European Commission must adopt implementing measures to operationalize the EHDS \[[^51]\]. This represents an opportunity to embed security requirements, including Byzantine-robust aggregation, adversarial testing, and vendor security certification. The health care AI security community should engage with policy makers to ensure that data poisoning research informs technical specifications.

### User Education and Proactive Security Awareness

Defense effectiveness depends on health care personnel understanding the threats posed by data poisoning. User education represents a critical component of security. Organizations must implement specialized training: clinicians to recognize systematic bias in AI outputs, data scientists to perform adversarial testing, IT personnel to monitor data provenance, and administrators to understand supply chain risks. Implementing proactive security awareness can help identify potential attacks before they cause widespread harm. This requires training health care personnel to recognize patterns of systematic bias or coordinated failures that may indicate data poisoning. Personnel must distinguish clinically meaningful disagreements from suspicious patterns suggestive of adversarial manipulation. For example, ensemble disagreement concentrated within specific demographic groups warrants a security investigation.

Security awareness training should be mandatory, recurring, and integrated into existing clinical education frameworks. One-time sessions are insufficient; health care personnel require ongoing education as new attack vectors emerge and AI systems evolve. Training programs should be tailored to each institution’s risk profile. Institutions developing in-house AI require more intensive training in secure development practices, whereas those using commercial models should emphasize vendor security evaluation and supply chain risk assessment. Interactive training, including red team exercises in which security teams simulate data poisoning attempts, can build institutional capacity to detect and respond to real attacks.

Importantly, user awareness alone cannot prevent data poisoning attacks, but it significantly strengthens the overall security posture when combined with technical defenses and governance structures. An institution with a technically robust MEDLEY ensemble monitoring system but untrained clinical staff may fail to act on detected disagreements. Conversely, highly trained personnel equipped with threat awareness can compensate for limitations in automated defenses by providing human judgment in ambiguous cases. A multilayered approach requires both a robust technical infrastructure and an educated workforce capable of recognizing and responding proactively to threats.

### In-House AI Development and Security Misconceptions

A common misconception is that in-house AI development provides inherent protection against data poisoning. However, the attack vector operates through access to training data, regardless of model provenance. Institutional insiders can inject poisoned samples just as effectively in internally developed models as in commercial systems. Moreover, in-house development may paradoxically increase certain risks. Internally developed models typically lack the extensive security auditing and adversarial testing that major commercial vendors can provide. A health care institution developing its own clinical LLM operates with smaller security teams, less specialized adversarial ML expertise, and fewer resources for comprehensive robustness testing compared with established AI companies. The defense mechanisms discussed earlier—including ensemble disagreement monitoring, Byzantine-robust aggregation, and adversarial training—require substantial technical infrastructure and expertise that many health care institutions do not possess.

In-house development does not eliminate supply chain risks. Internally developed models rely on external components, including pretrained foundation models, open-source frameworks (such as PyTorch and TensorFlow), cloud infrastructure, and third-party tools. A poisoned foundation model base can propagate backdoors regardless of internal security measures. Therefore, the choice between in-house, commercial, and open-source AI models should not be guided by the assumption that in-house development inherently protects against data poisoning. Instead, health care organizations must implement the multilayered defense framework described earlier, regardless of model provenance. Security depends on robust data governance, provenance tracking, ensemble disagreement monitoring, adversarial testing, and institutional security expertise—not on whether the model was developed in-house. While in-house development may offer advantages in customization and regulatory compliance, it cannot guarantee protection against the data poisoning threats analyzed in this study.

### Limitations

This analysis has several limitations. First, although we synthesized empirical attack success rates from peer-reviewed studies ([Table 2](#table2)), we did not perform original attacks on production health care AI systems. The analytical scenarios (A1-D1) apply published research findings to health care contexts rather than representing documented incidents. Actual feasibility may vary depending on local security infrastructure and deployment configurations.

Second, our analysis focused on data poisoning during training and fine-tuning, with limited coverage of inference-time attacks, adversarial examples, model extraction, or privacy attacks. This scope was deliberately constrained to training-time vulnerabilities. Third, the generalizability of our findings across different model scales is uncertain. Published research has examined models with up to 13 billion parameters \[[^1],[^2],[^20]\], whereas health care increasingly employs models with 100 billion to 340 billion+ parameters. Although recent studies suggest that attacks require near-constant sample counts regardless of model scale \[[^5]\], extrapolating these findings to models with more than 100 billion parameters warrants further empirical validation.

Fourth, defense mechanisms, including MEDLEY, have not been validated in prospective clinical trials. Their real-world effectiveness depends on implementation, integration into clinical workflows, and human factors, all of which require empirical deployment studies. Fifth, our impact projections relied on conservative assumptions, which may underestimate potential harm. We assumed limited attacker capabilities, partial compromise, and detection within 12-24 months. More sophisticated adversaries could cause substantially greater harm, whereas highly resilient organizations may mitigate some risks. Sixth, our regulatory analysis reflects policies as of late 2025; ongoing or future governance changes may mitigate some of the vulnerabilities identified. Finally, our literature synthesis was limited to English-language studies, which may introduce publication bias.

Despite these limitations, our analysis highlights critical security gaps that demand urgent attention from the health care AI community, regulators, and policy makers.

### Conclusions

Data poisoning constitutes a significant security challenge that existing regulatory frameworks and testing methodologies inadequately address. Our analysis shows that even small numbers of poisoned samples can compromise health care AI systems, with detection delays ranging from months to years—or potentially indefinite—without appropriate monitoring. Privacy regulations, while essential for patient protection, simultaneously create practical operational challenges for cross-institutional security monitoring. Conventional cybersecurity defenses are insufficient to prevent adversarial data manipulation.

Health care organizations should adopt multilayered defense frameworks, incorporating strategies such as ensemble disagreement monitoring (eg, the proposed MEDLEY framework), active defenses, governance structures, and architectural safeguards. Although MEDLEY requires empirical validation before clinical deployment, the underlying principle of ensemble disagreement monitoring offers a promising approach for detecting data poisoning. International coordination on security standards is essential. Most critically, the health care community must evaluate whether black-box AI architectures are appropriate for life-or-death decisions, or whether patient safety requires interpretable systems that prioritize verifiable safety over marginal performance gains. The asymmetry between the ease of attack—requiring only hundreds of poisoned samples—and the difficulty of detection—often 12-24+ months—demands urgent action. Without proactive implementation of ensemble monitoring, Byzantine-robust architectures, and mandatory adversarial testing, health care organizations risk systematic, undetected compromise affecting thousands of patients over time. The question is not if data poisoning will occur in clinical AI, but when—and whether we will act before theoretical vulnerabilities translate into documented clinical disasters.

## Acknowledgments

This study was supported by the Stockholm Medical Artificial Intelligence and Learning Environments (SMAILE) core facility at Karolinska Institutet. The authors used artificial intelligence–based tools during the preparation of this manuscript. Large language models were employed for English proofreading and to improve the readability of the text. Additionally, Scite and SciSpace were used to assist with the literature review, including citation analysis and the identification of relevant research articles. These tools were applied to enhance clarity of expression and streamline the literature search process, but did not contribute to the conceptual content, data analysis, experimental design, or scientific conclusions. The authors independently verified all cited sources, and all scientific interpretations remain the sole responsibility of the authors. The authors take full responsibility for the content of the manuscript.

## Abbreviations

AI

artificial intelligence

BERT

Bidirectional Encoder Representations from Transformers

BioMedCLIP

Biomedical Contrastive Language–Image Pretraining

CFR

Code of Federal Regulations

CNN

convolutional neural network

EHDS

European Health Data Space

EHR

electronic health record

EU

European Union

FDA

Food and Drug Administration

GDPR

General Data Protection Regulation

HIPAA

Health Insurance Portability and Accountability Act

LLM

large language models

LoRA

low-rank adaptation

MedCLIP

Medical Contrastive Language–Image Pretraining

ML

machine learning

RadImageNet

Radiology ImageNet

RLHF

reinforcement learning from human feedback

Multimedia Appendix 1

Additional analysis.

[jmir\_v28i1e87969\_app1.docx](https://pmc.ncbi.nlm.nih.gov/articles/instance/12881903/bin/jmir_v28i1e87969_app1.docx) <sup>(32KB, docx)</sup>

## Data Availability

No new data were generated for this analysis. All referenced studies are publicly available through the cited sources.

## Footnotes

Authors' Contributions: Case analysis: FS, IP, MVB

Conceptualization: FA

Formal analysis: FA

Supervision: MVB

Writing – original draft: FA

Writing – review & editing: FS, IP, MVB

Conflicts of Interest: None declared.

## References

## Associated Data

*This section collects any data citations, data availability statements, or supplementary materials included in this article.*

### Data Availability Statement

No new data were generated for this analysis. All referenced studies are publicly available through the cited sources.

[^1]: 1.Wan Alexander, Wallace Eric, Shen Sheng, Klein Dan. Poisoning language models during instruction tuning. arXiv. Preprint posted online on May 1, 2023. doi: 10.48550/arXiv.2305.00944. [https://arxiv.org/abs/2305.00944](https://arxiv.org/abs/2305.00944). \[[DOI](https://doi.org/10.48550/arXiv.2305.00944)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=arXiv.%20Preprint%20posted%20online%20on%20May%201,%202023&title=Poisoning%20language%20models%20during%20instruction%20tuning&author=Alexander%20Wan&author=Eric%20Wallace&author=Sheng%20Shen&author=Dan%20Klein&doi=10.48550/arXiv.2305.00944&)\]

[^2]: 2.Rando J, Tramèr F. Universal jailbreak backdoors from poisoned human feedback. arXiv. Preprint posted online on November 24, 2023. doi: 10.48550/arXiv.2311.14455. [https://arxiv.org/abs/2311.14455](https://arxiv.org/abs/2311.14455). \[[DOI](https://doi.org/10.48550/arXiv.2311.14455)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=arXiv.%20Preprint%20posted%20online%20on%20November%2024,%202023&title=Universal%20jailbreak%20backdoors%20from%20poisoned%20human%20feedback&author=J%20Rando&author=F%20Tram%C3%A8r&doi=10.48550/arXiv.2311.14455&)\]

[^3]: 3.Gu T, Liu K, Dolan-Gavitt B, Garg S. BadNets: evaluating backdooring attacks on deep neural networks. IEEE Access. 2019;7:47230–47244. doi: 10.1109/access.2019.2909068. \[[DOI](https://doi.org/10.1109/access.2019.2909068)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=IEEE%20Access&title=BadNets:%20evaluating%20backdooring%20attacks%20on%20deep%20neural%20networks&author=T%20Gu&author=K%20Liu&author=B%20Dolan-Gavitt&author=S%20Garg&volume=7&publication_year=2019&pages=47230-47244&doi=10.1109/access.2019.2909068&)\]

[^4]: 4.Liu Yingqi, Ma Shiqing, Aafer Yousra, Lee Wen-Chuan, Zhai Juan, Wang Weihang, Zhang Xiangyu. Trojaning attack on neural networks. 25th Annual Network And Distributed System Security Symposium (NDSS 2018); February 18-21, 2018; San Diego, CA. 2018. Jan 1, pp. 1–15. [https://www.ndss-symposium.org/wp-content/uploads/2018/02/ndss2018\_03A-5\_Liu\_paper.pdf](https://www.ndss-symposium.org/wp-content/uploads/2018/02/ndss2018_03A-5_Liu_paper.pdf). \[[DOI](https://doi.org/10.14722/ndss.2018.23291)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?Liu%20Yingqi,%20Ma%20Shiqing,%20Aafer%20Yousra,%20Lee%20Wen-Chuan,%20Zhai%20Juan,%20Wang%20Weihang,%20Zhang%20Xiangyu.%20Trojaning%20attack%20on%20neural%20networks.%2025th%20Annual%20Network%20And%20Distributed%20System%20Security%20Symposium%20\(NDSS%202018\);%20February%2018-21,%202018;%20San%20Diego,%20CA.%202018.%20Jan%201,%20pp.%201%E2%80%9315.%20https://www.ndss-symposium.org/wp-content/uploads/2018/02/ndss2018_03A-5_Liu_paper.pdf%20.)\]

[^5]: 5.Souly Alexandra. Rando Javier, Chapman Ed, Davies Xander, Hasircioglu Burak, Shereen Ezzeldin, Mougan Carlos, Mavroudis Vasilios, Jones Erik, Hicks Chris, Carlini Nicholas, Gal Yarin, Kirk Robert. Poisoning attacks on LLMs require a near-constant number of poison samples. arXiv. Preprint posted online on October 8, 2025. \[2025-10-08\]. [https://arxiv.org/abs/2510.07192](https://arxiv.org/abs/2510.07192).

[^6]: 6.Bommasani Rishi, Hudson Drew A, Adeli Ehsan, Altman Russ, Arora Simran, von Arx Sydney, Bernstein Michael S, Bohg Jeannette, Bosselut Antoine, Brunskill Emma, Brynjolfsson Erik, Buch Shyamal, Card Dallas, Castellon Rodrigo, Chatterji Niladri, Chen Annie, Creel Kathleen, Davis Jared Quincy, Demszky Dorottya, Donahue Chris. On the opportunities and risks of foundation models. arXiv. Preprint posted online on August 8, 2021. doi: 10.48550/arXiv.2108.07258. [https://arxiv.org/abs/2108.07258](https://arxiv.org/abs/2108.07258). \[[DOI](https://doi.org/10.48550/arXiv.2108.07258)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=arXiv.%20Preprint%20posted%20online%20on%20August%208,%202021&title=On%20the%20opportunities%20and%20risks%20of%20foundation%20models&author=Rishi%20Bommasani&author=Drew%20A%20Hudson&author=Ehsan%20Adeli&author=Russ%20Altman&author=Simran%20Arora&doi=10.48550/arXiv.2108.07258&)\]

[^7]: 7.Singhal K, Azizi S, Tu T, Mahdavi SS, Wei J, Chung HW, Scales N, Tanwani A, Cole-Lewis H, Pfohl S, Payne P, Seneviratne M, Gamble P, Kelly C, Babiker A, Schärli Nathanael, Chowdhery A, Mansfield P, Demner-Fushman D, Agüera Y Arcas Blaise, Webster D, Corrado GS, Matias Y, Chou K, Gottweis J, Tomasev N, Liu Y, Rajkomar A, Barral J, Semturs C, Karthikesalingam A, Natarajan V. Large language models encode clinical knowledge. Nature. 2023 Aug;620(7972):172–180. doi: 10.1038/s41586-023-06291-2. [https://europepmc.org/abstract/MED/37438534](https://europepmc.org/abstract/MED/37438534).10.1038/s41586-023-06291-2 \[[DOI](https://doi.org/10.1038/s41586-023-06291-2)\] \[[PMC free article](https://pmc.ncbi.nlm.nih.gov/articles/PMC10396962/)\] \[[PubMed](https://pubmed.ncbi.nlm.nih.gov/37438534/)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=Nature&title=Large%20language%20models%20encode%20clinical%20knowledge&author=K%20Singhal&author=S%20Azizi&author=T%20Tu&author=SS%20Mahdavi&author=J%20Wei&volume=620&issue=7972&publication_year=2023&pages=172-180&pmid=37438534&doi=10.1038/s41586-023-06291-2&)\]

[^8]: 8.Thirunavukarasu AJ, Ting DSJ, Elangovan K, Gutierrez L, Tan TF, Ting DSW. Large language models in medicine. Nat Med. 2023 Aug;29(8):1930–1940. doi: 10.1038/s41591-023-02448-8.10.1038/s41591-023-02448-8 \[[DOI](https://doi.org/10.1038/s41591-023-02448-8)\] \[[PubMed](https://pubmed.ncbi.nlm.nih.gov/37460753/)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=Nat%20Med&title=Large%20language%20models%20in%20medicine&author=AJ%20Thirunavukarasu&author=DSJ%20Ting&author=K%20Elangovan&author=L%20Gutierrez&author=TF%20Tan&volume=29&issue=8&publication_year=2023&pages=1930-1940&pmid=37460753&doi=10.1038/s41591-023-02448-8&)\]

[^9]: 9.Tu T, Schaekermann Mike, Palepu Anil, Saab Khaled, Freyberg Jan, Tanno Ryutaro, Wang Amy, Li Brenna, Amin Mohamed, Cheng Yong, Vedadi Elahe, Tomasev Nenad, Azizi Shekoofeh, Singhal Karan, Hou Le, Webson Albert, Kulkarni Kavita, Mahdavi S Sara, Semturs Christopher, Gottweis Juraj, Barral Joelle, Chou Katherine, Corrado Greg S, Matias Yossi, Karthikesalingam Alan, Natarajan Vivek. Towards conversational diagnostic artificial intelligence. Nature. 2025 Jun 22;642(8067):442–450. doi: 10.1038/s41586-025-08866-7.10.1038/s41586-025-08866-7 \[[DOI](https://doi.org/10.1038/s41586-025-08866-7)\] \[[PMC free article](https://pmc.ncbi.nlm.nih.gov/articles/PMC12158756/)\] \[[PubMed](https://pubmed.ncbi.nlm.nih.gov/40205050/)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=Nature&title=Towards%20conversational%20diagnostic%20artificial%20intelligence&author=T%20Tu&author=Mike%20Schaekermann&author=Anil%20Palepu&author=Khaled%20Saab&author=Jan%20Freyberg&volume=642&issue=8067&publication_year=2025&pages=442-450&pmid=40205050&doi=10.1038/s41586-025-08866-7&)\]

[^10]: 10.Topol EJ. High-performance medicine: the convergence of human and artificial intelligence. Nat Med. 2019 Jan;25(1):44–56. doi: 10.1038/s41591-018-0300-7.10.1038/s41591-018-0300-7 \[[DOI](https://doi.org/10.1038/s41591-018-0300-7)\] \[[PubMed](https://pubmed.ncbi.nlm.nih.gov/30617339/)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=Nat%20Med&title=High-performance%20medicine:%20the%20convergence%20of%20human%20and%20artificial%20intelligence&author=EJ%20Topol&volume=25&issue=1&publication_year=2019&pages=44-56&pmid=30617339&doi=10.1038/s41591-018-0300-7&)\]

[^11]: 11.Esteva A, Robicquet A, Ramsundar B, Kuleshov V, DePristo M, Chou K, Cui C, Corrado G, Thrun S, Dean J. A guide to deep learning in healthcare. Nat Med. 2019 Jan;25(1):24–29. doi: 10.1038/s41591-018-0316-z.10.1038/s41591-018-0316-z \[[DOI](https://doi.org/10.1038/s41591-018-0316-z)\] \[[PubMed](https://pubmed.ncbi.nlm.nih.gov/30617335/)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=Nat%20Med&title=A%20guide%20to%20deep%20learning%20in%20healthcare&author=A%20Esteva&author=A%20Robicquet&author=B%20Ramsundar&author=V%20Kuleshov&author=M%20DePristo&volume=25&issue=1&publication_year=2019&pages=24-29&pmid=30617335&doi=10.1038/s41591-018-0316-z&)\]

[^12]: 12.Park J, O'Brien J, Cai C, Morris M, Liang P, Bernstein M. Generative agents: interactive simulacra of human behavior. Proceedings of the 36th Annual ACM Symposium on User Interface Software and Technology; UIST '23: The 36th Annual ACM Symposium on User Interface Software and Technology; October 29, 2023; San Francisco, CA. 2023. Oct 29, pp. 1–22. [https://dl.acm.org/doi/10.1145/3586183.3606763](https://dl.acm.org/doi/10.1145/3586183.3606763). \[[DOI](https://doi.org/10.1145/3586183.360676)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=Proceedings%20of%20the%2036th%20Annual%20ACM%20Symposium%20on%20User%20Interface%20Software%20and%20Technology&title=Generative%20agents:%20interactive%20simulacra%20of%20human%20behavior&author=J%20Park&author=J%20O%27Brien&author=C%20Cai&author=M%20Morris&author=P%20Liang&publication_year=2023&pages=1-22&doi=10.1145/3586183.360676&)\]

[^13]: 13.Soman N Reshma, Prakash G Aswathy, Azza Hanan. Optimizing hospital operations with AI-driven resource allocation tools. In: Swarnkar Suman Kumar, Chunawala Pratikkumar, Chunawala Harshvardhan, Tran Tien Anh, Rathore Yogesh Kumar., editors. Transforming Healthcare with Artificial Intelligence. New York, NY: Springer; 2025. Jul 26, pp. 99–110. \[[Google Scholar](https://scholar.google.com/scholar_lookup?title=Transforming%20Healthcare%20with%20Artificial%20Intelligence&author=Reshma%20Soman%20N&author=Aswathy%20Prakash%20G&author=Hanan%20Azza&publication_year=2025&)\]

[^14]: 14.U.S. Department of Health and Human Services Standards for Privacy of Individually Identifiable Health Information (HIPAA Privacy Rule): 45 CFR Parts 160 and 164. U.S. Department of Health and Human Services. 2013. \[2025-11-06\]. [https://www.hhs.gov/hipaa/for-professionals/privacy/index.html](https://www.hhs.gov/hipaa/for-professionals/privacy/index.html).

[^15]: 15.European U. Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 on the protection of natural persons with regard to the processing of personal data and on the free movement of such data, and repealing Directive 95/46/EC (General Data Protection Regulation) (Text with EEA relevance) EUR-Lex. 2016. May 04, \[2025-12-31\]. [https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng).

[^16]: 16.Qi X, Zeng Y, Xie T, Chen P, Jia R, Mittal P, Henderson P. Fine-tuning aligned language models compromises safety, even when users do not intend to! arXiv. Preprint posted online on October 5, 2023. doi: 10.48550/arXiv.2310.03693. [https://arxiv.org/abs/2310.03693](https://arxiv.org/abs/2310.03693). \[[DOI](https://doi.org/10.48550/arXiv.2310.03693)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=arXiv.%20Preprint%20posted%20online%20on%20October%205,%202023&title=Fine-tuning%20aligned%20language%20models%20compromises%20safety,%20even%20when%20users%20do%20not%20intend%20to!&author=X%20Qi&author=Y%20Zeng&author=T%20Xie&author=P%20Chen&author=R%20Jia&doi=10.48550/arXiv.2310.03693&)\]

[^17]: 17.Rathbun Ethan, Amato Christopher, Oprea Alina. SleeperNets: universal backdoor poisoning attacks against reinforcement learning agents. Advances in Neural Information Processing Systems 37; December 10-15, 2024; Vancouver, BC, Canada. San Diego, CA: Neural Information Processing Systems Foundation, Inc; 2024. p. 2024. [https://www.proceedings.com/079017-3556.html](https://www.proceedings.com/079017-3556.html). \[[DOI](https://doi.org/10.52202/079017-3556)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?Rathbun%20Ethan,%20Amato%20Christopher,%20Oprea%20Alina.%20SleeperNets:%20universal%20backdoor%20poisoning%20attacks%20against%20reinforcement%20learning%20agents.%20Advances%20in%20Neural%20Information%20Processing%20Systems%2037;%20December%2010-15,%202024;%20Vancouver,%20BC,%20Canada.%20San%20Diego,%20CA:%20Neural%20Information%20Processing%20Systems%20Foundation,%20Inc;%202024.%20p.%202024.%20https://www.proceedings.com/079017-3556.html%20.)\]

[^18]: 18.Bhagoji A, Chakraborty S, Mittal P, Calo S. Analyzing federated learning through an adversarial lens. The Thirty-Sixth International Conference on Machine Learning (ICML 36); June 9-15, 2019; Long Beach, CA. 2019. \[[Google Scholar](https://scholar.google.com/scholar_lookup?Bhagoji%20A,%20Chakraborty%20S,%20Mittal%20P,%20Calo%20S.%20Analyzing%20federated%20learning%20through%20an%20adversarial%20lens.%20The%20Thirty-Sixth%20International%20Conference%20on%20Machine%20Learning%20\(ICML%2036\);%20June%209-15,%202019;%20Long%20Beach,%20CA.%202019.)\]

[^19]: 19.Fang M, Cao X, Jia J, Gong N. Local model poisoning attacks to byzantine-robust federated learning. Proceedings of the 29th USENIX Conference on Security Symposium; SEC'20: 29th USENIX Conference on Security Symposium; August 12-14, 2020; Boston, MA. 2020. Aug 12, p. e1. \[[DOI](https://doi.org/10.5555/3489212.3489304)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=Proceedings%20of%20the%2029th%20USENIX%20Conference%20on%20Security%20Symposium&title=Local%20model%20poisoning%20attacks%20to%20byzantine-robust%20federated%20learning&author=M%20Fang&author=X%20Cao&author=J%20Jia&author=N%20Gong&publication_year=2020&pages=e1&doi=10.5555/3489212.3489304&)\]

[^20]: 20.Guo Zhen, Kumar Abhinav, Tournai Reza. Persistent backdoor attacks in continual learning. arXiv. Preprint posted online on September 20, 2024. doi: 10.48550/arXiv.2409.13864. [https://arxiv.org/abs/2409.13864](https://arxiv.org/abs/2409.13864). \[[DOI](https://doi.org/10.48550/arXiv.2409.13864)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=arXiv.%20Preprint%20posted%20online%20on%20September%2020,%202024&title=Persistent%20backdoor%20attacks%20in%20continual%20learning&author=Zhen%20Guo&author=Abhinav%20Kumar&author=Reza%20Tournai&doi=10.48550/arXiv.2409.13864&)\]

[^21]: 21.Scite. \[2025-12-31\]. [https://www.scite.ai](https://www.scite.ai/).

[^22]: 22.SciSpace. \[2025-12-31\]. [https://scispace.com/](https://scispace.com/)

[^23]: 23.Hu Edward J, Shen Yelong, Wallis Phillip, Allen-Zhu Zeyuan, Li Yuanzhi, Wang Lu, Wang Shean, Chen Weizhu. LoRA: low-rank adaptation of large language models. arXiv. Preprint posted online on October 21, 2021. doi: 10.5260/chara.21.2.8. [https://arxiv.org/abs/2106.09685](https://arxiv.org/abs/2106.09685). \[[DOI](https://doi.org/10.5260/chara.21.2.8)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=arXiv.%20Preprint%20posted%20online%20on%20October%2021,%202021&title=LoRA:%20low-rank%20adaptation%20of%20large%20language%20models&author=Edward%20J%20Hu&author=Yelong%20Shen&author=Phillip%20Wallis&author=Zeyuan%20Allen-Zhu&author=Yuanzhi%20Li&doi=10.5260/chara.21.2.8&)\]

[^24]: 24.Gichoya JW, Banerjee I, Bhimireddy AR, Burns JL, Celi LA, Chen L, Correa R, Dullerud N, Ghassemi M, Huang S, Kuo P, Lungren MP, Palmer LJ, Price BJ, Purkayastha S, Pyrros AT, Oakden-Rayner L, Okechukwu C, Seyyed-Kalantari L, Trivedi H, Wang R, Zaiman Z, Zhang H. AI recognition of patient race in medical imaging: a modelling study. The Lancet Digital Health. 2022 Jun;4(6):e406–e414. doi: 10.1016/s2589-7500(22)00063-2. \[[DOI](https://doi.org/10.1016/s2589-7500\(22\)00063-2)\] \[[PMC free article](https://pmc.ncbi.nlm.nih.gov/articles/PMC9650160/)\] \[[PubMed](https://pubmed.ncbi.nlm.nih.gov/35568690/)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=The%20Lancet%20Digital%20Health&title=AI%20recognition%20of%20patient%20race%20in%20medical%20imaging:%20a%20modelling%20study&author=JW%20Gichoya&author=I%20Banerjee&author=AR%20Bhimireddy&author=JL%20Burns&author=LA%20Celi&volume=4&issue=6&publication_year=2022&pages=e406-e414&pmid=35568690&doi=10.1016/s2589-7500\(22\)00063-2&)\]

[^25]: 25.McMahan B, Moore E, Ramage D, Hampson S, Arcas B. Communication-efficient learning of deep networks from decentralized data. arXiv. Preprint posted online on January 26, 2023. doi: 10.48550/arXiv.1602.05629. [https://arxiv.org/abs/1602.05629](https://arxiv.org/abs/1602.05629). \[[DOI](https://doi.org/10.48550/arXiv.1602.05629)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=arXiv.%20Preprint%20posted%20online%20on%20January%2026,%202023&title=Communication-efficient%20learning%20of%20deep%20networks%20from%20decentralized%20data&author=B%20McMahan&author=E%20Moore&author=D%20Ramage&author=S%20Hampson&author=B%20Arcas&doi=10.48550/arXiv.1602.05629&)\]

[^26]: 26.Kairouz P, McMahan HB, Avent B, Bellet A, Bennis M, Nitin Bhagoji A, Bonawitz K, Charles Z, Cormode G, Cummings R, D’Oliveira RGL, Eichner H, El Rouayheb S, Evans D, Gardner J, Garrett Z, Gascón A, Ghazi B, Gibbons PB, Gruteser M, Harchaoui Z, He C, He L, Huo Z, Hutchinson B, Hsu J, Jaggi M, Javidi T, Joshi G, Khodak M, Konecný J, Korolova A, Koushanfar F, Koyejo S, Lepoint T, Liu Y, Mittal P, Mohri M, Nock R, Özgür A, Pagh R, Qi H, Ramage D, Raskar R, Raykova M, Song D, Song W, Stich SU, Sun Z, Suresh AT, Tramèr F, Vepakomma P, Wang J, Xiong L, Xu Z, Yang Q, Yu FX, Yu H, Zhao S. Advances and open problems in federated learning. arXiv. Preprint posted online on March 21, 2021. [https://arxiv.org/abs/1912.04977](https://arxiv.org/abs/1912.04977). \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=arXiv.%20Preprint%20posted%20online%20on%20March%2021,%202021&title=Advances%20and%20open%20problems%20in%20federated%20learning&author=P%20Kairouz&author=HB%20McMahan&author=B%20Avent&author=A%20Bellet&author=M%20Bennis&)\]

[^27]: 27.Blanchard Peva, El Mhamdi El Mahdi, Guerraoui Rachid, Stainer Julien. Byzantine-tolerant machine learning. arXiv. Preprint posted online on March 8, 2017. doi: 10.48550/arXiv.1703.02757. [https://arxiv.org/abs/1703.02757](https://arxiv.org/abs/1703.02757). \[[DOI](https://doi.org/10.48550/arXiv.1703.02757)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=arXiv.%20Preprint%20posted%20online%20on%20March%208,%202017&title=Byzantine-tolerant%20machine%20learning&author=Peva%20Blanchard&author=El%20Mahdi%20El%20Mhamdi&author=Rachid%20Guerraoui&author=Julien%20Stainer&doi=10.48550/arXiv.1703.02757&)\]

[^28]: 29.Pillutla K, Kakade SM, Harchaoui Z, Pillutla K. Robust aggregation for federated learning. IEEE Trans Signal Process. 2022;70:1142–1154. doi: 10.1109/tsp.2022.3153135. \[[DOI](https://doi.org/10.1109/tsp.2022.3153135)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=IEEE%20Trans%20Signal%20Process&title=Robust%20aggregation%20for%20federated%20learning&author=K%20Pillutla&author=SM%20Kakade&author=Z%20Harchaoui&author=K%20Pillutla&volume=70&publication_year=2022&pages=1142-1154&doi=10.1109/tsp.2022.3153135&)\]

[^29]: 30.US Food and Drug Administration Artificial intelligence and machine learning in software as a medical device. FDA. 2021. Jan 12, \[2025-10-30\]. [https://www.fda.gov/media/145022/download](https://www.fda.gov/media/145022/download).

[^30]: 32.US Food and Drug Administration (FDA) International Medical Device Regulators Forum Software as a Medical Device (SaMD): clinical evaluation. FDA. 2017. Dec 8, \[2025-11-05\]. [https://www.fda.gov/regulatory-information/search-fda-guidance-documents/software-medical-device-samd-clinical-evaluation](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/software-medical-device-samd-clinical-evaluation).

[^31]: 33.Article 29 Data Protection Working Party. Guidelines on automated individual decision-making and Profiling for the purposes of regulation 2016/679 (wp251rev.01). Endorsed by the European Data Protection Board. EUR-Lex. 2018. \[2025-11-06\]. [https://ec.europa.eu/newsroom/article29/items/612053](https://ec.europa.eu/newsroom/article29/items/612053).

[^32]: 34.Madry A, Makelov A, Schmidt L, Tsipras D, Vladu A. Towards deep learning models resistant to adversarial attacks. arXiv. Preprint posted online on September 9, 2019. doi: 10.48550/arXiv.1706.06083. [https://arxiv.org/abs/1706.06083](https://arxiv.org/abs/1706.06083). \[[DOI](https://doi.org/10.48550/arXiv.1706.06083)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=arXiv.%20Preprint%20posted%20online%20on%20September%209,%202019&title=Towards%20deep%20learning%20models%20resistant%20to%20adversarial%20attacks&author=A%20Madry&author=A%20Makelov&author=L%20Schmidt&author=D%20Tsipras&author=A%20Vladu&doi=10.48550/arXiv.1706.06083&)\]

[^33]: 35.Abtahi F, Astaraki M, Seoane F. Leveraging imperfection with MEDLEY: a multi-model approach harnessing bias in medical AI. arXiv. Preprint posted online on August 29, 2025. doi: 10.48550/arXiv.2508.21648. [https://arxiv.org/abs/2508.21648](https://arxiv.org/abs/2508.21648). \[[DOI](https://doi.org/10.48550/arXiv.2508.21648)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=arXiv.%20Preprint%20posted%20online%20on%20August%2029,%202025&title=Leveraging%20imperfection%20with%20MEDLEY:%20a%20multi-model%20approach%20harnessing%20bias%20in%20medical%20AI&author=F%20Abtahi&author=M%20Astaraki&author=F%20Seoane&doi=10.48550/arXiv.2508.21648&)\]

[^34]: 36.Dietterich T.G. Multiple Classifier Systems. Berlin, Heidelberg, Germany: Springer; 2000. Ensemble methods in machine learning; pp. 1–15. \[[Google Scholar](https://scholar.google.com/scholar_lookup?title=Multiple%20Classifier%20Systems&author=T.G%20Dietterich&publication_year=2000&)\]

[^35]: 37.Athalye A, Carlini N, Wagner D. Obfuscated gradients give a false sense of security: circumventing defenses to adversarial examples. ICML 2018: The Thirty-Fifth International Conference on Machine Learning; July 10-15, 2018; Stockholm, Sweden. 2018. \[[DOI](https://doi.org/10.48550/arXiv.1802.00420)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?Athalye%20A,%20Carlini%20N,%20Wagner%20D.%20Obfuscated%20gradients%20give%20a%20false%20sense%20of%20security:%20circumventing%20defenses%20to%20adversarial%20examples.%20ICML%202018:%20The%20Thirty-Fifth%20International%20Conference%20on%20Machine%20Learning;%20July%2010-15,%202018;%20Stockholm,%20Sweden.%202018.)\]

[^36]: 38.Greshake K, Abdelnabi S, Mishra S, Endres C, Holz T, Fritz M. Not what you've signed up for: compromising real-world LLM-integrated applications with indirect prompt injection. 16th ACM Workshop on Artificial Intelligence and Security; November 30, 2023; Copenhagen, Denmark. New York, NY: Association for Computing Machinery (ACM); 2023. Nov 26, p. 2023. [https://dl.acm.org/doi/10.1145/3605764.3623985](https://dl.acm.org/doi/10.1145/3605764.3623985). \[[DOI](https://doi.org/10.1145/3605764.3623985)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?Greshake%20K,%20Abdelnabi%20S,%20Mishra%20S,%20Endres%20C,%20Holz%20T,%20Fritz%20M.%20Not%20what%20you%27ve%20signed%20up%20for:%20compromising%20real-world%20LLM-integrated%20applications%20with%20indirect%20prompt%20injection.%2016th%20ACM%20Workshop%20on%20Artificial%20Intelligence%20and%20Security;%20November%2030,%202023;%20Copenhagen,%20Denmark.%20New%20York,%20NY:%20Association%20for%20Computing%20Machinery%20\(ACM\);%202023.%20Nov%2026,%20p.%202023.%20https://dl.acm.org/doi/10.1145/3605764.3623985%20.)\]

[^37]: 39.Schwarzschild A, Goldblum M, Gupta A, Dickerson JP, Goldstein T. Just how toxic is data poisoning? A unified benchmark for backdoor and data poisoning attacks. arXiv. Preprint posted online on June 17, 2021. doi: 10.48550/arXiv.2006.12557. [https://arxiv.org/abs/2006.12557](https://arxiv.org/abs/2006.12557). \[[DOI](https://doi.org/10.48550/arXiv.2006.12557)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=arXiv.%20Preprint%20posted%20online%20on%20June%2017,%202021&title=Just%20how%20toxic%20is%20data%20poisoning?%20A%20unified%20benchmark%20for%20backdoor%20and%20data%20poisoning%20attacks&author=A%20Schwarzschild&author=M%20Goldblum&author=A%20Gupta&author=JP%20Dickerson&author=T%20Goldstein&doi=10.48550/arXiv.2006.12557&)\]

[^38]: 40.Elhage N, Nanda N, Olsson C. A mathematical framework for transformer circuits. Anthropic. 2021. Oct 30, \[2025-11-06\]. [https://transformer-circuits.pub/2021/framework/index.html](https://transformer-circuits.pub/2021/framework/index.html).

[^39]: 41.Bai Y, Kadavath S, Kundu S, Askell A, Kernion J, Jones A, Chen A, Goldie A, Mirhoseini A, Mckinnon C, Chen C, Olsson C, Olah C, Hernandez D, Drain D, Ganguli D, Li D, Tran-Johnsson E, Prez E, Kerr Jamie. Constitutional AI: harmlessness from AI feedback. arXiv. Preprint posted online on December 15, 2022. doi: 10.48550/arXiv.2212.08073. [https://arxiv.org/abs/2212.08073](https://arxiv.org/abs/2212.08073). \[[DOI](https://doi.org/10.48550/arXiv.2212.08073)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=arXiv.%20Preprint%20posted%20online%20on%20December%2015,%202022&title=Constitutional%20AI:%20harmlessness%20from%20AI%20feedback&author=Y%20Bai&author=S%20Kadavath&author=S%20Kundu&author=A%20Askell&author=J%20Kernion&doi=10.48550/arXiv.2212.08073&)\]

[^40]: 42.Carlini N, Terzis A. Poisoning and backdooring contrastive learning. arXiv. Preprint posted online on March 28, 2022. doi: 10.48550/arXiv.2106.09667. [https://arxiv.org/abs/2106.09667](https://arxiv.org/abs/2106.09667). \[[DOI](https://doi.org/10.48550/arXiv.2106.09667)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=arXiv.%20Preprint%20posted%20online%20on%20March%2028,%202022&title=Poisoning%20and%20backdooring%20contrastive%20learning&author=N%20Carlini&author=A%20Terzis&doi=10.48550/arXiv.2106.09667&)\]

[^41]: 43.Finlayson SG, Subbaswamy A, Singh K, Bowers J, Kupke A, Zittrain J, Kohane IS, Saria S. The clinician and dataset shift in artificial intelligence. N Engl J Med. 2021 Jul 15;385(3):283–286. doi: 10.1056/NEJMc2104626. [https://europepmc.org/abstract/MED/34260843](https://europepmc.org/abstract/MED/34260843). \[[DOI](https://doi.org/10.1056/NEJMc2104626)\] \[[PMC free article](https://pmc.ncbi.nlm.nih.gov/articles/PMC8665481/)\] \[[PubMed](https://pubmed.ncbi.nlm.nih.gov/34260843/)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=N%20Engl%20J%20Med&title=The%20clinician%20and%20dataset%20shift%20in%20artificial%20intelligence&author=SG%20Finlayson&author=A%20Subbaswamy&author=K%20Singh&author=J%20Bowers&author=A%20Kupke&volume=385&issue=3&publication_year=2021&pages=283-286&pmid=34260843&doi=10.1056/NEJMc2104626&)\]

[^42]: 44.Charter of Fundamental Rights of the European Union (Articles 21, 35) EUR-Lex. \[2025-12-31\]. [https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:12012P/TXT](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:12012P/TXT).

[^43]: 45.Price WN, Cohen IG. Privacy in the age of medical big data. Nat Med. 2019 Jan 7;25(1):37–43. doi: 10.1038/s41591-018-0272-7. [https://europepmc.org/abstract/MED/30617331](https://europepmc.org/abstract/MED/30617331).10.1038/s41591-018-0272-7 \[[DOI](https://doi.org/10.1038/s41591-018-0272-7)\] \[[PMC free article](https://pmc.ncbi.nlm.nih.gov/articles/PMC6376961/)\] \[[PubMed](https://pubmed.ncbi.nlm.nih.gov/30617331/)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=Nat%20Med&title=Privacy%20in%20the%20age%20of%20medical%20big%20data&author=WN%20Price&author=IG%20Cohen&volume=25&issue=1&publication_year=2019&pages=37-43&pmid=30617331&doi=10.1038/s41591-018-0272-7&)\]

[^44]: 46.Vyas DA, Eisenstein LG, Jones DS. Hidden in plain sight - reconsidering the use of race correction in clinical algorithms. N Engl J Med. 2020 Aug 27;383(9):874–882. doi: 10.1056/NEJMms2004740. [http://paperpile.com/b/Mk3QOF/QN3U](http://paperpile.com/b/Mk3QOF/QN3U). \[[DOI](https://doi.org/10.1056/NEJMms2004740)\] \[[PubMed](https://pubmed.ncbi.nlm.nih.gov/32853499/)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=N%20Engl%20J%20Med&title=Hidden%20in%20plain%20sight%20-%20reconsidering%20the%20use%20of%20race%20correction%20in%20clinical%20algorithms&author=DA%20Vyas&author=LG%20Eisenstein&author=DS%20Jones&volume=383&issue=9&publication_year=2020&pages=874-882&pmid=32853499&doi=10.1056/NEJMms2004740&)\]

[^45]: 47.Tu T, Azizi S, Driess D, Schaekermann M, Amin M, Chang P, Carroll A, Lau C, Tanno R, Ktena I, Palepu A, Mustafa B, Chowdhery A, Liu Y, Kornblith S, Fleet D, Mansfield P, Prakash S, Wong R, Virmani S, Semturs C, Mahdavi SS, Green B, Dominowska E, Arcas BAY, Barral J, Webster D, Corrado GS, Matias Y, Singhal K, Florence P, Karthikesalingam A, Natarajan V. Towards generalist biomedical AI. NEJM AI. 2024 Feb 22;1(3):1. doi: 10.1056/aioa2300138. \[[DOI](https://doi.org/10.1056/aioa2300138)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=NEJM%20AI&title=Towards%20generalist%20biomedical%20AI&author=T%20Tu&author=S%20Azizi&author=D%20Driess&author=M%20Schaekermann&author=M%20Amin&volume=1&issue=3&publication_year=2024&pages=1&doi=10.1056/aioa2300138&)\]

[^46]: 48.Chen K, Qiu L, Xie X, Bai Y. Dynasmile: video-based smile analysis software in orthodontics. SoftwareX. 2025 Feb;29:102004. doi: 10.1016/j.softx.2024.102004. \[[DOI](https://doi.org/10.1016/j.softx.2024.102004)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=SoftwareX&title=Dynasmile:%20video-based%20smile%20analysis%20software%20in%20orthodontics&author=K%20Chen&author=L%20Qiu&author=X%20Xie&author=Y%20Bai&volume=29&publication_year=2025&pages=102004&doi=10.1016/j.softx.2024.102004&)\]

[^47]: 49.Lu Qiuhao, Li Rui, Sagheb Elham, Wen Andrew, Wang Jinlian, Wang Liwei, W. Fan Jungwei, Liu Hongfang. Explainable diagnosis prediction through neuro-symbolic integration. arXiv. Preprint posted online on October 1, 2024. doi: 10.48550/arXiv.2410.01855. [https://arxiv.org/abs/2410.01855](https://arxiv.org/abs/2410.01855). \[[DOI](https://doi.org/10.48550/arXiv.2410.01855)\] \[[PMC free article](https://pmc.ncbi.nlm.nih.gov/articles/PMC12150699/)\] \[[PubMed](https://pubmed.ncbi.nlm.nih.gov/40502272/)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=arXiv.%20Preprint%20posted%20online%20on%20October%201,%202024&title=Explainable%20diagnosis%20prediction%20through%20neuro-symbolic%20integration&author=Qiuhao%20Lu&author=Rui%20Li&author=Elham%20Sagheb&author=Andrew%20Wen&author=Jinlian%20Wang&pmid=40502272&doi=10.48550/arXiv.2410.01855&)\]

[^48]: 50.Vidal M, Chudasama Y, Huang H, Purohit D, Torrente M. Integrating knowledge graphs with symbolic AI: the path to interpretable hybrid AI systems in medicine. Journal of Web Semantics. 2025 Jan;84:100856. doi: 10.1016/j.websem.2024.100856. \[[DOI](https://doi.org/10.1016/j.websem.2024.100856)\] \[[Google Scholar](https://scholar.google.com/scholar_lookup?journal=Journal%20of%20Web%20Semantics&title=Integrating%20knowledge%20graphs%20with%20symbolic%20AI:%20the%20path%20to%20interpretable%20hybrid%20AI%20systems%20in%20medicine&author=M%20Vidal&author=Y%20Chudasama&author=H%20Huang&author=D%20Purohit&author=M%20Torrente&volume=84&publication_year=2025&pages=100856&doi=10.1016/j.websem.2024.100856&)\]

[^49]: 51.The EU Artificial Intelligence Act. European Parliament. 2023. Aug 6, \[2025-12-31\]. [https://www.europarl.europa.eu/topics/en/article/20230601STO93804/eu-ai-act-first-regulation-on-artificial-intelligence](https://www.europarl.europa.eu/topics/en/article/20230601STO93804/eu-ai-act-first-regulation-on-artificial-intelligence).

[^50]: 52.Regulation (EU) 2017/745 of the European Parliament and of the Council of 5 April 2017 on medical devices, amending Directive 2001/83/EC, Regulation (EC) No 178/2002 and Regulation (EC) No 1223/2009 and repealing Council Directives 90/385/EEC and 93/42/EEC (Text with EEA relevance. EUR-Lex. \[2025-12-31\]. [https://eur-lex.europa.eu/eli/reg/2017/745/oj/eng](https://eur-lex.europa.eu/eli/reg/2017/745/oj/eng).

[^51]: 53.European U. Regulation (EU) 2025/327 of the European Parliament and of the Council of 11 February 2025 on the European Health Data Space. EUR-Lex. 2025. \[2025-11-05\]. [https://health.ec.europa.eu/ehealth-digital-health-and-care/european-health-data-space\_en](https://health.ec.europa.eu/ehealth-digital-health-and-care/european-health-data-space_en).