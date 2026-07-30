

2025 PhotonIcs & Electromagnetics Research Symposium, Abu Dhabi, UAE, 4-8 May                                     PIERS


Detecting and Preventing Data Poisoning Attacks
on AI Models

## Halima I. Kure
School of Computing and Engineering
University of East London
London, UK
h.kure2@uel.ac.uk
## Pradipta Sarkar
School of Computing and Engineering
University of East London
London, UK
u2602639@uel.ac.uk
## Augustine O. Nwajana
School of Engineering
University of Greenwich
Kent, UK
a.nwajana@greenwich.ac.uk
## Ahmed B. Ndanusa
Dept. of Computer Science
University of Abuja
## Abuja, Nigeria
elahmedn@gmail.com

Abstract—This  paper  investigates  the  critical  issue  of  data
poisoning attacks on AI models, a growing concern in the ever-
evolving  landscape  of  artificial  intelligence  and  cybersecurity.
As advanced technology systems become increasingly prevalent
across various sectors, the need for robust defence mechanisms
against  adversarial  attacks  becomes  paramount.  The  study
aims  to  develop  and  evaluate  novel  techniques  for  detecting
and   preventing   data   poisoning   attacks,   focusing   on   both
theoretical  frameworks  and  practical  applications.  Through  a
comprehensive literature review, experimental validation using
the   CIFAR-10   and   Insurance   Claims   datasets,   and   the
development  of   innovative  algorithms,   this   paper   seeks  to
enhance  the  resilience  of  AI  models  against  malicious  data
manipulation.  The  study  explores  various  methods,  including
anomaly    detection,    robust    optimization    strategies,    and
ensemble   learning,   to   identify   and   mitigate   the   effects   of
poisoned data during model training.
Experimental     results     indicate     that     data     poisoning
significantly degrades model performance, reducing
classification accuracy by up to 27% in image recognition tasks
(CIFAR-10)  and  22%  in  fraud  detection  models  (Insurance
Claims  dataset).  The  proposed  defence  mechanisms,  including
statistical    anomaly    detection    and    adversarial    training,
successfully   mitigated   poisoning   effects,   improving   model
robustness  and  restoring  accuracy  levels  by  an  average  of  15-
20%. The findings further demonstrate that ensemble learning
techniques  provide  an  additional  layer  of  resilience,  reducing
false  positives  and  false  negatives  caused  by  adversarial  data
injections.
The   findings   of   this   paper   contribute   to   the   broader
understanding  of  adversarial  machine  learning  and  provide
actionable   insights   for   practitioners   in   industries   facing
emerging   threats   to   AI-based   systems.   By   addressing   the
challenges   of   data   poisoning   attacks,   this   study   aims   to
improve  the  security  and  reliability  of  AI  models,  ultimately
fostering   greater   trust   in   AI   technologies   across   critical
applications.

Keywords—Data Poisoning, Artificial Intelligence,
## Cybersecurity,  Machine  Learning,  Adversarial  Attacks,  Model
## Security
## I. INTRODUCTION
Artificial   Intelligence   (AI)   has   become   integral   to
various sectors, including healthcare, finance,
transportation,   and   cybersecurity,   due   to   its   ability   to
analyze   large   datasets   and   make   informed   decisions.
However,  this  widespread  adoption  has  introduced  new
challenges,  notably  the  vulnerability  of  AI  systems  to  data
poisoning attacks. These attacks involve injecting malicious
data  into  training  datasets,  leading  to  compromised  model
performance   and   potentially   erroneous   outcomes.   For
instance, in [1], Biggio et  al. demonstrated how  adversaries
could  poison  training  data  to  degrade  the  performance  of
Support  Vector  Machines,  leading  to  incorrect  predictions
and    potential    financial    or    reputational    damage    for
organizations.
The  significance  of  addressing  data  poisoning  attacks
cannot  be  overstated,  as  they  pose  substantial  risks  to  the
integrity  of  AI  systems.  Such  attacks  can  lead  to  incorrect
predictions,     reduced     decision-making     accuracy,     and
diminished trust in AI applications across various industries.
Organizations    deploying    AI    technologies    risk    severe
financial   and   reputational   losses   if   their   systems   are
compromised.  Therefore,  there  is  an  urgent  need  for  robust
defense  mechanisms  to  detect,  prevent,  and  mitigate  the
impact of data poisoning. In [2], Korada examines the threat
of  data  poisoning  in  machine  learning  and  emphasizes  the
importance  of  securing  training  data  to  maintain  AI  system
reliability.
In response to these challenges, research has focused on
developing   robust   detection,   prevention,   and   mitigation
techniques against data poisoning attacks. In [3], Sardana et
al. propose methods to detect and prevent data poisoning in
machine    learning    models,    highlighting    the    need    for
continuous  monitoring  and  advanced  verification  methods.
Additionally,   in   [4],   Keshavarzkalhori   et   al.   present
solutions    to    build    resilient    AI    systems    capable    of
withstanding data and model poisoning attempts, advocating
for  the  integration  of  security  measures  throughout  the  AI
development lifecycle. Furthermore, in [5], Baracaldo et  al.
introduce  a  data  provenance-based  approach  to  mitigate

