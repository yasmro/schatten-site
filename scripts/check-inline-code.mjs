// Runs at the end of `astro build`: every `<code>` in a sentence has the look of
// `Code`, and a label does not. The line between them: a `<code>` with other text
// in the same element is part of a sentence; one that is all its element holds (a
// table cell, a token name, a heading) is a label and stays plain.
// A `<code>` may also stay plain inside `<pre>`, on the pages with CSS of their
// own (landing and brand), or with `data-plain="<reason>"`.

import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const OWN_CSS_PAGES = /^(?:ja\/)?(?:brand\/)?index\.html$/

/** Whether the `<code>` starting at `start` is all its parent element holds. */
function isAlone(html, start) {
  const parent = html.slice(0, start).match(/<([a-z][\w-]*)(?:\s[^<>]*)?>\s*$/i)?.[1]
  const end = html.indexOf('</code>', start) + '</code>'.length
  return !!parent && new RegExp(`^\\s*</${parent}>`, 'i').test(html.slice(end))
}

export default function checkInlineCode() {
  return {
    name: 'check-inline-code',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const root = fileURLToPath(dir)
        const count = {}
        const missed = []
        const add = (key, n = 1) => {
          count[key] = (count[key] ?? 0) + n
        }
        for (const file of readdirSync(root, { recursive: true })) {
          if (!file.endsWith('.html')) continue
          let html = readFileSync(join(root, file), 'utf8').replace(
            /<(script|style)\b[\s\S]*?<\/\1>/g,
            '',
          )
          html = html.replace(/<pre\b[\s\S]*?<\/pre>/g, (pre) => {
            add('plain: code block', pre.match(/<code[\s>]/g)?.length ?? 0)
            return ''
          })
          const ownCss = OWN_CSS_PAGES.test(file.replaceAll('\\', '/'))
          for (const { 0: tag, index } of html.matchAll(/<code(?=[\s>])[^>]*>/g)) {
            const reason = tag.match(/\sdata-plain="([^"]*)"/)?.[1]
            if (/\sclass="[^"]*\bst-code\b/.test(tag)) add('st-code')
            else if (ownCss) add('plain: landing or brand page')
            else if (reason) add(`plain: ${reason}`)
            else if (isAlone(html, index)) add('plain: alone in its element')
            else missed.push(`${relative('.', join(root, file))}: ${tag}`)
          }
        }
        for (const [key, n] of Object.entries(count).sort()) logger.info(`${key}: ${n}`)
        if (missed.length) {
          throw new Error(
            `${missed.length} <code> without the look of Code. Pass the string through inlineCode() ` +
              `(src/lib/inline-code.mjs), write <Code>, or mark a label that shares its element with other text data-plain="<reason>".\n` +
              missed.slice(0, 20).join('\n'),
          )
        }
      },
    },
  }
}
