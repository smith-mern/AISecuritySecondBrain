#!/usr/bin/env bash
# Stage wiki/ for a Quartz build. Reads wiki/, writes a throwaway copy.
# The vault itself is never modified — pages have no YAML frontmatter by design
# and that stays true.
#
# Quartz titles pages from frontmatter and falls back to the filename slug, so
# without this every page would render and share as "ai-supply-chain" instead of
# "AI Supply Chain Attacks". This lifts each page's first H1 into a title field
# and drops that H1 from the body, so the title appears once, not twice.
#
# Usage: stage-content.sh <src-dir> <dest-dir>
set -euo pipefail

src="${1:?usage: stage-content.sh <src> <dest>}"
dest="${2:?usage: stage-content.sh <src> <dest>}"

here=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
hero="$here/../site/home-hero.md"

repo_url="https://github.com/smith-mern/AISecuritySecondBrain"

# Shown on every page. The site's job is to convert readers into people who clone
# or star the repo, and a link buried in the footer does not ask.
read -r -d '' cta <<HTML || true
<p style="margin:0 0 1.75rem"><a href="$repo_url" style="display:inline-block;padding:0.4rem 0.85rem;border-radius:6px;background:var(--secondary);color:var(--light);text-decoration:none;font-size:0.9rem;font-weight:600">⭐ Star on GitHub</a></p>
HTML

rm -rf "$dest"
mkdir -p "$dest"
cp -R "$src"/. "$dest"/

staged=0
skipped=0

while IFS= read -r -d '' file; do
  # Already has frontmatter? Leave it alone — an explicit title wins.
  if [ "$(head -c 4 "$file")" = "---
" ]; then
    skipped=$((skipped + 1))
    continue
  fi

  title=$(grep -m1 '^# ' "$file" 2>/dev/null | sed 's/^# //' || true)
  if [ -z "$title" ]; then
    skipped=$((skipped + 1))
    continue
  fi

  # Double quotes are the only character that can break a YAML double-quoted
  # scalar here; titles legitimately contain ':' and em dashes.
  escaped=${title//\"/\\\"}

  # The staged copy is outside git, so Quartz would date every page to the build.
  # Carry the real last-commit date across from the source file.
  rel=${file#"$dest"/}
  modified=$(git -C "$(dirname "$src")" log -1 --format=%aI -- "$(basename "$src")/$rel" 2>/dev/null || true)

  # og:description — what shows in Slack/X/LinkedIn previews. Left to Quartz it
  # becomes the first prose it finds, which on the root index is the phrase
  # "Root index for the wiki. One entry per source collection in raw/" — internal
  # jargon and no hook. Every page already states a Summary; use that.
  # Wikilinks are flattened to their display text: a description reaches humans as the
  # og:description in a Slack/Google preview and machines as JSON-LD and llms.txt, and
  # "[[memory-poisoning|T1]]" is noise in all of them.
  desc=$(grep -m1 '^\*\*Summary\*\*:' "$file" 2>/dev/null |
    sed -e 's/^\*\*Summary\*\*: *//' -e 's/\*\*//g' -e 's/`//g' \
      -e 's/\[\[[^]|]*|\([^]]*\)\]\]/\1/g' -e 's/\[\[\([^]]*\)\]\]/\1/g' || true)

  if [ "$rel" = "index.md" ]; then
    title="AI Security Second Brain"
    escaped=$title
    desc="92 fully-cited pages on AI/LLM security — OWASP LLM Top 10, MITRE ATLAS, prompt injection, agentic threats. Every claim traces to its source."
  fi

  escaped_desc=${desc//\"/\\\"}

  tmp=$(mktemp)
  {
    printf -- '---\ntitle: "%s"\n' "$escaped"
    [ -n "$escaped_desc" ] && printf -- 'description: "%s"\n' "$escaped_desc"
    [ -n "$modified" ] && printf -- 'modified: %s\n' "$modified"
    printf -- '---\n\n'

    if [ "$rel" = "index.md" ] && [ -f "$hero" ]; then
      # The homepage is a landing page for people who have never heard of this,
      # not a table of contents. The hero carries its own CTA.
      cat "$hero"
      printf -- '\n'
    else
      printf -- '%s\n\n' "$cta"
    fi

    # Drop only the first H1 (Quartz renders the title itself); keep the rest.
    awk -v seen=0 '/^# / && seen==0 { seen=1; next } { print }' "$file"
  } >"$tmp"
  mv "$tmp" "$file"
  staged=$((staged + 1))
done < <(find "$dest" -name '*.md' -print0)

echo "staged $staged page(s) with titles, skipped $skipped"