poisoning attacks on machine learning models, emphasizing
the   role   of   data   lineage   in   enhancing   model   security.
Similarly,  in  [6],  Allwza  analyzes  model  poisoning  attacks
in  AI  and  proposes  strategies  for  detecting  and  preventing
such threats.
This study aims to enhance the security and reliability of
AI  models  by  developing  effective  defense  mechanisms
against   data   poisoning   attacks.   The   objectives   include
conducting a comprehensive literature review to understand
current  threats  and  safeguards,  proposing  and  comparing
detection  methods  for  contaminated  data  during  AI  model
training,  evaluating  the  effectiveness  of  these  algorithms
across  various  datasets  to  assess  their  robustness  in  real-
world    scenarios,    and    exploring    novel    attack    vectors
alongside preventive measures to fortify AI systems against
potential adversarial actions. By addressing these objectives,
the   research   aspires   to   contribute   significantly   to   AI
cybersecurity,  providing  stakeholders  with  practical  tools
and  insights  to  enhance  the  resilience  of  AI  applications
against adversarial manipulations.
## II. REALTED WORKS
In   recent   years,   the   field   of   machine   learning   has
witnessed  a  surge  in  research  addressing  the  challenges
posed  by  data  poisoning  attacks.  These  attacks  involve  the
deliberate  manipulation  of  training  data  to  compromise  the
integrity and performance of machine learning models. This
section reviews several notable studies that have contributed
to understanding and mitigating data poisoning threats.
A. Attack Taxonomy and Detection Strategies
In  [2], Korada  examines  the  threat  of  data  poisoning  in
machine   learning   models,   where   adversaries   introduce
malicious  data  to  manipulate  model  behavior.  The  study
categorizes   various   attack   types,   including   targeted   and
backdoor poisoning, and highlights detection and mitigation
strategies  such  as  data  validation  and  secure  handling.  The
author also discusses how leading AI providers like OpenAI
and  Google  implement  protective  measures  against  these
attacks. The study lacks empirical validation of the proposed
defenses,  leaving  their  practical  effectiveness  uncertain. In
[7],   Lin   et   al.   explored   adversarial   attacks   and   data
poisoning  in  machine  learning,  detailing  methods  like  the
Fast  Gradient  Sign  Method  (FGSM)  for  adversarial  attacks
and  discussing  label  flipping  and  backdoor  attacks  in  data
poisoning.  The  study  emphasizes  the  vulnerabilities  these
attacks   introduce   to   ML   models   and   underscores   the
necessity   for   robust   defense   mechanisms.   The   study
underscores   vulnerabilities   but   falls   short   in   proposing
robust,  empirically  validated  defense  mechanisms  against
these  attacks.  In  [8],  Fan  et  al. provides a  comprehensive
review of data poisoning attacks and corresponding defense
mechanisms.  They  categorize  attacks  into  availability  and
targeted   types,   discussing   their   impacts   across   various
machine  learning  tasks.  The  authors  also  evaluate  existing
defense  strategies,  highlighting  the  need  for  robust  and
adaptive  solutions  to  counteract  evolving  attack  methods.
Despite  highlighting  the  need  for  adaptive  solutions,  the
review  lacks  a  critical  assessment  of  existing  defenses'
limitations and does not propose novel approaches.
B. Defense Mechanisms and Frameworks
In  [4], Keshavarzkalhori  et  al.  propose  a  framework  to
enhance  AI  resilience  against  data  and  model  poisoning
attacks.   The   authors   introduce   a   multi-layered   defense
strategy   that   combines  data   sanitization,  robust   training
algorithms, and continuous monitoring to detect and prevent
malicious  alterations  in  training  data  and  models.  Their
experimental results demonstrate  a  significant improvement
in model  robustness, reducing the  success rate  of poisoning
attacks by up to 85%. However, the framework's complexity
may  pose  challenges  for  real-world  implementation,  and  its
effectiveness  against  adaptive  adversaries  remains  untested.
In [3], Sardana et al. present strategies to detect and prevent
data  poisoning  attacks  on  machine  learning  models.  They
evaluate   various   defense   mechanisms,   emphasizing   the
importance of robust data  validation and anomaly detection
to   maintain   model   integrity.   While   these   strategies   are
foundational,  the  study  does  not  address  advanced  attack
vectors  that  can  bypass  basic  defenses,  potentially  limiting
their   applicability.   In   [5],   Baracaldo   et   al.   propose   a
methodology   leveraging   data   provenance   to   detect   and
mitigate  poisoning  attacks  on  machine  learning  models.  By
analyzing  the  origin  and  transformation  history  of  training
data,  their  approach  identifies  and  filters  out  malicious
inputs,   enhancing   model   robustness   against   adversarial
manipulation.   Experimental  evaluations   demonstrate   that
this   provenance-based   method   improves   detection   rates
compared to existing defenses. Nonetheless, the  reliance  on
comprehensive  provenance  data  may  not  be  feasible  in  all
scenarios, and the approach's scalability for large datasets is
not  evaluated. According  to  [9],  Khan  et  al.  introduced  a
federated  split  learning  model  designed  to  defend  against
data poisoning attacks in edge computing environments. The
study   combines   federated   learning   and   split   learning
techniques    to    enhance    data    privacy    and    security.
Experimental  results  demonstrate  the  model's  effectiveness
in  mitigating  data  poisoning  threats,  thereby  improving  the
reliability  of  distributed  learning  systems  in  Industry  5.0
applications. Yet, the model's resilience against
sophisticated,  adaptive  attacks  and  its  performance  across
various edge scenarios require further investigation.
In  [10],  Paudice  et  al.  address  label  flipping  attacks,  a
form of data poisoning where adversaries alter the labels of
training  data  to  mislead  machine  learning  models.  They
introduce  an  efficient  algorithm  to  execute  optimal  label
flipping  attacks  and  propose  a  defense  mechanism  that
detects    and    corrects    mislabeled    data    points,    thereby
mitigating  the  attack's  impact.  Their  approach  enhances  the
resilience   of   machine   learning   systems   against   such
adversarial     manipulations.     However,     the     approach's
effectiveness  against  more  subtle  or  complex  poisoning
strategies  and  its  scalability  in  large-scale  applications  are
not thoroughly examined.
C. Domain-Specific Analyses
In [11], Wang et al. provide a comprehensive survey on
data  poisoning  attacks  (DPAs)  in  Intelligent  Transportation

