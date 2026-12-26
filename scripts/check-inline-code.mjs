// Runs at the end of `astro build`: every `<code>` in a sentence has the look of
// `Code`. A `<code>` may stay plain only inside `<pre>`, on the pages with CSS of
// their own (landing and brand), or with `data-plain="<reason>"`.

import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const OWN_CSS_PAGES = /^(?:ja\/)?(?:brand\/)?index\.html$/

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
          for (const [tag] of html.matchAll(/<code(?=[\s>])[^>]*>/g)) {
            const reason = tag.match(/\sdata-plain="([^"]*)"/)?.[1]
            if (/\sclass="[^"]*\bst-code\b/.test(tag)) add('st-code')
            else if (ownCss) add('plain: landing or brand page')
            else if (reason) add(`plain: ${reason}`)
            else missed.push(`${relative('.', join(root, file))}: ${tag}`)
          }
        }
        for (const [key, n] of Object.entries(count).sort()) logger.info(`${key}: ${n}`)
        if (missed.length) {
          throw new Error(
            `${missed.length} <code> without the look of Code. Pass the string through inlineCode() ` +
              `(src/lib/inline-code.mjs), write <Code>, or mark it data-plain="<reason>".\n` +
              missed.slice(0, 20).join('\n'),
          )
        }
      },
    },
  }
}
