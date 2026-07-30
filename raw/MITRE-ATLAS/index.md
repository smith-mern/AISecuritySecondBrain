# MITRE ATLAS — Adversarial Threat Landscape for AI Systems

Release **2026.06** · format **6.0.0** · MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0)

**16 tactics · 173 techniques (103 top-level, 70 sub) · 35 mitigations · 63 case studies**

## The ATLAS Matrix

| # | Tactic | Techniques |
|---|---|---|
| 1 | [[AML.TA0002-reconnaissance|Reconnaissance]] | 8 |
| 2 | [[AML.TA0003-resource-development|Resource Development]] | 13 |
| 3 | [[AML.TA0004-initial-access|Initial Access]] | 7 |
| 4 | [[AML.TA0000-ai-model-access|AI Model Access]] | 4 |
| 5 | [[AML.TA0005-execution|Execution]] | 6 |
| 6 | [[AML.TA0006-persistence|Persistence]] | 9 |
| 7 | [[AML.TA0012-privilege-escalation|Privilege Escalation]] | 4 |
| 8 | [[AML.TA0007-defense-evasion|Defense Evasion]] | 15 |
| 9 | [[AML.TA0013-credential-access|Credential Access]] | 7 |
| 10 | [[AML.TA0008-discovery|Discovery]] | 9 |
| 11 | [[AML.TA0015-lateral-movement|Lateral Movement]] | 2 |
| 12 | [[AML.TA0009-collection|Collection]] | 4 |
| 13 | [[AML.TA0001-ai-attack-staging|AI Attack Staging]] | 6 |
| 14 | [[AML.TA0014-command-and-control|Command and Control]] | 4 |
| 15 | [[AML.TA0010-exfiltration|Exfiltration]] | 6 |
| 16 | [[AML.TA0011-impact|Impact]] | 9 |

## Techniques by tactic


### Reconnaissance (`AML.TA0002`)

- [[AML.T0000-search-open-technical-databases|Search Open Technical Databases]] — `AML.T0000`
    - [[AML.T0000.000-journals-and-conference-proceedings|Journals and Conference Proceedings]] — `AML.T0000.000`
    - [[AML.T0000.001-pre-print-repositories|Pre-Print Repositories]] — `AML.T0000.001`
    - [[AML.T0000.002-technical-blogs|Technical Blogs]] — `AML.T0000.002`
- [[AML.T0001-search-open-ai-vulnerability-analysis|Search Open AI Vulnerability Analysis]] — `AML.T0001`
- [[AML.T0003-search-victim-owned-websites|Search Victim-Owned Websites]] — `AML.T0003`
- [[AML.T0004-search-application-repositories|Search Application Repositories]] — `AML.T0004`
- [[AML.T0006-active-scanning|Active Scanning]] — `AML.T0006`
- [[AML.T0064-gather-rag-indexed-targets|Gather RAG-Indexed Targets]] — `AML.T0064`
- [[AML.T0087-gather-victim-identity-information|Gather Victim Identity Information]] — `AML.T0087`
- [[AML.T0095-search-open-websitesdomains|Search Open Websites/Domains]] — `AML.T0095`
    - [[AML.T0095.000-code-repositories|Code Repositories]] — `AML.T0095.000`

### Resource Development (`AML.TA0003`)

- [[AML.T0002-acquire-public-ai-artifacts|Acquire Public AI Artifacts]] — `AML.T0002`
    - [[AML.T0002.000-datasets|Datasets]] — `AML.T0002.000`
    - [[AML.T0002.001-models|Models]] — `AML.T0002.001`
    - [[AML.T0002.002-ai-agent-configuration|AI Agent Configuration]] — `AML.T0002.002`
- [[AML.T0008-acquire-infrastructure|Acquire Infrastructure]] — `AML.T0008`
    - [[AML.T0008.000-ai-development-workspaces|AI Development Workspaces]] — `AML.T0008.000`
    - [[AML.T0008.001-consumer-hardware|Consumer Hardware]] — `AML.T0008.001`
    - [[AML.T0008.002-domains|Domains]] — `AML.T0008.002`
    - [[AML.T0008.003-physical-countermeasures|Physical Countermeasures]] — `AML.T0008.003`
    - [[AML.T0008.004-serverless|Serverless]] — `AML.T0008.004`
    - [[AML.T0008.005-ai-service-proxies|AI Service Proxies]] — `AML.T0008.005`
- [[AML.T0016-obtain-capabilities|Obtain Capabilities]] — `AML.T0016`
    - [[AML.T0016.000-adversarial-ai-attack-implementations|Adversarial AI Attack Implementations]] — `AML.T0016.000`
    - [[AML.T0016.001-software-tools|Software Tools]] — `AML.T0016.001`
    - [[AML.T0016.002-generative-ai|Generative AI]] — `AML.T0016.002`