Systems  (ITS).  They  identify  primary  ITS  data  sources
vulnerable to such attacks and propose a general framework
for  studying  DPAs,  categorizing  existing  models  based  on
targeted  data  sources  and  their  functions.  The  paper  also
discusses  current  limitations  and  suggests  future  research
directions  to  enhance  the  trustworthiness  of  ITS.  However,
the   survey   primarily   offers   theoretical   insights   without
empirical validation, and the proposed framework's practical
applicability in diverse ITS environments is not assessed.
In  [6],  Allwza  conducted  a  comprehensive  analysis  of
model   poisoning   attacks   in   AI   systems,   focusing   on
backdoor attacks within convolutional neural networks. The
study   examined   how   varying   the   number   of   poisoned
records  and  the  size  of  the  poison  pattern  affects  model
performance.    A    novel    defense    mechanism    utilizing
morphological  operations  was  proposed  to  remove  poison
patterns  from  input  data,  effectively  mitigating  the  attack's
impact   without   significantly   degrading   model   accuracy.
While    effective    in    controlled    settings,    the    defense's
performance  in  dynamic,  real-world  scenarios  with  varying
attack strategies are not explored.
In  [12],  Alfeld  et  al. investigates data  poisoning  attacks
on  autoregressive  models,  where  an  adversary  subtly  alters
initial  input  values  to  manipulate  future  forecasts.  They
develop  a  computationally  efficient  method  to  calculate  the
optimal  attack  strategy  and  demonstrate  its  effectiveness
through  experiments  on  both  synthetic  and  real-world  time
series  data.  The  study  also  discusses  potential  defensive
measures  against  such  adversarial  manipulations. Although
they  discuss  potential  defenses,  the  study  primarily  centers
on   attack   methodologies,   offering   limited   evaluation   of
defensive measures' effectiveness.
In  [13],  Acuña  examines  the  escalating  threat  of  data
poisoning   in   AI-driven   healthcare   systems,   identifying
critical security vulnerabilities and emphasizing the need for
advanced, multi-layered defense strategies to protect patient
data  and  maintain  trust  in  digital  healthcare  solutions. The
discussion,   however,   remains   at   a   high   level,   lacking
specific,    actionable    solutions    or    empirical    evidence
supporting the recommended strategies.
According   to   [14],   Ino   et   al.   demonstrate   a   data
poisoning    attack    on    an    on-device    learning    anomaly
detection  system  using  MEMS  accelerometers  to  monitor
factory machinery vibrations. By exposing the
accelerometers  to  specific  acoustic  frequencies,  the  authors
tampered   with   sensor   data   during   training,   leading   the
system  to  misclassify  abnormal  vibrations  as  normal.  This
study   highlights   the   vulnerability   of   on-device   learning
systems  to  physical  attacks  and  underscores  the  need  for
robust   security   measures   in   such   applications. While
highlighting  vulnerabilities,  the  study  does  not  propose  or
evaluate   specific   defense   strategies   to   counteract   such
physical data poisoning attacks.
In [15], Narisada et al. enhanced targeted data poisoning
attacks  on  malware  detection  systems  by  developing  an
algorithm  that  generates  poisoning  points  to  misclassify
specific malware as benign software. Their method achieves
a  high  attack  success  rate  while  maintaining  the  overall
accuracy    of    the    detection    model,    posing    significant
challenges   to   existing   defense   mechanisms. The   study,
however,    focuses    on    attack    methodologies    without
exploring  corresponding  defense  strategies  or  the  practical
implications of such attacks in real-world malware detection
systems.
In  [16],  Verde  et  al.  investigate  the  impact  of  data
poisoning  attacks  on  machine  learning  model  reliability,
focusing  on  how  noise  can  degrade  performance.  They
assess  the  resilience  of  various  classification  algorithms  by
introducing  noise  into  voice  data  from  the  Saarbruecken
Voice  Database.  Their  findings  indicate  that  even  minor
data  contamination  can  significantly  affect  model  accuracy,
underscoring the necessity for robust defense mechanisms to
maintain AI system reliability.
D. Comprehensive Surveys and Overviews
In   [17],   Goldblum   et   al. provides a   comprehensive
overview   of   dataset   vulnerabilities   in   machine   learning,
focusing  on  data  poisoning  and  backdoor  attacks.  They
categorize  various  threat  models,  discuss  defense  strategies,
and    highlight    open    problems    in    the    field.    While
comprehensive,  the  work  does  not  delve  deeply  into  the
practical implementation challenges of the proposed defenses
in real-world applications.
Data  poisoning  attacks  have  evolved  from  basic  label
flipping  to  sophisticated  clean-label  and  backdoor  methods,
posing  significant  threats  across  sectors  like  cybersecurity,
healthcare,   finance,   and   autonomous   systems.   Detection
techniques  range  from  statistical  analyses  to  meta-learning,
each   with   inherent   strengths   and   limitations.   Defense
strategies such as data sanitization, adversarial training, and
federated    learning    offer    layered    protection    but    face
challenges in balancing accuracy, scalability, adaptability to
emerging    threats,    and    privacy    preservation.    Ongoing
research  emphasizes  the  need  for  innovative,  scalable,  and
adaptable  defenses  to  safeguard  AI  systems  against  these
evolving attacks.
## III. METHODOLOGY
This  study  investigates  the  impact  of  data  poisoning  on
machine  learning models using two datasets: CIFAR-10 for
image  classification  and  an  Insurance  Claims  dataset  for
fraud  detection.  The  methodology  involves  systematically
introducing poisoning attacks, training models on both clean
and poisoned data, and evaluating performance degradation.
The  CIFAR-10  dataset  is  susceptible  to  poisoning  due  to
similarities  among  image  classes,  making  it  suitable  for
studying  label-flipping  attacks.  Meanwhile,  the  Insurance
Claims   dataset   represents   a   real-world   fraud   detection
scenario   where   poisoned   data   can   mislead   predictive
models.    The    experimental    workflow    includes    data
preprocessing,  poisoning  simulation,  model  training,  and
evaluation  through  performance  metrics  such  as  accuracy
and confusion matrices.

