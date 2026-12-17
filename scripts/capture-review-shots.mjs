#!/usr/bin/env node
// Capture screenshots of the site pages a branch changed, for the
// ブランディングアーティスト perspective in `/review-pr`.
//
// This is not a regression test. Nothing is compared or committed: the images
// answer "does this page look like Schatten?" and are read by a reviewer.
// Output goes to the gitignored `.review-shots/` and is rewritten on each run.
//
// "after" is this checkout, built and served from `dist/` on a free port. "before" is the
// deployed site, which is what `main` looks like today.
//
// Run as `pnpm review:shots` (`--base <ref>`, default origin/main;
// `--pages /brand/,/foundations/color/` to name pages instead of deriving them
// from the diff; `--no-before` to skip the deployed site).
// A diff with no visual files exits 0 without building.

import { execFileSync } from 'node:child_process'
import {
  createReadStream,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { createServer } from 'node:http'
import { extname, join } from 'node:path'

export const OUT_DIR = '.review-shots'
export const DEPLOYED = 'https://yasmro.github.io/schatten-site'

// Files that reach every page: the layout, shared chrome, global copy, and the
// library itself (a bump changes every component and token on the site).
const SYSTEM_WIDE_FILE_RE =
  /^(?:src\/layouts\/|src\/components\/(?:SideNav|SideMenu|GoogleFonts|LinkButton)\.|package\.json$|pnpm-lock\.yaml$)/
export const SYSTEM_WIDE_PAGES = ['/', '/brand/', '/foundations/color/', '/components/button/']

// Changed file → pages that render it. First match wins.
const PAGE_RULES = [
  [/^src\/pages\/\[\.\.\.locale\]\/index\.astro$/, ['/']],
  [/^src\/pages\/\[\.\.\.locale\]\/brand\.astro$/, ['/brand/']],
  [/^src\/pages\/\[\.\.\.locale\]\/foundations\.astro$/, ['/foundations/']],
  [/^src\/pages\/\[\.\.\.locale\]\/components\.astro$/, ['/components/']],
  [
    /^src\/pages\/\[\.\.\.locale\]\/foundations\/\[slug\]\.astro$/,
    ['/foundations/color/', '/foundations/typography/'],
  ],
  [
    /^src\/pages\/\[\.\.\.locale\]\/components\/\[slug\]\.astro$/,
    ['/components/button/', '/components/dialog/'],
  ],
  [/^src\/components\/foundations\/(?:Color|Swatch|SemanticSteps)/, ['/foundations/color/']],
  [/^src\/components\/foundations\/Typography\./, ['/foundations/typography/']],
  [/^src\/components\/foundations\/Iconography\./, ['/foundations/iconography/']],
  [/^src\/components\/foundations\/Spacing\./, ['/foundations/spacing/']],
  [/^src\/components\/foundations\/Radius\./, ['/foundations/radius/']],
  [/^src\/components\/foundations\/Elevation\./, ['/foundations/elevation/']],
  [/^src\/components\/foundations\/Backdrop\./, ['/foundations/backdrop/']],
  [/^src\/components\/foundations\/Motion\./, ['/foundations/motion/']],
  [/^src\/components\/foundations\/ZIndex\./, ['/foundations/z-index/']],
  [/^src\/pages\/\[\.\.\.locale\]\/guides\.astro$/, ['/guides/']],
  [
    /^src\/pages\/\[\.\.\.locale\]\/guides\/\[slug\]\.astro$|^src\/components\/(?:guides\/Accessibility|FocusDemo)\.|^src\/lib\/contrast\.mjs$/,
    ['/guides/accessibility/'],
  ],
  [/^src\/i18n\/guidePages\.ts$/, ['/guides/', '/guides/accessibility/']],
  [/^src\/components\/guides\/Layout/, ['/guides/layout/']],
  [
    /^src\/components\/(?:guides\/(?:FormComposition|FieldExamples)|FormDemo)\.|^src\/samples\/(?:sign-up|react-hook)-form\./,
    ['/guides/form-composition/'],
  ],
  [
    /^src\/components\/(?:guides\/DataTable|SortDemo)\.|^src\/samples\/\w+-table\./,
    ['/guides/data-table/'],
  ],
  [/^src\/components\/guides\/Composition\./, ['/guides/composition/']],
  [/^src\/components\/guides\/Testing\./, ['/guides/testing/']],
  [/^src\/components\/guides\/GuideTable\./, ['/guides/form-composition/', '/guides/testing/']],
  [/^src\/components\/Catalog\./, ['/foundations/', '/guides/']],
  [/^src\/components\/foundations\//, ['/foundations/color/', '/foundations/spacing/']],
  [/^src\/i18n\/foundations\.ts$/, ['/foundations/', '/foundations/color/']],
  // guides.ts is resolved per component from the diff (guidePages); this is
  // the fallback for edits outside any component's entry (types, order).
  [
    /^src\/i18n\/guides\.ts$|^src\/components\/(?:ComponentDemo|GuideExample|DoDont|CodeBlock)\./,
    ['/components/button/'],
  ],
  [/^src\/i18n\/ui\.ts$/, ['/', '/brand/']],
  [/^src\/components\/ComponentCard\./, ['/', '/components/']],
  [/^src\/components\/(?:LiveDemo|MotionDemo|CopyToast|SeasonStage)\./, ['/']],
  [/^src\/lib\//, ['/components/', '/foundations/color/']],
]

// Mode × locale. The site is bilingual by default (brand-concept §2.2), so the
// Japanese page is judged as its own typesetting, not as a translation.
export const SHOT_MATRIX = [
  { mode: 'light', locale: 'en' },
  { mode: 'dark', locale: 'en' },
  { mode: 'light', locale: 'ja' },
  { mode: 'dark', locale: 'ja' },
]

export const GUIDES_FILE = 'src/i18n/guides.ts'

// A component's entry in guides.ts: a two-space-indented key whose name is
// the page slug (`  dropdownmenu: {` → /components/dropdownmenu/).
const GUIDE_KEY_RE = /^ {2}'?([a-z0-9-]+)'?: \{/

/**
 * The component pages whose guide entries contain the changed lines.
 *
 * @param {string} text guides.ts at HEAD
 * @param {number[]} lines 1-based line numbers changed at HEAD
 * @returns {string[]} pages; empty when no line falls inside an entry
 */
export function guidePages(text, lines) {
  const source = text.split('\n')
  const pages = new Set()
  for (const line of lines) {
    for (let i = Math.min(line, source.length) - 1; i >= 0; i--) {
      const key = GUIDE_KEY_RE.exec(source[i])
      if (key) {
        pages.add(`/components/${key[1]}/`)
        break
      }
      // Reached the top level (`}` closing the previous export, a new export):
      // the line is not inside a component entry.
      if (/^\S/.test(source[i]) && i !== line - 1) break
    }
  }
  return [...pages]
}

/**
 * Line numbers at HEAD that a `git diff -U0` touches. A pure deletion counts as
 * the line it was removed after, so the entry it sat in is still found.
 *
 * @param {string} diff output of `git diff -U0`
 * @returns {number[]}
 */
export function changedLines(diff) {
  const lines = []
  for (const [, start, count] of diff.matchAll(/^@@ [^+]*\+(\d+)(?:,(\d+))? @@/gm)) {
    const n = count === undefined ? 1 : Number(count)
    const first = Number(start)
    if (n === 0) lines.push(Math.max(first, 1))
    for (let i = 0; i < n; i++) lines.push(first + i)
  }
  return lines
}

/**
 * @param {string[]} files repo-relative paths
 * @param {{ limit?: number, pagesFor?: (file: string) => string[] | null }} [options]
 *   `pagesFor` overrides the rule for a file when it returns a non-empty list
 * @returns {{ visualFiles: string[], pages: string[], omitted: string[] }}
 */
export function selectPages(files, { limit = 4, pagesFor = () => null } = {}) {
  const visualFiles = []
  const pages = new Set()
  for (const file of files) {
    if (SYSTEM_WIDE_FILE_RE.test(file)) {
      visualFiles.push(file)
      for (const p of SYSTEM_WIDE_PAGES) pages.add(p)
      continue
    }
    const rule = PAGE_RULES.find(([re]) => re.test(file))
    if (!rule) continue
    visualFiles.push(file)
    const specific = pagesFor(file)
    for (const p of specific?.length ? specific : rule[1]) pages.add(p)
  }
  const all = [...pages]
  return { visualFiles, pages: all.slice(0, limit), omitted: all.slice(limit) }
}

export const localized = (page, locale) => (locale === 'en' ? page : `/${locale}${page}`)
export const fileName = (page, { mode, locale }) =>
  `${page.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'home'}.${locale}.${mode}.png`

const DEPENDENCY_FILES = ['package.json', 'pnpm-lock.yaml']

// package.json / the lockfile change for tooling too; only a library bump
// changes what renders.
function bumpsLibrary(base, file) {
  const diff = execFileSync('git', ['diff', '-U0', `${base}...HEAD`, '--', file], {
    encoding: 'utf8',
  })
  return /^[+-](?![+-]).*@yasmro\/schatten/m.test(diff)
}

function parseArgs(argv) {
  const args = { base: 'origin/main', pages: null, before: true }
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--base') args.base = argv[++i]
    else if (argv[i] === '--pages') args.pages = argv[++i].split(',').map((s) => s.trim())
    else if (argv[i] === '--no-before') args.before = false
  }
  return args
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
}

function serveDir(root) {
  const server = createServer((req, res) => {
    let path = join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname))
    if (existsSync(path) && statSync(path).isDirectory()) path = join(path, 'index.html')
    if (!existsSync(path)) {
      res.writeHead(404).end()
      return
    }
    res.writeHead(200, { 'content-type': MIME[extname(path)] ?? 'application/octet-stream' })
    createReadStream(path).pipe(res)
  })
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)))
}