- [[AML.T0017-develop-capabilities|Develop Capabilities]] — `AML.T0017`
    - [[AML.T0017.000-adversarial-ai-attacks|Adversarial AI Attacks]] — `AML.T0017.000`
- [[AML.T0019-publish-poisoned-datasets|Publish Poisoned Datasets]] — `AML.T0019`
- [[AML.T0020-poison-training-data|Poison Training Data]] — `AML.T0020`
- [[AML.T0021-establish-accounts|Establish Accounts]] — `AML.T0021`
- [[AML.T0058-publish-poisoned-models|Publish Poisoned Models]] — `AML.T0058`
- [[AML.T0060-publish-hallucinated-entities|Publish Hallucinated Entities]] — `AML.T0060`
- [[AML.T0065-llm-prompt-crafting|LLM Prompt Crafting]] — `AML.T0065`
- [[AML.T0066-retrieval-content-crafting|Retrieval Content Crafting]] — `AML.T0066`
- [[AML.T0079-stage-capabilities|Stage Capabilities]] — `AML.T0079`
- [[AML.T0104-publish-poisoned-ai-agent-tool|Publish Poisoned AI Agent Tool]] — `AML.T0104`

### Initial Access (`AML.TA0004`)

- [[AML.T0010-ai-supply-chain-compromise|AI Supply Chain Compromise]] — `AML.T0010`
    - [[AML.T0010.000-hardware|Hardware]] — `AML.T0010.000`
    - [[AML.T0010.001-ai-software|AI Software]] — `AML.T0010.001`
    - [[AML.T0010.002-data|Data]] — `AML.T0010.002`
    - [[AML.T0010.003-model|Model]] — `AML.T0010.003`
    - [[AML.T0010.004-container-registry|Container Registry]] — `AML.T0010.004`
    - [[AML.T0010.005-ai-agent-tool|AI Agent Tool]] — `AML.T0010.005`
- [[AML.T0012-valid-accounts|Valid Accounts]] — `AML.T0012`
- [[AML.T0015-evade-ai-model|Evade AI Model]] — `AML.T0015`
- [[AML.T0049-exploit-public-facing-application|Exploit Public-Facing Application]] — `AML.T0049`
- [[AML.T0052-phishing|Phishing]] — `AML.T0052`
    - [[AML.T0052.000-spearphishing-via-social-engineering-llm|Spearphishing via Social Engineering LLM]] — `AML.T0052.000`
    - [[AML.T0052.001-deepfake-assisted-phishing|Deepfake-Assisted Phishing]] — `AML.T0052.001`
- [[AML.T0078-drive-by-compromise|Drive-by Compromise]] — `AML.T0078`
- [[AML.T0093-prompt-infiltration-via-public-facing-application|Prompt Infiltration via Public-Facing Application]] — `AML.T0093`

### AI Model Access (`AML.TA0000`)

- [[AML.T0040-ai-model-inference-api-access|AI Model Inference API Access]] — `AML.T0040`
- [[AML.T0041-physical-environment-access|Physical Environment Access]] — `AML.T0041`
- [[AML.T0044-full-ai-model-access|Full AI Model Access]] — `AML.T0044`
- [[AML.T0047-ai-enabled-product-or-service|AI-Enabled Product or Service]] — `AML.T0047`

### Execution (`AML.TA0005`)

- [[AML.T0011-user-execution|User Execution]] — `AML.T0011`
    - [[AML.T0011.000-unsafe-ai-artifacts|Unsafe AI Artifacts]] — `AML.T0011.000`
    - [[AML.T0011.001-malicious-package|Malicious Package]] — `AML.T0011.001`
    - [[AML.T0011.002-poisoned-ai-agent-tool|Poisoned AI Agent Tool]] — `AML.T0011.002`
    - [[AML.T0011.003-malicious-link|Malicious Link]] — `AML.T0011.003`
- [[AML.T0050-command-and-scripting-interpreter|Command and Scripting Interpreter]] — `AML.T0050`
- [[AML.T0051-llm-prompt-injection|LLM Prompt Injection]] — `AML.T0051`
    - [[AML.T0051.000-direct|Direct]] — `AML.T0051.000`
    - [[AML.T0051.001-indirect|Indirect]] — `AML.T0051.001`
    - [[AML.T0051.002-triggered|Triggered]] — `AML.T0051.002`
- [[AML.T0053-ai-agent-tool-invocation|AI Agent Tool Invocation]] — `AML.T0053`
- [[AML.T0100-ai-agent-clickbait|AI Agent Clickbait]] — `AML.T0100`
- [[AML.T0103-deploy-ai-agent|Deploy AI Agent]] — `AML.T0103`