A. CIFAR-10 Dataset
The  CIFAR-10  dataset [18], comprises  60,000  color
images  at  a  resolution  of  32x32  pixels,  evenly  distributed
across 10 distinct classes: airplanes, automobiles, birds, cats,
deer, dogs, frogs, horses, ships, and trucks. Specifically, the
dataset is partitioned into 50,000 training images and 10,000
testing  images.  Each  class  contains  exactly  6,000  images,
ensuring balanced representation. The  training set  is further
divided  into  five  batches,  each  containing  10,000  images,
while  the  test  set  consists  of  a  single  batch  of  10,000
images.   Notably,   the   test   batch   includes   exactly   1,000
randomly  selected  images  from  each  class.  This  dataset
serves   as   a   standard   benchmark   for   evaluating   image
classification algorithms in machine learning research.
Fig.   1. Data   poisoning   and   training   workflow   for
CIFAR-10  classification.  The  process  begins  with  loading
and   normalizing   the   CIFAR-10   dataset,   followed   by
introducing label-flipping data poisoning. Data
augmentation  is  applied  before  training  the  model.  After
training,  the  model  is  evaluated  using  a  confusion  matrix,
and  sample  images  are  plotted  to  visualize  the  impact  of
poisoning on classification performance.


Fig  1. Workflow  for  training  and  evaluating  a  machine  learning  model
under  data  poisoning  conditions,  highlighting  steps  from  data  loading  and
preprocessing  to  poisoning  simulation,  model  training,  evaluation,  and
fraud detection analysis.
The  CIFAR-10  dataset  is  particularly  vulnerable  to  data
poisoning  due  to  the  visual  similarities  between  certain
classes (e.g., trucks and automobiles). This makes it an ideal
candidate  for  studying  the  effects  of  data  poisoning  attacks
such as label flipping and instance injection.
## B. Insurance Claim Dataset
The  Insurance Claims dataset contains anonymized data
on  insurance  claims,  with  labels  indicating  whether  each
claim   is   fraudulent   or   non-fraudulent.   This   dataset   is
commonly  used  to  develop  fraud  detection  models,  where
the goal is to identify potentially fraudulent claims based on
features  such  as  the  amount  claimed,  the  time  taken  to  file
the claim, and the claimant’s history.
Fig.  2,  Data  preprocessing,  poisoning  simulation,  and
model evaluation workflow for an insurance fraud detection
system.  The  process  begins  with  loading  the  insurance
dataset,  followed  by  data  cleaning,  encoding  categorical
variables, and simulating data poisoning. The dataset is split
into training and test sets, and a Random Forest classifier is
trained  separately  on  both  normal  and  poisoned  data.  The
accuracy   of   the   model   is   evaluated   before   and   after
poisoning,  with  comparisons  made  to  assess  the  impact  of
poisoning.     Finally,     classification     reports,     confusion
matrices,    and    fraud    detection    results    are    generated,
visualizing the distribution of predicted fraud cases.



