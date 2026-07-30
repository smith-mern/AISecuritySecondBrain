---
title: "In the face of rampant AI, is ‘data poisoning’ a new form of civil disobedience?"
source: "https://theconversation.com/in-the-face-of-rampant-ai-is-data-poisoning-a-new-form-of-civil-disobedience-280146"
author:
  - "[[Claire Tanner]]"
published: 2026-04-15
created: 2026-07-28
description: "Boycotts, sabotage and other types of civil disobedience have long served collective action against injustice."
tags:
  - "clippings"
---
The explosion of generative artificial intelligence (AI) tools has provoked both hopes and anxieties about the potential benefits and harms of this technology. In advanced economies, people are [almost equally worried and optimistic](https://mbs.edu/-/media/PDF/Research/Trust_in_AI_Report.pdf?rev=0ee82285b2b0439bba524dbddc58214a) about it.

This is perhaps unsurprising. AI consumes vast amounts of natural resources yet promises to [save the planet](https://theconversation.com/despite-its-steep-environmental-costs-ai-might-also-help-save-the-planet-272474). It may [improve human efficiency and productivity](https://doi.org/10.1016/j.joitmc.2025.100474), while putting millions [out of work](https://www.abc.net.au/news/2026-03-02/agentic-ai-job-losses-australia/106397256).

For many white-collar workers, AI use now [seems non-optional](https://theconversation.com/avoiding-ai-is-hard-but-our-freedom-to-opt-out-must-be-protected-255873). The messaging is clear – [get on board or be left behind](https://theconversation.com/is-ai-dominance-inevitable-a-technology-ethicist-says-no-actually-240088).

Amid this uncertainty and rapid technological uptake, concerned citizens have made efforts to resist AI. One form of AI resistance, aimed at sabotaging the functionality of AI large language models, is data poisoning. But how accessible is it to the everyday person? And what is at stake in its use?

## What is AI resistance?

Acts of AI resistance range from [social sanctions](https://doi.org/10.1073/pnas.2426766122) and [boycotts](https://www.theguardian.com/commentisfree/2026/mar/04/quit-chatgpt-subscription-boycott-silicon-valley), to [strikes](https://www.wired.com/story/hollywood-saved-your-job-from-ai-2023-will-it-last/), [protests](https://www.theguardian.com/technology/2026/mar/10/thousands-authors-publish-empty-book-protest-ai-work-copyright), [public outcry](https://blogs.lse.ac.uk/impactofsocialsciences/2020/08/26/fk-the-algorithm-what-the-world-can-learn-from-the-uks-a-level-grading-fiasco/) and [lawsuits](https://www.bakerlaw.com/services/artificial-intelligence-ai/case-tracker-artificial-intelligence-copyrights-and-class-actions/). [Driving these acts](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5287068) are perceived threats to jobs, ethics, safety, democracy and sovereignty, and the environment.

AI is also described as an existential [risk to creative industries](https://www.ism.org/brave-new-world/#read-the-report), including [music](https://www.bbc.com/news/articles/cvg1gr5v333o), [fiction](https://www.nytimes.com/2026/03/19/books/shy-girl-book-ai.html) and [film](https://www.nytimes.com/2026/02/16/movies/tom-cruise-brad-pitt-artificial-intelligence-seedance.html). In the United Kingdom, generative AI has been [characterised](https://www.ism.org/brave-new-world/#read-the-report) as an “industrial scale theft” that threatens a £124.6 billion (A$237bn) creative sector and more than 2.4 million jobs.

People have long used civil disobedience to address social injustices. Famously, [Rosa Parks’](https://theconversation.com/who-was-rosa-parks-and-what-did-she-do-in-the-fight-for-racial-equality-51539) refusal to sit at the back of a bus in Alabama led to a [13-month bus boycott](https://kinginstitute.stanford.edu/montgomery-bus-boycott) by tens of thousands of Black residents. It only ended when racial segregation on public transport was deemed unconstitutional in the United States.

[Acts of sabotage](https://archive.iww.org/history/icons/sabotage/) have also long been central to collective action against injustice. In fights for labour rights, workers have employed [diverse tactics](https://inthesetimes.com/article/when-sabotage-carried-the-union-label) to reduce efficiency and productivity. This has ranged from hotel workers putting salt in sugar bowls to farm workers breaking machinery.

Data poisoning can be viewed as a modern version of these historic actions.

## How does data poisoning work?

[Data poisoning](https://theconversation.com/what-is-ai-poisoning-a-computer-scientist-explains-267728) means deliberately inserting misleading, biased, or nonsensical content into the data AI models learn from, to make their outputs worse. Only [250 poisoned documents](https://www.anthropic.com/research/small-samples-poison) in a dataset could compromise outputs across AI models of any size.

There are various ways to poison data. Some require highly technical skills, others are accessible to anyone with an internet connection – if their text or images are used as training data.

Researchers have developed several data poisoning tools that exploit the vulnerabilities of AI models. [Glaze and Nightshade](https://nightshade.cs.uchicago.edu/aboutus.html) enable artists to make poisoned visual images that can’t be used as training data. The tool [CoProtector](https://dl.acm.org/doi/pdf/10.1145/3485447.3512225) defends against the exploitation of open source code repositories like Github. Monash University and the Australian Federal Police have created [Silverer](https://ia.acs.org.au/article/2025/afp-fights-deepfakes-with-poisoned-ai-data.html), enabling social media users to doctor personal images to prevent them from being used in deepfakes.

![A grid of images showing relatively normal generated images which are distorted when created with poisoned data.](https://images.theconversation.com/files/729472/original/file-20260413-57-3m1gj3.png?ixlib=rb-4.1.1&q=15&auto=format&w=754&h=548&fit=crop&dpr=3)

Example images of AI model output generated with data poisoned with the Nightshade tool. Shan et al., arXiv (2023), CC BY

But you don’t need a tool or advanced skills to affect AI. Simply [creating websites](https://www.schneier.com/blog/archives/2026/02/poisoning-ai-training-data.html) with factitious information, making [jokes in Reddit](https://ia.acs.org.au/article/2024/google-goes-viral-after-ai-says-to-put-glue-on-pizza-eat-rocks.html), [feeding models](https://www.nature.com/articles/s41586-024-07566-y) their own outputs, or [editing Wikipedia](https://arxiv.org/pdf/2302.10149) can poison data.

Data poisoning is commonly presented as a [dangerous](https://theconversation.com/how-poisoned-data-can-trick-ai-and-how-to-stop-it-256423) act perpetrated by “ [cyber criminals](https://www.ibm.com/think/topics/data-poisoning) ” or “ [malicious actors](https://cybersecuritycrc.org.au/remote-assets/sites/default/files/2023-11/Poison%20the%20well%20-%20AI,%20data%20integrity%20and%20emerging%20cyber%20threats.pdf) ”. But what if it’s used to protect human rights?

## Is data poisoning legal? Is it ethical?

[Legal obligations](https://www.penningtonslaw.com/insights/legal-perspectives-on-ai-data-poisoning/) related to data poisoning are often directed to AI developers and organisations. The [EU Artificial Intelligence Act](https://artificialintelligenceact.eu/article/15/) requires that appropriate measures are adopted to prevent and detect data poisoning.

The legal status of AI data poisoning by individual users is [less clear](https://irshadjournals.com/index.php/ujldp/article/view/472). Criminal penalties may apply under [US](https://www.justice.gov/jm/jm-9-48000-computer-fraud) or [UK](https://www.legislation.gov.uk/ukpga/1990/18/contents) computer fraud and misuse laws. Interference with an AI model would also likely breach the terms of service of AI companies.

If AI data poisoning is unlawful, questions could still be asked about its [ethical status](https://doi.org/10.1007/s44206-023-00039-1). Philosophers have long recognised that [civil disobedience](https://plato.stanford.edu/entries/civil-disobedience/) can be justifiable in circumstances where legally sanctioned practices produce serious injustice.

If AI companies are operating with state approval in ways that impact citizens’ rights to [privacy](https://hai.stanford.edu/news/privacy-ai-era-how-do-we-protect-our-personal-information), [copyright](https://sites.usc.edu/ai-knowledge-hub/ai-challenges-copyright-ethics-and-trust/), [safe and secure work](https://theconversation.com/ai-could-mark-the-end-of-young-people-learning-on-the-job-with-terrible-results-275352), quality [education](https://theconversation.com/almost-80-of-australian-uni-students-now-use-ai-this-is-creating-an-illusion-of-competence-278413), [social](https://theconversation.com/in-a-lonely-world-widespread-ai-chatbots-and-companions-pose-unique-psychological-risks-263615) and [sexual safety](https://www.esafety.gov.au/industry/tech-trends-and-challenges/deepfakes), data poisoning may constitute ethical civil disobedience.

For philosopher [John Rawls](https://www.jstor.org/stable/j.ctvkjb25m?turn_away=true&seq=1), “\[civil disobedience\] is one of the stabilising devices of a constitutional system, although by definition an illegal one”.

If the intention is to prevent [mass unemployment](https://www.newsweek.com/ai-could-destroy-100-million-jobs-senate-report-10846992), preserve the [integrity of elections](https://arxiv.org/abs/2406.01862), and protect against social harms ([suicide](https://www.abc.net.au/news/2025-08-12/how-young-australians-being-impacted-by-ai/105630108), [child abuse](https://www.iwf.org.uk/about-us/why-we-exist/our-research/how-ai-is-being-abused-to-create-child-sexual-abuse-imagery/), increased [human isolation](https://www.psychologytoday.com/au/blog/talking-about-trauma/202509/is-artificial-intelligence-perpetuating-loneliness), loss of [human creativity](https://www.linkedin.com/pulse/experts-have-spoken-generative-ai-ruining-human-creativity-raza-rrlcc) and [environmental degradation](https://mit-genai.pubpub.org/pub/8ulgrckc/release/2)), data poisoning could align with the principles of justice that underpin democratic social institutions.

A significant problem with data poisoning is that even if models become compromised – and outputs grow inconsistent, misleading, or nonsensical – users [overly trust AI systems](https://doi.org/10.1016/j.chb.2024.108352). Data poisoning then could contribute to harms it seeks to resist, amplifying the inaccuracy of systems humans are increasingly relying on, irrespective of their quality and effects.

Data poisoning is not simply an immoral cyber crime. It can be an ethically complex strategy to address social injustices. AI development needs to be of collective benefit and aligned with public values and interests. If AI company employees [are asking](https://www.newyorker.com/magazine/2026/04/13/sam-altman-may-control-our-future-can-he-be-trusted) “ [Are we the baddies?](https://en.wikipedia.org/wiki/Are_We_the_Baddies%3F)”, history may prove that in some cases data poisoners are on the side of good.