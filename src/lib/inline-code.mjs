// Copy carries `code` as HTML strings and is injected with `set:html`, where the
// React `Code` cannot go. Every such string passes through here to get the same
// look. The build fails when one is missed (scripts/check-inline-code.mjs).

const CODE_OR_PRE = /(<pre\b[\s\S]*?<\/pre>)|<code(?=[\s>])([^>]*)>/g

/**
 * Adds `st-code` to every `<code>` outside `<pre>`. One that already has a class,
 * or is marked `data-plain`, is left as written.
 *
 * @param {string} html
 * @returns {string}
 */
export function inlineCode(html) {
  return html.replace(CODE_OR_PRE, (tag, pre, attrs) =>
    pre || /\s(class|data-plain)\b/.test(attrs) ? tag : `<code class="st-code"${attrs}>`,
  )
}