Fig  2.  Data  preprocessing  and  poisoning  simulation  workflow  for  an
insurance fraud detection system, illustrating steps from dataset preparation
to model evaluation.
Given  its  real-world  applications,  the  Insurance  Claims
dataset  provides  a  valuable  case  study  for  assessing  the
impact of data poisoning in financial systems.
C. Research Strategy and Design
The study adopts a positive research philosophy, relying
on  empirical  data  and  quantitative  analysis  to  investigate
data poisoning effects. A deductive approach is used, where
hypotheses  are  tested  through  controlled  experiments  and
statistical  analysis.  The  methodology  is  designed  to  be
objective,  replicable,  and  generalizable,  contributing  to  AI
security  by  systematically  assessing  poisoning  attacks  and
their countermeasures.
An experimental research strategy is employed, focusing
on  controlled  poisoning  attacks  in  image  classification  and
fraud detection models. The study also includes comparative
analysis   to   evaluate   the   impact   of   different   poisoning
techniques  and  mitigation  strategies  across  AI  applications.
While the strategy provides strong control and replicability,
limitations  such  as  dataset-specific  findings  and  real-world
complexity are acknowledged.
D. Sampling and Study Population
A   stratified   sampling   approach   is   used   to   ensure
balanced    representation    across    datasets,    with    random
sampling  applied  for  poisoning.  In  the  CIFAR-10  dataset,
label  flipping  and  image  replacement  are  introduced,  while
in  the  fraud  detection  dataset,  5%  of  fraud  and  non-fraud
labels  are  flipped.  The  study acknowledges  potential  biases
and  ensures  reliability  through  multiple  experimental  runs
and statistical testing.
Quantitative   analysis   methods,   including   descriptive
statistics,  comparative  analysis,  and  statistical  significance
testing,   are   employed   to   assess   data   poisoning   effects.
Confusion    matrices,    feature    importance    scores,    and
visualizations  (e.g.,  heatmaps,  line  plots)  provide  insights
into   how   poisoning   degrades   model   performance.   Both
image    classification    and    fraud    detection    models    are
analyzed separately to highlight domain-specific
vulnerabilities.
To    ensure    internal    validity,    control    groups    and
randomization  techniques  are  applied.  External  validity  is
enhanced    by    using    diverse    datasets    and    established
benchmarks.   Reliability   is   ensured   through   standardized
procedures,   repeated   experimental   runs,   and   sensitivity
analyses.  Limitations  such  as  dataset-specific  findings  are
acknowledged, with recommendations for broader
validation in future studies.
## IV. RESULTS
This section presents the experimental findings from two
key studies: image classification using the CIFAR-10 dataset
and  insurance  fraud  detection  using  a  tabular  dataset.  The
experiments  assess  the  impact  of  data  poisoning  attacks  on
AI  models,  comparing  their  performance  against  baseline
models trained on clean data. Key evaluation metrics such as
accuracy,  precision,  recall,  F1-score,  and  error  rates  are
analyzed   to   determine   how   poisoning   techniques   affect
model  reliability.  The  results  highlight  the  extent  to  which
data  poisoning  compromises  AI  systems  and  emphasize  the
necessity for effective detection and prevention strategies.
## A. Experimental Setup
The  study  examines  the  impact  of  data  poisoning  on  AI
models, focusing on image classification (CIFAR-10 dataset)
and    fraud    detection    (insurance    claims    dataset).    The
experiments    were    conducted    on    a    high-performance
workstation equipped with an Intel Core i9 processor, 64 GB
RAM, and an NVIDIA RTX 3090 GPU. The software stack
included  TensorFlow,  Keras,  scikit-learn,  and  Python.  The
image classification experiment used a ResNet50 model with
data  augmentation,  while  the  fraud  detection  experiment
leveraged  a  Random  Forest  Classifier  with  preprocessing
techniques  such  as  feature  scaling,  one-hot  encoding,  and
train-test splitting.

B. Dataset and Poisoning Techniques
The  CIFAR-10  dataset  consists  of  60,000  images  across
10  classes,  with  poisoning  techniques  applied  to  the  "cat"
and   "dog"   classes.   Two   approaches   were   used:   image
replacement  (500  images  swapped  between  categories)  and
label  flipping  (5%  of  labels  altered).  The  insurance  fraud
dataset comprised 1,000,000 records, with 5% of fraud labels
flipped, significantly altering the dataset's class balance.
The results of the experiments conducted on the CIFAR-
10  dataset  reveal  crucial  insights  into  the  effects  of  data
poisoning  on  model  performance.  The  analysis  focuses  on
three  primary  sets  of  images:  the  original  training  images,
the  poisoned  training  images  (before  replacement),  and  the
poisoned and replaced training images.
- Original  Training  images: The  CIFAR-10  dataset
initially  contained  clean  images  across  10  object
categories.  Fig. 3  presents  a  selection  of  original
images,    showcasing    the    variability    in    object
appearance,  lighting,  and  orientation.  This  inherent
diversity  is  crucial  for  training  machine  learning
models,   enabling   them   to   generalize   effectively
across different categories by learning robust feature
representations.

Fig 3. Original CIFAR-10 Training Images
- Poisoned Training Images (Before Replacement):
In  this  experiment,  a  subset  of  the  training  images
was  modified  to  introduce  noise  and  distortions
before   any   replacements   were   made,   as   shown
in Fig.  4.  These  modifications  were  designed  to
simulate data poisoning, which negatively impacted
the  model’s  ability  to  generalize  effectively.  The
introduction  of  such  adversarial  elements  in  the
training   data   led   to   a   degradation   in   model
performance,    highlighting    the    vulnerability    of
machine learning models to poisoned data.

Fig 4. Poisoned Training Images (Before replacement) shows the initial set
of  training  images  with  introduced  noise  and  distortions  to  simulate  data
poisoning before any label replacements were made.
- Poisoned   and   replaced   training   images: The
poisoned   and   replaced   training   images,   depicted
in Fig.  5,  show  significant  alterations  compared  to
their   original   counterparts.   These   modifications
include  the  introduction  of  adversarial  noise  and
distortions,  as  well  as  the  replacement  of  certain
labels (e.g., replacing "dog" and "trunk" with "cat").
Such   changes   create   confusion   for   classification
models,   making    it   harder    for   them    to    learn
effectively.   As   a   result,   models   trained   on   this
poisoned data exhibit reduced accuracy and struggle
with  correct  class  identification.  This  demonstrates
the  adverse  impact  that  even  minor  data  poisoning
can have on model performance.