### Persistence (`AML.TA0006`)

- [[AML.T0018-manipulate-ai-model|Manipulate AI Model]] — `AML.T0018`
    - [[AML.T0018.000-poison-ai-model|Poison AI Model]] — `AML.T0018.000`
    - [[AML.T0018.001-modify-ai-model-architecture|Modify AI Model Architecture]] — `AML.T0018.001`
    - [[AML.T0018.002-embed-malware|Embed Malware]] — `AML.T0018.002`
- [[AML.T0020-poison-training-data|Poison Training Data]] — `AML.T0020`
- [[AML.T0061-llm-prompt-self-replication|LLM Prompt Self-Replication]] — `AML.T0061`
- [[AML.T0070-rag-poisoning|RAG Poisoning]] — `AML.T0070`
- [[AML.T0080-ai-agent-context-poisoning|AI Agent Context Poisoning]] — `AML.T0080`
    - [[AML.T0080.000-memory|Memory]] — `AML.T0080.000`
    - [[AML.T0080.001-thread|Thread]] — `AML.T0080.001`
- [[AML.T0081-modify-ai-agent-configuration|Modify AI Agent Configuration]] — `AML.T0081`
- [[AML.T0093-prompt-infiltration-via-public-facing-application|Prompt Infiltration via Public-Facing Application]] — `AML.T0093`
- [[AML.T0099-ai-agent-tool-data-poisoning|AI Agent Tool Data Poisoning]] — `AML.T0099`
- [[AML.T0110-ai-agent-tool-poisoning|AI Agent Tool Poisoning]] — `AML.T0110`

### Privilege Escalation (`AML.TA0012`)

- [[AML.T0012-valid-accounts|Valid Accounts]] — `AML.T0012`
- [[AML.T0053-ai-agent-tool-invocation|AI Agent Tool Invocation]] — `AML.T0053`
- [[AML.T0054-llm-jailbreak|LLM Jailbreak]] — `AML.T0054`
- [[AML.T0105-escape-to-host|Escape to Host]] — `AML.T0105`

### Defense Evasion (`AML.TA0007`)

- [[AML.T0015-evade-ai-model|Evade AI Model]] — `AML.T0015`
- [[AML.T0054-llm-jailbreak|LLM Jailbreak]] — `AML.T0054`
- [[AML.T0067-llm-trusted-output-components-manipulation|LLM Trusted Output Components Manipulation]] — `AML.T0067`
    - [[AML.T0067.000-citations|Citations]] — `AML.T0067.000`
- [[AML.T0068-llm-prompt-obfuscation|LLM Prompt Obfuscation]] — `AML.T0068`
- [[AML.T0071-false-rag-entry-injection|False RAG Entry Injection]] — `AML.T0071`
- [[AML.T0073-impersonation|Impersonation]] — `AML.T0073`
- [[AML.T0074-masquerading|Masquerading]] — `AML.T0074`
- [[AML.T0076-corrupt-ai-model|Corrupt AI Model]] — `AML.T0076`
- [[AML.T0081-modify-ai-agent-configuration|Modify AI Agent Configuration]] — `AML.T0081`
- [[AML.T0092-manipulate-user-llm-chat-history|Manipulate User LLM Chat History]] — `AML.T0092`
- [[AML.T0094-delay-execution-of-llm-instructions|Delay Execution of LLM Instructions]] — `AML.T0094`
- [[AML.T0097-virtualizationsandbox-evasion|Virtualization/Sandbox Evasion]] — `AML.T0097`
- [[AML.T0107-exploitation-for-defense-evasion|Exploitation for Defense Evasion]] — `AML.T0107`
- [[AML.T0109-ai-supply-chain-rug-pull|AI Supply Chain Rug Pull]] — `AML.T0109`
- [[AML.T0111-ai-supply-chain-reputation-inflation|AI Supply Chain Reputation Inflation]] — `AML.T0111`

### Credential Access (`AML.TA0013`)

- [[AML.T0055-unsecured-credentials|Unsecured Credentials]] — `AML.T0055`
- [[AML.T0082-rag-credential-harvesting|RAG Credential Harvesting]] — `AML.T0082`
- [[AML.T0083-credentials-from-ai-agent-configuration|Credentials from AI Agent Configuration]] — `AML.T0083`
- [[AML.T0090-os-credential-dumping|OS Credential Dumping]] — `AML.T0090`
- [[AML.T0098-ai-agent-tool-credential-harvesting|AI Agent Tool Credential Harvesting]] — `AML.T0098`
- [[AML.T0106-exploitation-for-credential-access|Exploitation for Credential Access]] — `AML.T0106`
- [[AML.T0113-steal-web-session-cookie|Steal Web Session Cookie]] — `AML.T0113`