async function shoot(browser, url, file, mode) {
  const context = await browser.newContext({
    colorScheme: mode,
    viewport: { width: 1280, height: 900 },
    deviceScaleFactor: 1,
  })
  const page = await context.newPage()
  // The parts diagram reports a marker whose selector matches nothing.
  const anatomyErrors = []
  page.on('console', (msg) => {
    if (msg.type() === 'error' && msg.text().startsWith('[anatomy]')) anatomyErrors.push(msg.text())
  })
  try {
    // `load`, not `networkidle`: the deployed site's font requests can keep the
    // network busy past any sane timeout. Fonts are awaited explicitly below.
    const res = await page.goto(url, { waitUntil: 'load', timeout: 30_000 })
    if (!res?.ok()) return { ok: false, reason: `HTTP ${res?.status()}` }
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: file, fullPage: true, animations: 'disabled' })
    if (anatomyErrors.length) return { ok: false, reason: anatomyErrors.join('; ') }
    return { ok: true }
  } catch (e) {
    return { ok: false, reason: String(e.message ?? e).split('\n')[0] }
  } finally {
    await context.close()
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  const changed = execFileSync('git', ['diff', '--name-only', `${args.base}...HEAD`], {
    encoding: 'utf8',
  })
    .split('\n')
    .filter(Boolean)
    .filter((file) => !DEPENDENCY_FILES.includes(file) || bumpsLibrary(args.base, file))
  const selection = args.pages
    ? { visualFiles: changed, pages: args.pages, omitted: [] }
    : selectPages(changed, {
        pagesFor: (file) => {
          if (file !== GUIDES_FILE) return null
          const diff = execFileSync('git', ['diff', '-U0', `${args.base}...HEAD`, '--', file], {
            encoding: 'utf8',
          })
          return guidePages(readFileSync(file, 'utf8'), changedLines(diff))
        },
      })

  rmSync(OUT_DIR, { recursive: true, force: true })
  mkdirSync(OUT_DIR, { recursive: true })
  const manifest = {
    base: args.base,
    head: execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(),
    ...selection,
    shots: [],
    failed: [],
  }

  if (selection.pages.length === 0) {
    writeFileSync(join(OUT_DIR, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)
    console.log('No visual files changed; nothing to capture.')
    return
  }

  console.log('Building the site…')
  execFileSync('pnpm', ['build'], { stdio: 'inherit', env: { ...process.env, SITE_BASE: '' } })
  // A static server of our own on a free port, not `astro preview`: Astro allows
  // one preview server per machine, and one left by another worktree would
  // silently serve that branch's build.
  const server = await serveDir('dist')
  const local = `http://127.0.0.1:${server.address().port}`

  const { chromium } = await import('playwright')
  const browser = await chromium.launch()
  try {
    for (const page of selection.pages) {
      for (const shot of SHOT_MATRIX) {
        const path = localized(page, shot.locale)
        const name = fileName(page, shot)
        const after = join(OUT_DIR, name)
        const a = await shoot(browser, `${local}${path}`, after, shot.mode)
        if (!a.ok) {
          manifest.failed.push({ page: path, mode: shot.mode, reason: a.reason })
          continue
        }
        const entry = { page: path, ...shot, file: after, before: null }
        if (args.before) {
          const before = join(OUT_DIR, `before.${name}`)
          const b = await shoot(browser, `${DEPLOYED}${path}`, before, shot.mode)
          // A page the PR adds has no deployed counterpart (404); that is not a failure.
          if (b.ok) entry.before = before
          else entry.beforeMissing = b.reason
        }
        manifest.shots.push(entry)
      }
    }
  } finally {
    await browser.close()
    server.close()
  }

  writeFileSync(join(OUT_DIR, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)
  console.log(
    `${manifest.shots.length} shots, ${manifest.failed.length} failed → ${OUT_DIR}/manifest.json`,
  )
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((e) => {
    console.error(e)
    process.exit(1)
  })
}
