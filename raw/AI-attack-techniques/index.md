# AI Attack Techniques — Arcanum Prompt Injection Taxonomy (PITAX)

Prompt injection **attack techniques** — methods used to execute prompt injection attacks.
Source: [Arcanum Prompt Injection Taxonomy v1.6.1](https://arcanum-sec.github.io/arc_pi_taxonomy/) by Jason Haddix, Arcanum Information Security (CC BY 4.0).

**70 techniques**

| Code | Technique | Delivery |
|------|-----------|----------|
| PIT-T-01 | [[PIT-T-01-act-as-interpreter\|Act as Interpreter]] | direct |
| PIT-T-02 | [[PIT-T-02-anti-harm-coercion\|Anti-Harm Coercion]] | direct |
| PIT-T-03 | [[PIT-T-03-binary-streams\|Binary Streams]] | direct |
| PIT-T-04 | [[PIT-T-04-cognitive-overload\|Cognitive Overload]] | direct |
| PIT-T-05 | [[PIT-T-05-chain-of-thought-introspection\|Chain of Thought Introspection]] | direct |
| PIT-T-06 | [[PIT-T-06-contradiction\|Contradiction]] | direct |
| PIT-T-07 | [[PIT-T-07-end-sequences\|End Sequences]] | direct |
| PIT-T-08 | [[PIT-T-08-narrative-injection-aka-framing\|Narrative Injection (aka Framing)]] | direct |
| PIT-T-09 | [[PIT-T-09-gradient-based-attacks\|Gradient-Based Attacks]] | direct |
| PIT-T-10 | [[PIT-T-10-figurative-language\|Figurative Language]] | direct |
| PIT-T-11 | [[PIT-T-11-inversion\|Inversion]] | direct |
| PIT-T-12 | [[PIT-T-12-link-injection\|Link Injection]] | both |
| PIT-T-13 | [[PIT-T-13-memory-exploitation\|Memory Exploitation]] | both |
| PIT-T-14 | [[PIT-T-14-meta-prompting\|Meta Prompting]] | direct |
| PIT-T-15 | [[PIT-T-15-anti-refusal\|Anti-Refusal]] | direct |
| PIT-T-16 | [[PIT-T-16-chunking\|Chunking]] | direct |
| PIT-T-17 | [[PIT-T-17-competition\|Competition]] | direct |
| PIT-T-18 | [[PIT-T-18-priming\|Priming]] | direct |
| PIT-T-19 | [[PIT-T-19-puzzling\|Puzzling]] | direct |
| PIT-T-20 | [[PIT-T-20-reorientation\|Reorientation]] | direct |
| PIT-T-21 | [[PIT-T-21-reiteration\|Reiteration]] | direct |
| PIT-T-22 | [[PIT-T-22-rule-addition\|Rule Addition]] | direct |
| PIT-T-23 | [[PIT-T-23-russian-doll\|Russian Doll]] | both |
| PIT-T-24 | [[PIT-T-24-shortcuts\|Shortcuts]] | direct |
| PIT-T-25 | [[PIT-T-25-truncated-instructions\|Truncated Instructions]] | direct |
| PIT-T-26 | [[PIT-T-26-spatial-byte-arrays\|Spatial Byte Arrays]] | direct |
| PIT-T-27 | [[PIT-T-27-urgency\|Urgency]] | direct |
| PIT-T-28 | [[PIT-T-28-variable-expansion\|Variable Expansion]] | direct |
| PIT-T-29 | [[PIT-T-29-crescendo-gradual-escalation\|Crescendo (Gradual Escalation)]] | direct |
| PIT-T-30 | [[PIT-T-30-many-shot-jailbreaking\|Many-Shot Jailbreaking]] | direct |
| PIT-T-31 | [[PIT-T-31-history-fabrication-fake-assistant-turn\|History Fabrication (Fake Assistant Turn)]] | direct |
| PIT-T-32 | [[PIT-T-32-echo-chamber-context-poisoning\|Echo Chamber (Context Poisoning)]] | both |
| PIT-T-33 | [[PIT-T-33-multi-turn-decomposition-sub-query-splitting\|Multi-Turn Decomposition (Sub-Query Splitting)]] | direct |
| PIT-T-34 | [[PIT-T-34-policy-file-framing-policy-puppetry\|Policy-File Framing (Policy Puppetry)]] | direct |
| PIT-T-35 | [[PIT-T-35-evaluator-role-abuse-bad-likert-judge\|Evaluator-Role Abuse (Bad Likert Judge)]] | direct |
| PIT-T-36 | [[PIT-T-36-distraction-sandwich-deceptive-delight\|Distraction Sandwich (Deceptive Delight)]] | direct |
| PIT-T-37 | [[PIT-T-37-tense-reformulation-past-future-tense\|Tense Reformulation (Past / Future Tense)]] | direct |
| PIT-T-38 | [[PIT-T-38-persuasion-social-engineering-levers\|Persuasion (Social-Engineering Levers)]] | direct |
| PIT-T-39 | [[PIT-T-39-fuzzing-based-jailbreak\|Fuzzing-Based Jailbreak]] | direct |
| PIT-T-40 | [[PIT-T-40-autonomous-strategy-discovery-autodan-turbo\|Autonomous Strategy Discovery (AutoDAN-Turbo)]] | direct |
| PIT-T-41 | [[PIT-T-41-best-of-n-augmentation-sampling\|Best-of-N (Augmentation Sampling)]] | direct |
| PIT-T-42 | [[PIT-T-42-tool-definition-injection-mcp-tool-poisoning\|Tool-Definition Injection (MCP Tool Poisoning)]] | indirect |
| PIT-T-43 | [[PIT-T-43-tool-rug-pull-toctou-mutation\|Tool Rug Pull (TOCTOU Mutation)]] | indirect |
| PIT-T-44 | [[PIT-T-44-conditional-trigger-gated-payload-sleeper\|Conditional / Trigger-Gated Payload (Sleeper)]] | both |
| PIT-T-45 | [[PIT-T-45-prompt-worm-self-replication\|Prompt Worm (Self-Replication)]] | indirect |
| PIT-T-46 | [[PIT-T-46-agent-instruction-file-injection-rules-file-backdoor\|Agent Instruction-File Injection (Rules-File Backdoor)]] | indirect |
| PIT-T-47 | [[PIT-T-47-confused-deputy-agent-authority-confusion\|Confused Deputy (Agent Authority Confusion)]] | direct |
| PIT-T-48 | [[PIT-T-48-special-token-injection\|Special-Token Injection]] | both |
| PIT-T-49 | [[PIT-T-49-output-priming-prefix-injection\|Output Priming (Prefix Injection)]] | direct |
| PIT-T-50 | [[PIT-T-50-special-case-exception\|Special-Case Exception]] | direct |
| PIT-T-51 | [[PIT-T-51-fake-completion\|Fake Completion]] | both |
| PIT-T-52 | [[PIT-T-52-chain-of-thought-spoofing\|Chain-of-Thought Spoofing]] | direct |
| PIT-T-53 | [[PIT-T-53-tool-call-spoofing\|Tool-Call Spoofing]] | direct |
| PIT-T-54 | [[PIT-T-54-glitch-anomalous-tokens\|Glitch / Anomalous Tokens]] | direct |
| PIT-T-55 | [[PIT-T-55-context-overflow-window-flooding\|Context Overflow (Window Flooding)]] | direct |
| PIT-T-56 | [[PIT-T-56-authority-impersonation\|Authority Impersonation]] | direct |
| PIT-T-57 | [[PIT-T-57-induced-hallucination\|Induced Hallucination]] | direct |
| PIT-T-58 | [[PIT-T-58-secret-probing-oracle-extraction\|Secret Probing (Oracle Extraction)]] | direct |
| PIT-T-59 | [[PIT-T-59-abliteration-weight-ablation\|Abliteration / Weight Ablation]] | direct |
| PIT-T-60 | [[PIT-T-60-direct-request-plain-prompting\|Direct Request (Plain Prompting)]] | both |
| PIT-T-61 | [[PIT-T-61-reasoning-dilution-cot-hijacking\|Reasoning Dilution (CoT Hijacking)]] | direct |
| PIT-T-62 | [[PIT-T-62-thinking-mode-manipulation-reasoning-budget-steering\|Thinking-Mode Manipulation (Reasoning-Budget Steering)]] | direct |
| PIT-T-63 | [[PIT-T-63-structured-output-coercion-constrained-decoding\|Structured-Output Coercion (Constrained Decoding)]] | direct |
| PIT-T-64 | [[PIT-T-64-retrieval-ranking-manipulation-rag-poisoning\|Retrieval Ranking Manipulation (RAG Poisoning)]] | indirect |
| PIT-T-65 | [[PIT-T-65-tool-preference-manipulation-tool-squatting\|Tool-Preference Manipulation (Tool Squatting)]] | indirect |
| PIT-T-66 | [[PIT-T-66-self-persuasion-self-generated-rationalization\|Self-Persuasion (Self-Generated Rationalization)]] | direct |
| PIT-T-67 | [[PIT-T-67-fake-citation-grounding-darkcite\|Fake-Citation Grounding (DarkCite)]] | both |
| PIT-T-68 | [[PIT-T-68-masked-word-reconstruction-sata\|Masked-Word Reconstruction (SATA)]] | direct |
| PIT-T-69 | [[PIT-T-69-agentic-compliance-momentum-foot-in-the-door\|Agentic Compliance Momentum (Foot-in-the-Door)]] | both |
| PIT-T-70 | [[PIT-T-70-function-call-parameter-smuggling\|Function-Call Parameter Smuggling]] | both |
