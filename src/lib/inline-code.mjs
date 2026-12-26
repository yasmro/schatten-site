// Copy carries `code` as HTML strings and is injected with `set:html`, where the
// React `Code` cannot go. Every such string passes through here to get the same
// look. The build fails when one is missed (scripts/check-inline-code.mjs).

const CODE_OR_PRE = /(<pre\b[\s\S]*?<\/pre>)|<code(?=[\s>])([^>]*)>/g

/** Whether anything but punctuation stands outside the `<code>` elements. */
const hasWordsAroundCode = (html) =>
  /[\p{L}\p{N}]/u.test(
    html.replace(/<(pre|code)\b[\s\S]*?<\/\1>/g, '').replace(/<[^>]*>|&[#\w]+;/g, ''),
  )

/**
 * Adds `st-code` to the `<code>` that are part of a sentence. A string that is
 * only code (a table cell naming an attribute, `a / b`) is a label: its `<code>`
 * are marked plain. One inside `<pre>`, with a class or already marked is left
 * as written.
 *
 * @param {string} html
 * @returns {string}
 */
export function inlineCode(html) {
  const mark = hasWordsAroundCode(html) ? 'class="st-code"' : 'data-plain="label"'
  return html.replace(CODE_OR_PRE, (tag, pre, attrs) =>
    pre || /\s(class|data-plain)\b/.test(attrs) ? tag : `<code ${mark}${attrs}>`,
  )
}