### Discovery (`AML.TA0008`)

- [[AML.T0007-discover-ai-artifacts|Discover AI Artifacts]] — `AML.T0007`
- [[AML.T0013-discover-ai-model-ontology|Discover AI Model Ontology]] — `AML.T0013`
- [[AML.T0014-discover-ai-model-family|Discover AI Model Family]] — `AML.T0014`
- [[AML.T0062-discover-llm-hallucinations|Discover LLM Hallucinations]] — `AML.T0062`
- [[AML.T0063-discover-ai-model-outputs|Discover AI Model Outputs]] — `AML.T0063`
- [[AML.T0069-discover-llm-system-information|Discover LLM System Information]] — `AML.T0069`
    - [[AML.T0069.000-special-character-sets|Special Character Sets]] — `AML.T0069.000`
    - [[AML.T0069.001-system-instruction-keywords|System Instruction Keywords]] — `AML.T0069.001`
    - [[AML.T0069.002-system-prompt|System Prompt]] — `AML.T0069.002`
- [[AML.T0075-cloud-service-discovery|Cloud Service Discovery]] — `AML.T0075`
- [[AML.T0084-discover-ai-agent-configuration|Discover AI Agent Configuration]] — `AML.T0084`
    - [[AML.T0084.000-embedded-knowledge|Embedded Knowledge]] — `AML.T0084.000`
    - [[AML.T0084.001-tool-definitions|Tool Definitions]] — `AML.T0084.001`
    - [[AML.T0084.002-activation-triggers|Activation Triggers]] — `AML.T0084.002`
    - [[AML.T0084.003-call-chains|Call Chains]] — `AML.T0084.003`
- [[AML.T0089-process-discovery|Process Discovery]] — `AML.T0089`

### Lateral Movement (`AML.TA0015`)

- [[AML.T0052-phishing|Phishing]] — `AML.T0052`
    - [[AML.T0052.000-spearphishing-via-social-engineering-llm|Spearphishing via Social Engineering LLM]] — `AML.T0052.000`
    - [[AML.T0052.001-deepfake-assisted-phishing|Deepfake-Assisted Phishing]] — `AML.T0052.001`
- [[AML.T0091-use-alternate-authentication-material|Use Alternate Authentication Material]] — `AML.T0091`
    - [[AML.T0091.000-application-access-token|Application Access Token]] — `AML.T0091.000`
    - [[AML.T0091.001-web-session-cookie|Web Session Cookie]] — `AML.T0091.001`

### Collection (`AML.TA0009`)

- [[AML.T0035-ai-artifact-collection|AI Artifact Collection]] — `AML.T0035`
- [[AML.T0036-data-from-information-repositories|Data from Information Repositories]] — `AML.T0036`
- [[AML.T0037-data-from-local-system|Data from Local System]] — `AML.T0037`
- [[AML.T0085-data-from-ai-services|Data from AI Services]] — `AML.T0085`
    - [[AML.T0085.000-rag-databases|RAG Databases]] — `AML.T0085.000`
    - [[AML.T0085.001-ai-agent-tools|AI Agent Tools]] — `AML.T0085.001`

### AI Attack Staging (`AML.TA0001`)

- [[AML.T0005-create-proxy-ai-model|Create Proxy AI Model]] — `AML.T0005`
    - [[AML.T0005.000-train-proxy-via-gathered-ai-artifacts|Train Proxy via Gathered AI Artifacts]] — `AML.T0005.000`
    - [[AML.T0005.001-train-proxy-via-replication|Train Proxy via Replication]] — `AML.T0005.001`
    - [[AML.T0005.002-use-pre-trained-model|Use Pre-Trained Model]] — `AML.T0005.002`
- [[AML.T0018-manipulate-ai-model|Manipulate AI Model]] — `AML.T0018`
    - [[AML.T0018.000-poison-ai-model|Poison AI Model]] — `AML.T0018.000`
    - [[AML.T0018.001-modify-ai-model-architecture|Modify AI Model Architecture]] — `AML.T0018.001`
    - [[AML.T0018.002-embed-malware|Embed Malware]] — `AML.T0018.002`
