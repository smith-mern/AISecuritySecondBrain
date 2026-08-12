#!/usr/bin/env node
// Post-build machine-readability layer for the Quartz site.
//
// Quartz v5 is cloned at build time and never vendored here (see deploy-site.yml),
// so there is no Head.tsx in this repo to customise. Rewriting the built HTML after
// the fact is the only way to add canonical/JSON-LD without vendoring Quartz or
// publishing a custom plugin package — and it survives a QUARTZ_REF bump untouched.
//
// Emits into the output dir:
//   llms.txt       — llmstxt.org index: title, summary, linked page list
//   llms-full.txt  — the whole corpus as one plain-text file
//   robots.txt     — allow-all + sitemap pointer
// and injects into every built page:
//   <link rel="canonical">          — self-referencing, was missing entirely
//   <script type="application/ld+json"> — TechArticle + BreadcrumbList (+ Dataset on the index)
//
// Usage: postbuild-seo.mjs <staged-content-dir> <output-dir> [quartz.config.yaml]
//
// Reads the STAGED content (not wiki/) because staging is what decides the
// published title/description for each page. One source of truth, no drift.

import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs"
import { join, relative, dirname, basename, sep } from "node:path"

const [contentDir, outDir, configPath = "quartz.config.yaml"] = process.argv.slice(2)
if (!contentDir || !outDir) {
  console.error("usage: postbuild-seo.mjs <staged-content-dir> <output-dir> [config]")
  process.exit(1)
}

// ponytail: one regex beats a YAML dep for a single scalar we control.
const baseUrlRaw = readFileSync(configPath, "utf8").match(/^\s*baseUrl:\s*(.+)$/m)?.[1]?.trim()
if (!baseUrlRaw) {
  console.error(`could not read baseUrl from ${configPath}`)
  process.exit(1)
}
const ORIGIN = `https://${baseUrlRaw.replace(/^https?:\/\//, "").replace(/\/$/, "")}`

const walk = (dir, ext) => {
  const out = []
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) out.push(...walk(full, ext))
    else if (entry.endsWith(ext)) out.push(full)
  }
  return out
}

// Frontmatter here is written by stage-content.sh, so it is a known-shape subset of
// YAML: flat keys, double-quoted strings. Not a general parser and does not need to be.
function parseFrontmatter(raw) {
  if (!raw.startsWith("---\n")) return { data: {}, body: raw }
  const end = raw.indexOf("\n---\n", 3)
  if (end === -1) return { data: {}, body: raw }
  const data = {}
  for (const line of raw.slice(4, end).split("\n")) {
    const m = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/)
    if (!m) continue
    let v = m[2].trim()
    if (v.startsWith('"') && v.endsWith('"') && v.length > 1) {
      v = v.slice(1, -1).replace(/\\"/g, '"')
    }
    data[m[1]] = v
  }
  return { data, body: raw.slice(end + 5) }
}

// The staged body carries an injected "Star on GitHub" CTA block. Useful on the web
// page, pure noise in a text corpus fed to a model.
const stripHtmlChrome = (body) =>
  body
    .split("\n")
    .filter((l) => !/^\s*<p[\s>]/.test(l) && !/^\s*<\/p>/.test(l) && !/^\s*<a href=/.test(l))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()

// content/foo/bar.md -> foo/bar ; content/foo/index.md -> foo ; content/index.md -> ""
const slugOf = (mdPath) => {
  const rel = relative(contentDir, mdPath).split(sep).join("/")
  const noExt = rel.replace(/\.md$/, "")
  return noExt === "index" ? "" : noExt.replace(/\/index$/, "")
}
// Quartz's own sitemap gives index pages a trailing slash and leaf pages none. A
// canonical that disagrees with the sitemap is worse than no canonical, so match it.
const urlOf = (slug, isIndex = false) =>
  slug ? `${ORIGIN}/${slug}${isIndex ? "/" : ""}` : `${ORIGIN}/`

const pages = walk(contentDir, ".md")
  .map((file) => {
    const { data, body } = parseFrontmatter(readFileSync(file, "utf8"))
    const slug = slugOf(file)
    const isIndex = basename(file) === "index.md"
    return {
      file,
      slug,
      url: urlOf(slug, isIndex),
      title: data.title || basename(file, ".md"),
      description: data.description || "",
      modified: data.modified || "",
      body: stripHtmlChrome(body),
      collection: slug.includes("/") ? slug.split("/")[0] : slug ? slug : "",
      isIndex,
      // ponytail: log.md is an append-only build journal — a real page, but noise in
      // an LLM index. Kept out of llms*.txt, still gets canonical + JSON-LD.
      isLog: basename(file) === "log.md",
    }
  })
  .sort((a, b) => a.slug.localeCompare(b.slug))

const bySlug = new Map(pages.map((p) => [p.slug, p]))
const root = bySlug.get("")

// ---------------------------------------------------------------- llms.txt
const collections = [...new Set(pages.map((p) => p.collection).filter(Boolean))].sort()
const sectionTitle = (c) => (bySlug.get(c)?.title || c).replace(/\s*[—-]\s*Index\s*$/, "")
const firstParagraph = (body) =>
  body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .find((p) => p && !p.startsWith("#") && !p.startsWith("<") && !p.startsWith("-"))
    ?.replace(/\s+/g, " ") ?? ""

const bullet = (p) => `- [${p.title}](${p.url})${p.description ? `: ${p.description}` : ""}`

