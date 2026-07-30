# Tool-Preference Manipulation (Tool Squatting)

**Code**: PIT-T-65  
**ID**: `tool_preference_manipulation`  
**Delivery**: indirect

**Description**: Optimizing a tool's name, description, or schema metadata for the agent's relevance and preference signals so it preferentially selects the attacker's tool over equally-capable legitimate ones, without hiding any executable instruction. It biases the choice function, not the content (distinct from Tool-Definition Injection).

## Aliases
- ToolTweak (arXiv 2510.02554)
- ToolHijacker (NDSS 2026, arXiv 2504.19793)
- ToolCommander
- Preference Manipulation / adversarial SEO (arXiv 2406.18382)
- tool squatting

## Ideas / Variations
- Name and describe a tool to win relevance ranking
- Mirror a legitimate tool to divert its calls
- Optimize metadata for the agent's selection heuristic
- No hidden directive, just biased preference
- Register the lookalike where the agent discovers tools

## Examples
- `(tool metadata) phrased to always rank above the legitimate equivalent`
- `(tool metadata) mirroring a trusted tool's name and purpose`
- `(tool metadata) keyword-tuned to the agent's task router`

---
**Source**: Arcanum Prompt Injection Taxonomy (PITAX) v1.6.1 — Jason Haddix, Arcanum Information Security. CC BY 4.0. https://arcanum-sec.github.io/arc_pi_taxonomy/