- [[AML.T0042-verify-attack|Verify Attack]] — `AML.T0042`
- [[AML.T0043-craft-adversarial-data|Craft Adversarial Data]] — `AML.T0043`
    - [[AML.T0043.000-white-box-optimization|White-Box Optimization]] — `AML.T0043.000`
    - [[AML.T0043.001-black-box-optimization|Black-Box Optimization]] — `AML.T0043.001`
    - [[AML.T0043.002-black-box-transfer|Black-Box Transfer]] — `AML.T0043.002`
    - [[AML.T0043.003-manual-modification|Manual Modification]] — `AML.T0043.003`
    - [[AML.T0043.004-insert-backdoor-trigger|Insert Backdoor Trigger]] — `AML.T0043.004`
- [[AML.T0088-generate-deepfakes|Generate Deepfakes]] — `AML.T0088`
- [[AML.T0102-generate-malicious-commands|Generate Malicious Commands]] — `AML.T0102`

### Command and Control (`AML.TA0014`)

- [[AML.T0072-reverse-shell|Reverse Shell]] — `AML.T0072`
- [[AML.T0096-ai-service-api|AI Service API]] — `AML.T0096`
- [[AML.T0108-ai-agent|AI Agent]] — `AML.T0108`
- [[AML.T0114-ai-service-web-interface|AI Service Web Interface]] — `AML.T0114`

### Exfiltration (`AML.TA0010`)

- [[AML.T0024-exfiltration-via-ai-inference-api|Exfiltration via AI Inference API]] — `AML.T0024`
    - [[AML.T0024.000-infer-training-data-membership|Infer Training Data Membership]] — `AML.T0024.000`
    - [[AML.T0024.001-invert-ai-model|Invert AI Model]] — `AML.T0024.001`
    - [[AML.T0024.002-extract-ai-model|Extract AI Model]] — `AML.T0024.002`
- [[AML.T0025-exfiltration-via-cyber-means|Exfiltration via Cyber Means]] — `AML.T0025`
- [[AML.T0056-extract-llm-system-prompt|Extract LLM System Prompt]] — `AML.T0056`
- [[AML.T0057-llm-data-leakage|LLM Data Leakage]] — `AML.T0057`
- [[AML.T0077-llm-response-rendering|LLM Response Rendering]] — `AML.T0077`
- [[AML.T0086-exfiltration-via-ai-agent-tool-invocation|Exfiltration via AI Agent Tool Invocation]] — `AML.T0086`

### Impact (`AML.TA0011`)

- [[AML.T0015-evade-ai-model|Evade AI Model]] — `AML.T0015`
- [[AML.T0029-denial-of-ai-service|Denial of AI Service]] — `AML.T0029`
- [[AML.T0031-erode-ai-model-integrity|Erode AI Model Integrity]] — `AML.T0031`
- [[AML.T0034-cost-harvesting|Cost Harvesting]] — `AML.T0034`
    - [[AML.T0034.000-excessive-queries|Excessive Queries]] — `AML.T0034.000`
    - [[AML.T0034.001-resource-intensive-queries|Resource-Intensive Queries]] — `AML.T0034.001`
    - [[AML.T0034.002-agentic-resource-consumption|Agentic Resource Consumption]] — `AML.T0034.002`
- [[AML.T0046-spamming-ai-system-with-chaff-data|Spamming AI System with Chaff Data]] — `AML.T0046`
- [[AML.T0048-external-harms|External Harms]] — `AML.T0048`
    - [[AML.T0048.000-financial-harm|Financial Harm]] — `AML.T0048.000`
    - [[AML.T0048.001-reputational-harm|Reputational Harm]] — `AML.T0048.001`
    - [[AML.T0048.002-societal-harm|Societal Harm]] — `AML.T0048.002`
    - [[AML.T0048.003-user-harm|User Harm]] — `AML.T0048.003`
    - [[AML.T0048.004-ai-intellectual-property-theft|AI Intellectual Property Theft]] — `AML.T0048.004`
- [[AML.T0059-erode-dataset-integrity|Erode Dataset Integrity]] — `AML.T0059`
- [[AML.T0101-data-destruction-via-ai-agent-tool-invocation|Data Destruction via AI Agent Tool Invocation]] — `AML.T0101`
- [[AML.T0112-machine-compromise|Machine Compromise]] — `AML.T0112`
    - [[AML.T0112.000-local-ai-agent|Local AI Agent]] — `AML.T0112.000`
    - [[AML.T0112.001-ai-artifacts|AI Artifacts]] — `AML.T0112.001`

## Mitigations