const llms = [
  `# ${root?.title ?? "AI Security Second Brain"}`,
  "",
  `> ${root?.description ?? ""}`,
  "",
  firstParagraph(root?.body ?? ""),
  "",
]
for (const c of collections) {
  const index = bySlug.get(c)
  const children = pages.filter((p) => p.collection === c && !p.isIndex && !p.isLog)
  if (!index && !children.length) continue
  llms.push(`## ${sectionTitle(c)}`, "")
  if (index) llms.push(bullet(index))
  for (const p of children) llms.push(bullet(p))
  llms.push("")
}
writeFileSync(join(outDir, "llms.txt"), llms.join("\n").replace(/\n{3,}/g, "\n\n"))

// ----------------------------------------------------------- llms-full.txt
const corpus = [root, ...pages.filter((p) => p !== root && !p.isLog)]
  .filter(Boolean)
  .map((p) =>
    [
      `# ${p.title}`,
      "",
      `Source: ${p.url}`,
      p.modified ? `Last updated: ${p.modified}` : "",
      "",
      p.body,
    ]
      .filter((l) => l !== "")
      .join("\n"),
  )
  .join("\n\n---\n\n")
writeFileSync(
  join(outDir, "llms-full.txt"),
  `# ${root?.title ?? ""} — full text\n\n> ${root?.description ?? ""}\n\n---\n\n${corpus}\n`,
)

// -------------------------------------------------------------- robots.txt
// NOTE: on a github.io PROJECT page crawlers only read smith-mern.github.io/robots.txt,
// which this repo does not control. Harmless here, and correct the moment a custom
// domain is pointed at the site.
writeFileSync(
  join(outDir, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`,
)

// ----------------------------------------- canonical + JSON-LD into built HTML
const jsonLd = (page, htmlUrl) => {
  const graph = []
  if (page) {
    const article = {
      "@type": "TechArticle",
      headline: page.title,
      url: htmlUrl,
      mainEntityOfPage: htmlUrl,
      isPartOf: { "@type": "WebSite", name: root?.title, url: `${ORIGIN}/` },
    }
    if (page.description) article.description = page.description
    if (page.modified) article.dateModified = page.modified
    graph.push(article)

    const trail = [{ "@type": "ListItem", position: 1, name: root?.title, item: `${ORIGIN}/` }]
    if (page.collection && page.collection !== page.slug) {
      trail.push({
        "@type": "ListItem",
        position: 2,
        name: sectionTitle(page.collection),
        item: urlOf(page.collection, true),
      })
    }
    if (page.slug) {
      trail.push({
        "@type": "ListItem",
        position: trail.length + 1,
        name: page.title,
        item: htmlUrl,
      })
    }
    if (trail.length > 1) graph.push({ "@type": "BreadcrumbList", itemListElement: trail })
  }

  if (page && page === root) {
    graph.push({
      "@type": "Dataset",
      name: root.title,
      description: root.description,
      url: `${ORIGIN}/`,
      license: "https://github.com/smith-mern/AISecuritySecondBrain",
      isAccessibleForFree: true,
      creator: { "@type": "Organization", name: root.title },
      // Counts come from the index page's own copy, not invented here.
      size: `${pages.filter((p) => !p.isIndex && !p.isLog).length} pages`,
      keywords: ["AI security", "LLM security", "OWASP LLM Top 10", "MITRE ATLAS", "prompt injection"],
    })
  }
  if (!graph.length) return null
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph })
}

// public/foo/bar.html -> foo/bar ; public/foo/index.html -> foo (index) ; public/index.html -> "" (index)
const slugOfHtml = (htmlPath) => {
  const rel = relative(outDir, htmlPath).split(sep).join("/").replace(/\.html$/, "")
  if (rel === "index") return { slug: "", isIndex: true }
  if (rel.endsWith("/index")) return { slug: rel.replace(/\/index$/, ""), isIndex: true }
  return { slug: rel, isIndex: false }
}

let injected = 0
let canonicalOnly = 0
for (const htmlFile of walk(outDir, ".html")) {
  const { slug, isIndex } = slugOfHtml(htmlFile)
  if (slug === "404") continue

  let html = readFileSync(htmlFile, "utf8")
  const closeHead = html.indexOf("</head>")
  if (closeHead === -1) continue

  const url = urlOf(slug, isIndex)
  const page = bySlug.get(slug)
  const add = []

  // Quartz emits none today; guard keeps it at exactly one if that ever changes.
  if (!/<link[^>]+rel=["']canonical["']/i.test(html)) {
    add.push(`<link rel="canonical" href="${url}">`)
  }
  // Quartz emits index.xml but never links it, so nothing can autodiscover the feed.
  if (!/<link[^>]+type=["']application\/rss\+xml["']/i.test(html)) {
    add.push(
      `<link rel="alternate" type="application/rss+xml" title="${root?.title ?? ""}" href="${ORIGIN}/index.xml">`,
    )
  }
  const ld = jsonLd(page, url)
  if (ld && !html.includes('type="application/ld+json"')) {
    add.push(`<script type="application/ld+json">${ld.replace(/</g, "\\u003c")}</script>`)
  }
  if (!add.length) continue

  html = html.slice(0, closeHead) + add.join("") + html.slice(closeHead)
  writeFileSync(htmlFile, html)
  page ? injected++ : canonicalOnly++
}

console.log(
  `postbuild-seo: llms.txt (${pages.filter((p) => !p.isLog).length} pages indexed), ` +
    `llms-full.txt, robots.txt written to ${outDir}\n` +
    `postbuild-seo: ${injected} page(s) got canonical + JSON-LD, ` +
    `${canonicalOnly} generated page(s) got canonical only`,
)
