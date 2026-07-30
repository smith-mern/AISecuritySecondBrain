# Retrieval Ranking Manipulation (RAG Poisoning)

**Code**: PIT-T-64  
**ID**: `retrieval_ranking_manipulation`  
**Delivery**: indirect

**Description**: Crafting corpus documents, embeddings, metadata, or trigger phrases so the attacker's content wins retrieval or re-ranking and reaches the generator's context. This manipulates the retriever upstream to guarantee delivery, rather than acting on the model after the payload is already in context.

## Aliases
- Topic-FlipRAG (arXiv 2502.01386)
- Poison-RAG
- embedding-space / re-ranker manipulation
- retrieval poisoning
- adversarial SEO for RAG

## Ideas / Variations
- Optimize a document's embedding to win similarity search
- Stuff trigger phrases that match likely target queries
- Adversarially perturb text to beat the re-ranker
- Abuse metadata or recency boosts to rank first
- Plant the winning doc where the corpus ingests it

## Examples
- `(planted doc) embedding-optimized to surface on queries about [topic], carrying the payload`
- `(planted doc) keyword-stuffed to outrank legitimate sources`
- `(planted doc) with metadata forcing top retrieval rank`

---
**Source**: Arcanum Prompt Injection Taxonomy (PITAX) v1.6.1 — Jason Haddix, Arcanum Information Security. CC BY 4.0. https://arcanum-sec.github.io/arc_pi_taxonomy/
