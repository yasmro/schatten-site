// Props tables for /components/[slug], read at build time from the installed
// package's type declarations (`dist/components/{lv1,lv2}` and `dist/backdrop`). The
// descriptions are the library's own TSDoc, so they are English in both
// locales and change only when the package does.
//
// A component's table covers every exported `<Name>…Props` type — the root and
// its parts (`Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`) — and lists only
// the props the package declares itself. Attributes inherited from the DOM
// element (`ButtonHTMLAttributes` and the like) are summarised in one line.
import ts from 'typescript'
import { distDir } from './library.mjs'

export interface PropRow {
  name: string
  type: string
  required: boolean
  defaultValue?: string
  /** TSDoc as paragraphs and `- ` lists of inline HTML (escaped text and `code` spans). */
  doc: DocBlock[]
}

export type DocBlock = { type: 'p'; html: string } | { type: 'ul'; items: string[] }

export interface PropTable {
  /** Exported type name, e.g. `TabsTriggerProps`. */
  typeName: string
  /** The part it belongs to, e.g. `TabsTrigger`. */
  part: string
  rows: PropRow[]
  /** True when the type also accepts props the package does not declare (DOM attributes). */
  inheritsDom: boolean
}

/** Extra exported types that document a component but are not `<Name>…Props`. */
const extraTypes: Record<string, readonly string[]> = {
  Toast: ['ToastInput'],
}

let cache: { checker: ts.TypeChecker; exports: Map<string, ts.Symbol> } | undefined

function load() {
  if (cache) return cache
  const roots = ['components/lv1', 'components/lv2', 'backdrop'].map(
    (entry) => `${distDir()}/${entry}/index.d.ts`,
  )
  const program = ts.createProgram(roots, {
    noEmit: true,
    skipLibCheck: true,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
    jsx: ts.JsxEmit.ReactJSX,
  })
  const checker = program.getTypeChecker()
  const exports = new Map<string, ts.Symbol>()
  for (const root of roots) {
    const source = program.getSourceFile(root)
    const moduleSymbol = source && checker.getSymbolAtLocation(source)
    if (!moduleSymbol) throw new Error(`cannot read type declarations at ${root}`)
    for (const symbol of checker.getExportsOfModule(moduleSymbol)) {
      exports.set(symbol.getName(), symbol)
    }
  }
  cache = { checker, exports }
  return cache
}

const isOwn = (declaration: ts.Declaration) =>
  declaration.getSourceFile().fileName.includes('@yasmro/schatten')

function escapeHtml(text: string) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

/** Minimal TSDoc → blocks: paragraphs and `- ` bullet lists, with `code` spans. */
function parseDoc(doc: string): DocBlock[] {
  const inline = (line: string) => escapeHtml(line).replace(/`([^`]+)`/g, '<code>$1</code>')
  const out: DocBlock[] = []
  for (const paragraph of doc.split(/\n\s*\n/)) {
    let text: string[] = []
    let list: string[] = []
    const flushText = () => {
      if (text.length) out.push({ type: 'p', html: inline(text.join(' ')) })
      text = []
    }
    for (const line of paragraph
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)) {
      if (line.startsWith('- ')) {
        flushText()
        list.push(inline(line.slice(2)))
      } else if (list.length) {
        // continuation of the previous bullet
        list[list.length - 1] += ` ${inline(line)}`
      } else {
        text.push(line)
      }
    }
    if (list.length) out.push({ type: 'ul', items: list })
    list = []
    flushText()
  }
  return out
}

function typeText(checker: ts.TypeChecker, symbol: ts.Symbol, location: ts.Node) {
  const type = checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(symbol, location))
  return checker
    .typeToString(
      type,
      undefined,
      ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope,
    )
    .replace(/ \| null\b/g, '')
}

function table(typeName: string, part: string): PropTable {
  const { checker, exports } = load()
  const symbol = exports.get(typeName)
  if (!symbol) throw new Error(`@yasmro/schatten exports no type "${typeName}"`)
  const target = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol
  const declaration = target.declarations?.[0]
  if (!declaration) throw new Error(`no declaration for "${typeName}"`)
  const type = checker.getDeclaredTypeOfSymbol(target)

  const rows: PropRow[] = []
  let inheritsDom = false
  for (const prop of checker.getPropertiesOfType(type)) {
    const decls = prop.declarations ?? []
    if (!decls.some(isOwn)) {
      inheritsDom = true
      continue
    }
    const defaultTag = prop.getJsDocTags(checker).find((tag) => tag.name === 'default')
    rows.push({
      name: prop.getName(),
      type: typeText(checker, prop, declaration),
      required: !(prop.flags & ts.SymbolFlags.Optional),
      defaultValue: defaultTag?.text ? ts.displayPartsToString(defaultTag.text).trim() : undefined,
      doc: parseDoc(ts.displayPartsToString(prop.getDocumentationComment(checker))),
    })
  }
  return { typeName, part, rows, inheritsDom }
}

/**
 * Props tables for one component, root first. `others` are the names of the
 * other components, so `Field` does not pick up `FieldSetProps`.
 */
export function propTables(name: string, others: readonly string[]): PropTable[] {
  const { exports } = load()
  const parts = [...exports.keys()]
    .filter((key) => key.endsWith('Props') && key.startsWith(name))
    .map((key) => ({ typeName: key, part: key.slice(0, -'Props'.length) }))
    // Only parts the package exports as a component: `AccordionSingleProps` is
    // one branch of the `AccordionProps` union, not a component of its own.
    .filter(({ part }) => exports.has(part))
    .filter(
      ({ part }) => !others.some((o) => o !== name && o.startsWith(name) && part.startsWith(o)),
    )
    .sort((a, b) => (a.part === name ? -1 : b.part === name ? 1 : 0))
  for (const extra of extraTypes[name] ?? []) parts.push({ typeName: extra, part: extra })
  return parts.map(({ typeName, part }) => table(typeName, part))
}