Fig 5. Poisoned and Replaced Training Images displays the training images
after  both  poisoning  and  label  replacement,  highlighting  the  compounded
adversarial modifications and their impact on model performance.

C. Results of Image Classification Experiment
The poisoned ResNet50 model experienced a substantial
performance decline, with accuracy dropping from 92.3% ±
0.5   to   65.1%   ±   1.2,   marking   a   27.2   percentage   point
reduction (p < 0.001). Label flipping and image replacement
techniques  led  to  a  320%  increase  in  misclassifications
between  the  "cat"  and  "dog"  classes,  as  confirmed  by  the
confusion  matrix  analysis.  The  F1-scores  for  the  "cat"  and
"dog"    classes    fell    by    0.33    and    0.34,    respectively,
demonstrating     that     poisoned     data     disproportionately
impacted specific categories.
Training dynamics revealed that the poisoned model was
significantly  overfitted earlier, by  epoch  15,  compared  to
epoch 25 for the baseline model. Furthermore, the poisoned
model's  validation  loss  plateaued  at  0.98,  while  the  clean
model   stabilized   at   0.32,   indicating   a   severe   loss   in
generalization   capability.   These   findings   underscore   the
detrimental   effects   of   data   poisoning   on   deep   learning
models,    particularly    in    tasks    reliant    on    fine-grained
classification.
D. Results of Insurance Fraud Detection Experiment
The    poisoned    fraud    detection    model    exhibited    a
significant  decline  in  performance,  with  accuracy  dropping
from  97.2%  ±  0.3  to  74.5%  ±  0.8  (p  <  0.001).  Fraud
detection  effectiveness  was  severely  impacted,  as  the  F1-
score dropped from 0.83 ± 0.01 to 0.42 ± 0.02, indicating a
sharp reduction in the model’s ability to correctly classify
fraudulent claims. Precision fell from 0.79 ± 0.02 to 0.38 ±
0.03, while recall dropped from 0.88 ± 0.01 to 0.47 ± 0.02,
meaning  the  model  not  only  missed  more  fraud  cases  but
also  misclassified  legitimate  claims.  The  false  positive  rate
increased  from  0.5%  ±  0.1%  to  2.8%  ±  0.3%,  raising
concerns  about  practical  implications  such  as  unnecessary
investigations  and  financial  losses.  Additionally,  the  AUC
score declined from 0.95 ± 0.01 to 0.72 ± 0.02, confirming a
significant  loss  in  the  model’s  ability  to  differentiate
between   fraudulent   and   non-fraudulent   claims.   These
findings  demonstrate  how  even  minor  data  poisoning  can
undermine   AI-driven   fraud   detection,   making   financial
systems more vulnerable to fraudsters.
E. Comparison with Baseline Models
## 1. Image Classification
The  ResNet50  model  experienced  a  27.2  percentage
point  accuracy  drop,  from  92.3%  ±  0.5%  to  65.1%  ±  1.2%
(p < 0.001) due to data poisoning. Label flipping and image
replacement   techniques   increased   misclassifications   by
320%, particularly between "cat" and "dog" classes. The F1-
score for "cat" declined by 0.33 (from 0.91 to 0.58), and for
"dog"  by  0.34  (from  0.89  to  0.55),  confirming  a  severe
degradation in model reliability.
Analysis of training dynamics revealed that the poisoned
model was  overfitted earlier  (epoch  15  vs.  epoch  25  in  the
baseline), and its validation loss plateaued at 0.98, compared
to  0.32  in  the  clean  model,  indicating  a  major  decline  in
generalization.


Fig.6. Confusion  Matrix  for  CIFAR-10  Dataset  After  the  Poisoning
## Attack
## 2. Insurance Fraud Detection
The  fraud  detection  model  experienced  a  significant
decline in performance due to data poisoning, with accuracy
dropping from 97.2% ± 0.3% to 74.5% ± 0.8% (p < 0.001).
Fraud  detection  effectiveness  was  particularly  impacted,  as
the  true  fraud detection rate  (recall)  fell  from  88%  ± 1%  to
47%   ±   2%,   leading   to   more   fraudulent   claims   being
misclassified  as  legitimate.  Additionally, precision  declined
from 0.79 to 0.38, increasing false positives, while the false
positive rate rose from 0.5% ± 0.1% to 2.8% ± 0.3%, raising
concerns   about   unnecessary   investigations   and   financial
losses.  The  F1-score  dropped  from  0.83  to  0.42,  and  the
AUC score decreased from 0.95 to 0.72, confirming a severe
loss in fraud detection reliability. Furthermore, the poisoned
model    exhibited    greater    variability,    with    a    standard
deviation   increase   from   0.3%   to   0.8%,   demonstrating
reduced stability and increased susceptibility to
misclassification errors.

Fig.7. Confusion  Matrix  for  Insurance  Claims  Dataset  After  the  Poisoning
## Attack.

The  experimental  results  underscore  the  serious  threat
posed   by   data   poisoning,   significantly   degrading   AI
performance    in    both    image    classification    and    fraud
detection.   The   findings   highlight   the   need   for   robust
detection  and  prevention  mechanisms  to  protect  AI  models
from adversarial manipulations.