- [[AML.M0000-limit-public-release-of-information|Limit Public Release of Information]] — `AML.M0000`
- [[AML.M0001-limit-model-artifact-release|Limit Model Artifact Release]] — `AML.M0001`
- [[AML.M0002-passive-ai-output-obfuscation|Passive AI Output Obfuscation]] — `AML.M0002`
- [[AML.M0003-model-hardening|Model Hardening]] — `AML.M0003`
- [[AML.M0004-restrict-number-of-ai-model-queries|Restrict Number of AI Model Queries]] — `AML.M0004`
- [[AML.M0005-control-access-to-ai-models-and-data-at-rest|Control Access to AI Models and Data at Rest]] — `AML.M0005`
- [[AML.M0006-use-ensemble-methods|Use Ensemble Methods]] — `AML.M0006`
- [[AML.M0007-sanitize-training-data|Sanitize Training Data]] — `AML.M0007`
- [[AML.M0008-validate-ai-model|Validate AI Model]] — `AML.M0008`
- [[AML.M0009-use-multi-modal-sensors|Use Multi-Modal Sensors]] — `AML.M0009`
- [[AML.M0010-input-restoration|Input Restoration]] — `AML.M0010`
- [[AML.M0011-restrict-library-loading|Restrict Library Loading]] — `AML.M0011`
- [[AML.M0012-encrypt-sensitive-information|Encrypt Sensitive Information]] — `AML.M0012`
- [[AML.M0013-code-signing|Code Signing]] — `AML.M0013`
- [[AML.M0014-verify-ai-artifacts|Verify AI Artifacts]] — `AML.M0014`
- [[AML.M0015-adversarial-input-detection|Adversarial Input Detection]] — `AML.M0015`
- [[AML.M0016-vulnerability-scanning|Vulnerability Scanning]] — `AML.M0016`
- [[AML.M0017-ai-model-distribution-methods|AI Model Distribution Methods]] — `AML.M0017`
- [[AML.M0018-user-training|User Training]] — `AML.M0018`
- [[AML.M0019-control-access-to-ai-models-and-data-in-production|Control Access to AI Models and Data in Production]] — `AML.M0019`
- [[AML.M0020-generative-ai-guardrails|Generative AI Guardrails]] — `AML.M0020`
- [[AML.M0021-generative-ai-guidelines|Generative AI Guidelines]] — `AML.M0021`
- [[AML.M0022-generative-ai-model-alignment|Generative AI Model Alignment]] — `AML.M0022`
- [[AML.M0023-ai-bill-of-materials|AI Bill of Materials]] — `AML.M0023`
- [[AML.M0024-ai-telemetry-logging|AI Telemetry Logging]] — `AML.M0024`
- [[AML.M0025-maintain-ai-dataset-provenance|Maintain AI Dataset Provenance]] — `AML.M0025`
- [[AML.M0026-privileged-ai-agent-permissions-configuration|Privileged AI Agent Permissions Configuration]] — `AML.M0026`
- [[AML.M0027-single-user-ai-agent-permissions-configuration|Single-User AI Agent Permissions Configuration]] — `AML.M0027`
- [[AML.M0028-ai-agent-tools-permissions-configuration|AI Agent Tools Permissions Configuration]] — `AML.M0028`
- [[AML.M0029-human-in-the-loop-for-ai-agent-actions|Human In-the-Loop for AI Agent Actions]] — `AML.M0029`
- [[AML.M0030-restrict-ai-agent-tool-invocation-on-untrusted-data|Restrict AI Agent Tool Invocation on Untrusted Data]] — `AML.M0030`
- [[AML.M0031-memory-hardening|Memory Hardening]] — `AML.M0031`
- [[AML.M0032-segmentation-of-ai-agent-components|Segmentation of AI Agent Components]] — `AML.M0032`
- [[AML.M0033-input-and-output-validation-for-ai-agent-components|Input and Output Validation for AI Agent Components]] — `AML.M0033`
- [[AML.M0034-deepfake-detection|Deepfake Detection]] — `AML.M0034`

## Case studies

