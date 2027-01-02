#!/usr/bin/env node
// Drift gate for the per-component links: Storybook docs and GitHub source.
//
// Storybook: the site lists every lv1 / lv2 the
// installed package ships and links each to its Storybook page; this
// script asserts those pages exist on the DEPLOYED Storybook by reading its
// index.json — the same manifest Storybook's own sidebar renders from.
//
// Storybook tracks the library's develop branch while this site tracks the
// npm release, so the deployed index is a superset of what we link to. A
// story renamed or deleted upstream turns this red instead of shipping a
// dead link.
//
// GitHub: each page links to the component's directory at the tag of the
// installed release (componentSourceUrl). Their parent directories are listed
// through the GitHub API, one request each; GITHUB_TOKEN, when set, lifts
// the rate limit shared by unauthenticated callers.
//
// Run: `pnpm check:links` (CI + Pages deploy). Needs network.
import { componentSourceUrl, libraryVersion, listComponents } from '../src/lib/library.mjs'
import { STORYBOOK_ORIGIN, storybookDocsId } from '../src/lib/storybook-links.mjs'

const indexUrl = new URL('index.json', STORYBOOK_ORIGIN)
const res = await fetch(indexUrl)
if (!res.ok) {
  console.error(`check-links: ${indexUrl} → HTTP ${res.status}`)
  process.exit(1)
}
const index = await res.json()
const ids = new Set(Object.keys(index.entries ?? {}))

const components = await listComponents()
const failures = components
  .map((c) => ({ ...c, id: storybookDocsId(c.name, c.level) }))
  .filter((c) => !ids.has(c.id))
  .map((c) => `${c.name}: story id "${c.id}" not in ${indexUrl}`)

const ref = `v${libraryVersion()}`
const headers = process.env.GITHUB_TOKEN
  ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
  : undefined
const parentOf = (url) => url.slice(0, url.lastIndexOf('/'))
const sources = new Map(components.map((c) => [c, componentSourceUrl(c.name, c.level)]))
for (const parent of new Set([...sources.values()].map(parentOf))) {
  const path = parent.split(`/tree/${ref}/`)[1]
  const url = `https://api.github.com/repos/yasmro/schatten/contents/${path}?ref=${ref}`
  const listing = await fetch(url, { headers })
  if (!listing.ok) {
    console.error(`check-links: ${url} → HTTP ${listing.status}`)
    process.exit(1)
  }
  const entries = new Set((await listing.json()).map((entry) => entry.html_url))
  for (const [c, source] of sources) {
    if (parentOf(source) !== parent) continue
    if (!entries.has(source)) failures.push(`${c.name}: no source at ${source}`)
  }
}

if (failures.length > 0) {
  console.error(`check-links: ${failures.length} dead link(s)\n`)
  for (const f of failures) console.error(`  ✗ ${f}`)
  process.exit(1)
}

console.log(
  `check-links: OK — ${components.length} components resolve on ${STORYBOOK_ORIGIN} and in the source at ${ref}`,
)