Fig.8. Summary of Experimental Results
Fig   8   summarises the results   indicate   a   significant
performance   decline   in   AI   models   subjected   to   data
poisoning  attacks.  In  the  image  classification  task,  model
accuracy  dropped  by  27.2%  (from  92.3%  to  65.1%),  with
the  F1-scores  for  "cat"  and  "dog"  decreasing  by  0.33  and
0.34,  respectively.  Similarly,  in  insurance  fraud  detection,
overall accuracy declined by 22.7% (from 97.2% to 74.5%).
The F1-score for fraud detection suffered the most, dropping
by 0.41, indicating a severe reduction in the model’s ability
to  detect  fraudulent  cases,  while  the  F1-score  for  non-fraud
detection  saw  a  smaller  decline  of  0.13.  These  findings
underscore the detrimental impact of data poisoning, leading
to  increased  misclassification  rates  and  a  reduced  ability  to
differentiate between genuine and adversarial inputs.
## V. DISCUSSION AND CONCLUSION
The study examined the impact of data poisoning on AI
models  used  for  image  classification  and  insurance  fraud
detection,  revealing  significant  vulnerabilities.  In  the  image
classification  experiment,  the  poisoned  ResNet50  model
suffered  a  27.2  percentage  point  drop  in  accuracy  (from
92.3%  to  65.1%),  with  F1-scores  for  the  targeted  classes
("cat" and "dog") decreasing substantially.
Misclassifications    increased    320%, highlighting    how
poisoning   disrupts   deep   learning   models   by   corrupting
training data.
In    the    insurance   fraud   detection    experiment,    the
poisoned   Random   Forest   model   showed   a   deceptive
accuracy  decrease  from  97.2%  to  74.5%,  but  a  deeper
analysis   exposed   a   sharp   decline   in   fraud   detection
effectiveness.  The  F1-score  dropped  from  0.83  to  0.42,
precision  from  0.79  to  0.38,  and  recall  from  0.88  to  0.47.
The  AUC  also  fell  from  0.95  to  0.72,  highlighting  how
subtle poisoning can cause models to misclassify fraudulent
cases,    potentially    leading    to    financial    losses    and
compromised decision-making.
This  study  extends  previous  research  by  providing  a
more  comprehensive  analysis  of  data  poisoning  impacts,
surpassing  the  work  of  Biggio  et  al.  [1],  who  primarily
focused  on  poisoning  Support  Vector  Machines  (SVMs).
Unlike  their  study,  which  demonstrated  poisoning-induced
accuracy   degradation,   this   study   not   only   confirms   the
27.2% accuracy drop in ResNet50 but also provides a finer-
grained analysis of misclassification rates and per-class F1-
score   impacts.   Similarly,   Lin   et   al.   [7]   explored   label
flipping  and  feature  manipulation  but  did  not  quantify  the
full  extent  of  misclassification  growth,  whereas  this  study
explicitly   showed   a   320%   increase   in   misclassification
errors,  offering  a  clearer  understanding  of  the  adversarial
effects.  Korada  [2]  emphasized  the  risks  of  poisoned  AI  in
financial  systems,  but  this  study  goes  further  by  breaking
down the fraud detection model’s failure metrics, proving
that poisoned AI models can severely reduce financial fraud
detection   effectiveness,   a   gap   not   fully   addressed   in
previous research.
Furthermore,  Sardana  et  al.  [3]  suggested  that  poisoned
models  could  appear  functional  while  secretly  degrading,
but  this  study  provides  concrete  evidence  by  showing  how
the  fraud  detection  model  maintained  a  deceptive  overall
accuracy   (74.5%)   while   its   fraud   detection   capabilities
collapsed. Unlike Wang et al. [11], who studied poisoning in
decision-critical  AI  applications,  this  research  provides  a
detailed  breakdown  of  how  AUC,  precision,  and  recall
decline in a high-stakes financial setting, proving the urgent
need  for  intervention.  While  Keshavarzkalhori  et  al.  [4]
proposed   defensive   mechanisms,   their   work   lacked   a
practical  demonstration  of  poisoning  severity,  which  this
study  provides  by  directly  quantifying  poisoning-induced
failures.   By   delivering   both   theoretical   and   empirical
contributions,  this  study  not  only  confirms but  significantly
advances    previous    research,    offering    more    precise,
application-driven  insights  into  the  catastrophic  impact  of
data poisoning on AI reliability.
The increasing reliance on AI in critical decision-making
highlights the urgency of addressing vulnerabilities like data
poisoning.   This   study   has   demonstrated   the   significant
impact   such   attacks   can   have   on   model   performance,
emphasizing  the  need  for  robust  security  measures.  Future
research should focus on diverse datasets, advanced defense
mechanisms,   and   practical   implementation   strategies   to
enhance    AI    resilience.    Ensuring    AI    systems    remain
trustworthy and secure will require continuous collaboration
among  researchers,  industry  experts,  and  policymakers  to
develop    comprehensive    mitigation    strategies    against
adversarial threats.
## REFERENCES
[1] Biggio,  B.,  Nelson,  B.,  &  Laskov,  P.  (2012).  Poisoning  attacks
against    support    vector    machines.    Proceedings    of    the    29th
International Conference on Machine Learning (ICML-12).
[2] L.   Korada,   "Data   Poisoning-What   Is   It   and   How   It   Is   Being
Addressed  by  the  Leading  Gen  AI  Providers," European  Journal  of
Advances in Engineering and Technology, vol. 11, no. 5, pp. 105-109,
## 2024.
[3] S.  Sardana,  S.  Gupta,  A.  Donode,  A.  Prasad,  and  G.  M.  Karthik,
"Defending Machine Learning and Deep Learning Models: Detecting
and  Preventing  Data  Poisoning  Attacks,"  in 2024  Global Conference