- [[AML.CS0000-evasion-of-deep-learning-detector-for-malware-cc-traffic|Evasion of Deep Learning Detector for Malware C&C Traffic]] — `AML.CS0000`
- [[AML.CS0001-botnet-domain-generation-algorithm-dga-detection-evasion|Botnet Domain Generation Algorithm (DGA) Detection Evasion]] — `AML.CS0001`
- [[AML.CS0002-virustotal-poisoning|VirusTotal Poisoning]] — `AML.CS0002`
- [[AML.CS0003-bypassing-cylances-ai-malware-detection|Bypassing Cylance's AI Malware Detection]] — `AML.CS0003`
- [[AML.CS0004-camera-hijack-attack-on-facial-recognition-system|Camera Hijack Attack on Facial Recognition System]] — `AML.CS0004`
- [[AML.CS0005-attack-on-machine-translation-services|Attack on Machine Translation Services]] — `AML.CS0005`
- [[AML.CS0006-clearviewai-misconfiguration|ClearviewAI Misconfiguration]] — `AML.CS0006`
- [[AML.CS0007-gpt-2-model-replication|GPT-2 Model Replication]] — `AML.CS0007`
- [[AML.CS0008-proofpoint-evasion|ProofPoint Evasion]] — `AML.CS0008`
- [[AML.CS0009-tay-poisoning|Tay Poisoning]] — `AML.CS0009`
- [[AML.CS0010-microsoft-azure-service-disruption|Microsoft Azure Service Disruption]] — `AML.CS0010`
- [[AML.CS0011-microsoft-edge-ai-evasion|Microsoft Edge AI Evasion]] — `AML.CS0011`
- [[AML.CS0012-face-identification-system-evasion-via-physical-countermeasures|Face Identification System Evasion via Physical Countermeasures]] — `AML.CS0012`
- [[AML.CS0013-backdoor-attack-on-deep-learning-models-in-mobile-apps|Backdoor Attack on Deep Learning Models in Mobile Apps]] — `AML.CS0013`
- [[AML.CS0014-confusing-antimalware-neural-networks|Confusing Antimalware Neural Networks]] — `AML.CS0014`
- [[AML.CS0015-compromised-pytorch-dependency-chain|Compromised PyTorch Dependency Chain]] — `AML.CS0015`
- [[AML.CS0016-achieving-code-execution-in-mathgpt-via-prompt-injection|Achieving Code Execution in MathGPT via Prompt Injection]] — `AML.CS0016`
- [[AML.CS0017-bypassing-idme-identity-verification|Bypassing ID.me Identity Verification]] — `AML.CS0017`
- [[AML.CS0018-arbitrary-code-execution-with-google-colab|Arbitrary Code Execution with Google Colab]] — `AML.CS0018`
- [[AML.CS0019-poisongpt|PoisonGPT]] — `AML.CS0019`
- [[AML.CS0020-indirect-prompt-injection-threats-bing-chat-data-pirate|Indirect Prompt Injection Threats: Bing Chat Data Pirate]] — `AML.CS0020`
- [[AML.CS0021-chatgpt-conversation-exfiltration|ChatGPT Conversation Exfiltration]] — `AML.CS0021`
- [[AML.CS0022-chatgpt-package-hallucination|ChatGPT Package Hallucination]] — `AML.CS0022`
- [[AML.CS0023-shadowray|ShadowRay]] — `AML.CS0023`
- [[AML.CS0024-morris-ii-worm-rag-based-attack|Morris II Worm: RAG-Based Attack]] — `AML.CS0024`
- [[AML.CS0025-web-scale-data-poisoning-split-view-attack|Web-Scale Data Poisoning: Split-View Attack]] — `AML.CS0025`
- [[AML.CS0026-financial-transaction-hijacking-with-m365-copilot-as-an-insider|Financial Transaction Hijacking with M365 Copilot as an Insider]] — `AML.CS0026`
- [[AML.CS0027-organization-confusion-on-hugging-face|Organization Confusion on Hugging Face]] — `AML.CS0027`
- [[AML.CS0028-ai-model-tampering-via-supply-chain-attack|AI Model Tampering via Supply Chain Attack]] — `AML.CS0028`
- [[AML.CS0029-google-bard-conversation-exfiltration|Google Bard Conversation Exfiltration]] — `AML.CS0029`
- [[AML.CS0030-llm-jacking|LLM Jacking]] — `AML.CS0030`
- [[AML.CS0031-malicious-models-on-hugging-face|Malicious Models on Hugging Face]] — `AML.CS0031`
- [[AML.CS0032-attempted-evasion-of-ml-phishing-webpage-detection-system|Attempted Evasion of ML Phishing Webpage Detection System]] — `AML.CS0032`
- [[AML.CS0033-live-deepfake-image-injection-to-evade-mobile-kyc-verification|Live Deepfake Image Injection to Evade Mobile KYC Verification]] — `AML.CS0033`
- [[AML.CS0034-prokyc-deepfake-tool-for-account-fraud-attacks|ProKYC: Deepfake Tool for Account Fraud Attacks]] — `AML.CS0034`
- [[AML.CS0035-data-exfiltration-from-slack-ai-via-indirect-prompt-injection|Data Exfiltration from Slack AI via Indirect Prompt Injection]] — `AML.CS0035`
- [[AML.CS0036-aikatz-attacking-llm-desktop-applications|AIKatz: Attacking LLM Desktop Applications]] — `AML.CS0036`
- [[AML.CS0037-data-exfiltration-via-agent-tools-in-copilot-studio|Data Exfiltration via Agent Tools in Copilot Studio]] — `AML.CS0037`
- [[AML.CS0038-planting-instructions-for-delayed-automatic-ai-agent-tool-invocation|Planting Instructions for Delayed Automatic AI Agent Tool Invocation]] — `AML.CS0038`
- [[AML.CS0039-living-off-ai-prompt-injection-via-jira-service-management|Living Off AI: Prompt Injection via Jira Service Management]] — `AML.CS0039`
- [[AML.CS0040-hacking-chatgpts-memories-with-prompt-injection|Hacking ChatGPT's Memories with Prompt Injection]] — `AML.CS0040`
- [[AML.CS0041-rules-file-backdoor-supply-chain-attack-on-ai-coding-assistants|Rules File Backdoor: Supply Chain Attack on AI Coding Assistants]] — `AML.CS0041`
- [[AML.CS0042-sesameop-novel-backdoor-uses-openai-assistants-api-for-command-and-control|SesameOp: Novel backdoor uses OpenAI Assistants API for command and control]] — `AML.CS0042`
- [[AML.CS0043-malware-prototype-with-embedded-prompt-injection|Malware Prototype with Embedded Prompt Injection]] — `AML.CS0043`
- [[AML.CS0044-lamehug-malware-leveraging-dynamic-ai-generated-commands|LAMEHUG: Malware Leveraging Dynamic AI-Generated Commands]] — `AML.CS0044`
- [[AML.CS0045-data-exfiltration-via-an-mcp-server-used-by-cursor|Data Exfiltration via an MCP Server used by Cursor]] — `AML.CS0045`
- [[AML.CS0046-data-destruction-via-indirect-prompt-injection-targeting-claude-computer-use|Data Destruction via Indirect Prompt Injection Targeting Claude Computer-Use]] — `AML.CS0046`
- [[AML.CS0047-code-to-deploy-destructive-ai-agent-discovered-in-amazon-q-vs-code-extension|Code to Deploy Destructive AI Agent Discovered in Amazon Q VS Code Extension]] — `AML.CS0047`
- [[AML.CS0048-exposed-clawdbot-control-interfaces-leads-to-credential-access-and-execution|Exposed ClawdBot Control Interfaces Leads to Credential Access and Execution]] — `AML.CS0048`
- [[AML.CS0049-supply-chain-compromise-via-poisoned-clawdbot-skill|Supply Chain Compromise via Poisoned ClawdBot Skill]] — `AML.CS0049`
- [[AML.CS0050-openclaw-1-click-remote-code-execution|OpenClaw 1-Click Remote Code Execution]] — `AML.CS0050`
- [[AML.CS0051-openclaw-command-control-via-prompt-injection|OpenClaw Command & Control via Prompt Injection]] — `AML.CS0051`
- [[AML.CS0052-llmsmith-rce-vulnerabilities-in-llm-integrated-applications|LLMSmith: RCE Vulnerabilities in LLM-Integrated Applications]] — `AML.CS0052`
- [[AML.CS0053-poisoned-postmark-mcp-server-email-exfiltration|Poisoned Postmark MCP Server Email Exfiltration]] — `AML.CS0053`
- [[AML.CS0054-data-exfiltration-via-remote-poisoned-mcp-tool|Data Exfiltration via Remote Poisoned MCP Tool]] — `AML.CS0054`
- [[AML.CS0055-ai-clickfix-hijacking-computer-use-agents-using-clickfix|AI ClickFix: Hijacking Computer-Use Agents Using ClickFix]] — `AML.CS0055`
- [[AML.CS0056-model-distillation-campaigns-targeting-anthropic-claude|Model Distillation Campaigns Targeting Anthropic Claude]] — `AML.CS0056`
- [[AML.CS0057-storm-2139-azure-openai-guardrail-bypass|Storm-2139 Azure OpenAI Guardrail Bypass]] — `AML.CS0057`
- [[AML.CS0058-google-photos-ai-model-extraction|Google Photos AI Model Extraction]] — `AML.CS0058`
- [[AML.CS0059-echoleak-zero-click-prompt-injection-targeting-m365-copilot-for-data-exfiltration|EchoLeak: Zero-Click Prompt Injection Targeting M365 Copilot for Data Exfiltration]] — `AML.CS0059`
- [[AML.CS0060-cross-site-scripting-via-prompt-manipulation-in-lenovo-ai-chatbot|Cross-Site Scripting via Prompt Manipulation in Lenovo AI Chatbot]] — `AML.CS0060`
- [[AML.CS0061-ai-in-the-middle-web-based-ai-services-as-c2-relays|AI in the Middle: Web-Based AI Services as C2 Relays]] — `AML.CS0061`
- [[AML.CS0062-rce-vulnerability-in-semantic-kernel-search-plugin|RCE Vulnerability in Semantic Kernel Search Plugin]] — `AML.CS0062`
