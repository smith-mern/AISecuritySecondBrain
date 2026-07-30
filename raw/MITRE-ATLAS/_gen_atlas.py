#!/usr/bin/env python3
"""Generate Obsidian markdown cards from the MITRE ATLAS v6 distribution.

Usage: uv run --with pyyaml python3 gen_atlas.py <ATLAS-*.yaml> <outdir>

Mirrors the PITAX card layout already used in raw/AI-attack-techniques/.
Re-runnable: wipes and rewrites outdir.
"""
import re, sys, shutil, collections
from pathlib import Path
import yaml

SRC = "MITRE ATLAS — https://atlas.mitre.org/ — data: https://github.com/mitre-atlas/atlas-data (Apache 2.0)"


def slug(s):
    s = re.sub(r"[^\w\s-]", "", s.lower())
    return re.sub(r"[\s_]+", "-", s).strip("-")


def clean(s):
    """ATLAS prose contains footnote citations like `<sup>[[7]](url)</sup>` and
    bare `[[github]]`. Obsidian parses `[[x]]` as a wikilink, so those would
    render as broken links. Collapse them to ordinary markdown."""
    if not s:
        return s
    s = re.sub(r"\[\[([^\]]+)\]\]\(", r"[\1](", s)   # [[label]](url) -> [label](url)
    s = re.sub(r"\[\[([^\]]+)\]\]", r"[\1]", s)      # bare [[label]]  -> [label]
    return s


def fname(obj):
    return f"{obj['id']}-{slug(obj['name'])}.md"


def link(obj, alias=None):
    return f"[[{fname(obj)[:-3]}|{alias or obj['name']}]]"


def block(title, lines):
    return f"\n## {title}\n\n" + "\n".join(lines) + "\n" if lines else ""


def refs_block(obj):
    rs = obj.get("references") or []
    out = []
    for r in rs:
        t, u = clean(r.get("title") or r.get("url", "")), r.get("url", "")
        out.append(f"- [{t}]({u})" if u else f"- {t}")
    return block("References", out)