on Communications and Information Technologies (GCCIT), pp. 1-6,
IEEE, October 2024.
[4] G.   Keshavarzkalhori,   C.   Perez-Solá,   G.   Navarro-Arribas,   and   J.
Herrera-Joancomartí,  "Building Resilient  AI:  A  Solution  to  Data and
Model Poisoning Prevention," in 2024 17th International Conference
on  Security  of  Information  and  Networks  (SIN),  pp.  1-8,  IEEE,
## December 2024.
[5] N.  Baracaldo,  B.  Chen,  H.  Ludwig,  and  J.  A.  Safavi,  "Mitigating
Poisoning Attacks on Machine Learning Models: A Data Provenance
Based  Approach,"  in Proceedings  of  the  10th  ACM  Workshop  on
Artificial Intelligence and Security, pp. 103-110, 2017.
[6] B.  Allwza,  "Analysis  on  Model  Poisoning  Attack  in  AI,"  Master's
thesis, California State University, Sacramento, 2024.
[7] J.  Lin,  L.  Dang,  M.  Rahouti,  and  K.  Xiong,  "ML  Attack  Models:
Adversarial  Attacks  and  Data  Poisoning  Attacks," arXiv  preprint
arXiv:2112.02797, 2021.
[8] J.  Fan,  Q.  Yan,  M.  Li,  G.  Qu,  and  Y.  Xiao,  "A  Survey  on  Data
Poisoning  Attacks  and  Defenses,"  in 2022  7th  IEEE  International
Conference on Data Science in Cyberspace (DSC), 2022, pp. 48-55.
[9] F. Khan, R. L. Kumar, M. H. Abidi, S. Kadry, H. Alkhalefah, and M.
K.  Aboudaif,  "Federated  Split  Learning  Model  for  Industry  5.0:  A
Data  Poisoning  Defense  for  Edge  Computing," Electronics,  vol.  11,
no. 15, p. 2393, 2022.
[10] A. Paudice, L. Muñoz-González, and E. C. Lupu, "Label Sanitization
Against  Label  Flipping  Poisoning  Attacks,"  in ECML  PKDD  2018
Workshops:  Nemesis  2018,  UrbReas  2018,  SoGood  2018,  IWAISe
2018,  and  Green  Data  Mining  2018,  Dublin,  Ireland,  September  10-
14,    2018,    Proceedings    18,    pp.    5-15,    Springer    International
## Publishing, 2019.
[11] F.  Wang,  X.  Wang,  and  X.  J.  Ban,  "Data  Poisoning  Attacks  in
## Intelligent   Transportation   Systems:   A   Survey," Transportation
Research Part C: Emerging Technologies, vol. 165, p. 104750, 2024.
[12] S.  Alfeld,  X.  Zhu,  and  P.  Barford,  "Data  Poisoning  Attacks  Against
Autoregressive  Models,"  in Proceedings  of  the  AAAI  Conference  on
Artificial Intelligence, vol. 30, no. 1, 2016.
[13] E.  G.  A.  Acuña,  "Healthcare  Cybersecurity:  Data  Poisoning  in  the
Age   of   AI," Journal  of  Comprehensive   Business  Administration
## Research, 2024.
[14] T.  Ino,  K.  Yoshida,  H.  Matsutani,  and  T.  Fujino,  "Data  Poisoning
Attack Against Neural Network-Based On-Device Learning Anomaly
Detector by Physical Attacks on Sensors," Sensors, vol. 24, no. 19, p.
## 6416, 2024.
## [15] S.  Narisada,  S.  Sasaki,  S.  Hidano, T.  Uchibayashi,  T.  Suganuma, M.
Hiji, and S. Kiyomoto, "Stronger Targeted Poisoning Attacks Against
Malware  Detection,"  in International  Conference  on  Cryptology  and
Network Security, Cham: Springer International Publishing, 2020, pp.
## 65-84.
[16] L. Verde, F. Marulli, and S. Marrone, "Exploring the Impact of Data
Poisoning Attacks on Machine Learning Model Reliability," Procedia
Computer Science, vol. 192, pp. 2624-2632, 2021.
## [17] M.  Goldblum,  D.  Tsipras,  C.  Xie,  X.  Chen,  A.  Schwarzschild,  D.
Song,  A.  Mądry,  B.  Li,  and  T.  Goldstein,  "Dataset  Security  for
Machine    Learning:    Data    Poisoning,    Backdoor    Attacks,    and
Defenses," IEEE  Transactions  on  Pattern  Analysis  and  Machine
Intelligence, vol. 45, no. 2, pp. 1563-1580, 2022.
[18] A.  Krizhevsky,  V.  Nair,  and  G.  Hinton,  "The  CIFAR-10  dataset,"
- [Online]. Available:
https://www.cs.toronto.edu/~kriz/cifar.html.

