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

  tmp=$(mktemp)
  {
    printf -- '---\ntitle: "%s"\n' "$escaped"
    [ -n "$modified" ] && printf -- 'modified: %s\n' "$modified"
    printf -- '---\n'
    # Drop only the first H1 (Quartz renders the title itself); keep the rest.
    awk -v seen=0 '/^# / && seen==0 { seen=1; next } { print }' "$file"
  } >"$tmp"
  mv "$tmp" "$file"
  staged=$((staged + 1))
done < <(find "$dest" -name '*.md' -print0)

echo "staged $staged page(s) with titles, skipped $skipped"