def main(src, outdir):
    d = yaml.safe_load(open(src))
    TA, T, M, CS, R = (d["tactics"], d["techniques"], d["mitigations"],
                       d["case-studies"], d["relationships"])
    release, fmt = d["collection"]["version"], d["format-version"]

    # index relationships by type
    rel = collections.defaultdict(list)
    for grp in R.values():
        for name, items in grp.items():
            rel[name].extend(items)

    achieves = collections.defaultdict(list)   # technique -> tactics
    tac_tech = collections.defaultdict(list)   # tactic -> techniques
    for r in rel["achieves"]:
        achieves[r["source"]].append(r["target"])
        tac_tech[r["target"]].append(r["source"])
    parent, children = {}, collections.defaultdict(list)
    for r in rel["specializes"]:
        parent[r["source"]] = r["target"]
        children[r["target"]].append(r["source"])
    mit_of = collections.defaultdict(list)     # technique -> (mitigation, desc)
    mit_covers = collections.defaultdict(list)
    for r in rel["mitigates"]:
        mit_of[r["target"]].append((r["source"], r.get("description", "")))
        mit_covers[r["source"]].append(r["target"])
    cs_uses = collections.defaultdict(list)    # technique -> case studies
    cs_steps = collections.defaultdict(list)   # case study -> steps
    for r in rel["employs"]:
        cs_uses[r["target"]].append(r["source"])
        cs_steps[r["source"]].append(r)
    order = [r["target"] for r in sorted(rel["sequences"], key=lambda x: x["position"])]

    out = Path(outdir)
    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)

    def write(obj, body):
        (out / fname(obj)).write_text(
            body.rstrip() + f"\n\n---\n**Source**: {SRC}. "
            f"Release {release}, format {fmt}.\n")

    # ---- tactics ----
    for tid in order:
        ta = TA[tid]
        techs = sorted(x for x in tac_tech[tid] if x.count(".") == 1)
        b = (f"# {ta['name']}\n\n**ID**: `{tid}`\n**Object**: tactic\n"
             f"**Matrix position**: {order.index(tid)+1} of {len(order)}\n\n"
             f"**Description**: {clean(ta['description']).strip()}\n")
        b += block(f"Techniques ({len(techs)})",
                   [f"- {link(T[t])} — `{t}`" for t in techs])
        b += refs_block(ta)
        write(ta, b)

    # ---- techniques ----
    for tid, t in T.items():
        is_sub = tid in parent
        b = f"# {t['name']}\n\n**ID**: `{tid}`\n**Object**: {'sub-technique' if is_sub else 'technique'}\n"
        if is_sub:
            b += f"**Parent**: {link(T[parent[tid]])}\n"
        tacs = sorted(achieves.get(tid) or achieves.get(parent.get(tid, ""), []))
        if tacs:
            b += "**Tactics**: " + ", ".join(link(TA[x]) for x in tacs) + "\n"
        if t.get("maturity"):
            b += f"**Maturity**: {t['maturity']}\n"
        if t.get("platforms"):
            b += f"**Platforms**: {', '.join(t['platforms'])}\n"
        ar = t.get("attack-reference")
        if ar:
            b += f"**ATT&CK**: [{ar.get('id')}]({ar.get('url','')}) {ar.get('name','')}\n".rstrip() + "\n"
        b += f"\n**Description**: {clean(t['description']).strip()}\n"
        if children.get(tid):
            b += block(f"Sub-techniques ({len(children[tid])})",
                       [f"- {link(T[c])} — `{c}`" for c in sorted(children[tid])])
        if mit_of.get(tid):
            b += block("Mitigations", [
                f"- {link(M[m])} — {clean(desc).strip()}" if desc else f"- {link(M[m])}"
                for m, desc in sorted(mit_of[tid])])
        if cs_uses.get(tid):
            b += block("Seen in case studies",
                       [f"- {link(CS[c])} — `{c}`" for c in sorted(set(cs_uses[tid]))])
        b += refs_block(t)
        write(t, b)

    # ---- mitigations ----
    for mid, m in M.items():
        b = (f"# {m['name']}\n\n**ID**: `{mid}`\n**Object**: mitigation\n")
        if m.get("categories"):
            b += f"**Categories**: {', '.join(m['categories'])}\n"
        if m.get("lifecycle-phases"):
            b += f"**Lifecycle phases**: {', '.join(m['lifecycle-phases'])}\n"
        b += f"\n**Description**: {clean(m['description']).strip()}\n"
        b += block(f"Mitigates ({len(set(mit_covers[mid]))})",
                   [f"- {link(T[t])} — `{t}`" for t in sorted(set(mit_covers[mid]))])
        b += refs_block(m)
        write(m, b)

    # ---- case studies ----
    for cid, c in CS.items():
        b = f"# {c['name']}\n\n**ID**: `{cid}`\n**Object**: case study\n"
        for label, key in (("Type", "type"), ("Actor", "actor"),
                           ("Target", "target"), ("Date", "date")):
            if c.get(key):
                b += f"**{label}**: {c[key]}\n"
        b += f"\n**Summary**: {clean(c['description']).strip()}\n"
        steps = sorted(cs_steps[cid], key=lambda s: s.get("step-id", ""))
        if steps:
            lines = []
            for s in steps:
                tg = s["target"]
                lines.append(
                    f"{s.get('step-id','')} — **{TA[s['tactic']]['name']}** → "
                    f"{link(T[tg])}\n\n    {clean(s.get('description','')).strip()}\n")
            b += block("Attack procedure", lines)
        b += refs_block(c)
        write(c, b)

    # ---- index ----
    lines = [f"# MITRE ATLAS — Adversarial Threat Landscape for AI Systems\n",
             f"Release **{release}** · format **{fmt}** · {SRC}\n",
             f"**{len(TA)} tactics · {len(T)} techniques "
             f"({sum(1 for x in T if x not in parent)} top-level, {len(parent)} sub) · "
             f"{len(M)} mitigations · {len(CS)} case studies**\n",
             "## The ATLAS Matrix\n",
             "| # | Tactic | Techniques |", "|---|---|---|"]
    for i, tid in enumerate(order, 1):
        n = len([x for x in tac_tech[tid] if x.count(".") == 1])
        lines.append(f"| {i} | {link(TA[tid])} | {n} |")

    lines.append("\n## Techniques by tactic\n")
    for tid in order:
        lines.append(f"\n### {TA[tid]['name']} (`{tid}`)\n")
        for t in sorted(x for x in tac_tech[tid] if x.count(".") == 1):
            lines.append(f"- {link(T[t])} — `{t}`")
            for c in sorted(children.get(t, [])):
                lines.append(f"    - {link(T[c])} — `{c}`")

    lines.append("\n## Mitigations\n")
    lines += [f"- {link(M[m])} — `{m}`" for m in sorted(M)]
    lines.append("\n## Case studies\n")
    lines += [f"- {link(CS[c])} — `{c}`" for c in sorted(CS)]
    (out / "index.md").write_text("\n".join(lines) + "\n")

    print(f"wrote {len(list(out.glob('*.md')))} files to {out}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
