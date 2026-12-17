// Copy of the cross-component guides (/guides/[slug]), en + ja side by side.
// Per-component guides are in ./guides.ts. `lead`, `rules` and table cells may
// carry inline markup and are injected with `set:html` — authored constants,
// never user input.
//
// Scope: what holds across components. What is specific to one stays on that
// component's page, and the guide links there. Every claim rests on the installed
// package; contrast ratios are computed from it (src/lib/contrast.mjs).
import type { Localized } from './guides'

const l = (en: string, ja: string): Localized => ({ en, ja })

export const guidePages = [
  {
    slug: 'accessibility',
    title: l('Accessibility', 'アクセシビリティ'),
    summary: l(
      'The target level, focus, contrast, keyboard and screen readers, and what is left to you.',
      '目標の水準、フォーカス、コントラスト、キーボード、スクリーンリーダーと、使う側で対応すること。',
    ),
    lead: l(
      'What every Schatten component does for accessibility, and what you still have to do. Notes on a single component are in the Accessibility tab of its page.',
      'Schatten のコンポーネントに共通するアクセシビリティの対応と、使う側で対応することをまとめる。コンポーネントごとの説明は、各ページのアクセシビリティのタブにある。',
    ),
  },
] as const

export type GuideSlug = (typeof guidePages)[number]['slug']

export const guidesIndex = {
  metaDescription: l(
    'Schatten guides — how to use the components together.',
    'Schatten のガイド: コンポーネントを組み合わせて使うときの決まり。',
  ),
  title: l('Guides', 'ガイド'),
  lead: l(
    'Rules that span several components. For one component, see its own page.',
    '複数のコンポーネントにまたがる使い方。1つのコンポーネントの使い方は、そのコンポーネントのページにある。',
  ),
  back: l('All guides', 'ガイド一覧'),
}

// ---- Accessibility --------------------------------------------------------

export interface ContrastPair {
  use: Localized
  /** Semantic colors without the `--color-` prefix. */
  foreground: string
  background: string
  /** `ui` pairs are lines and rings, held to 3:1 instead of 4.5:1. */
  kind: 'text' | 'ui'
}

const states = [
  ['error', l('error', 'error')],
  ['success', l('success', 'success')],
  ['warning', l('warning', 'warning')],
  ['info', l('info', 'info')],
] as const

const contrastPairs: readonly ContrastPair[] = [
  {
    use: l('Body text', '本文'),
    foreground: 'foreground',
    background: 'background',
    kind: 'text',
  },
  {
    use: l('Secondary text', '補助の文字'),
    foreground: 'foreground-muted',
    background: 'background',
    kind: 'text',
  },
  {
    use: l('Secondary text on a hovered surface', 'hover 中の面に載る補助の文字'),
    foreground: 'foreground-muted',
    background: 'surface-hover',
    kind: 'text',
  },
  {
    use: l('Least prominent text', 'もっとも控えめな文字'),
    foreground: 'foreground-subtle',
    background: 'background',
    kind: 'text',
  },
  {
    use: l('Text on a neutral solid fill', 'neutral の solid の塗りに載る文字'),
    foreground: 'solid-foreground',
    background: 'solid',
    kind: 'text',
  },
  ...states.map(([name, label]) => ({
    use: l(`Text on a solid ${label.en} fill`, `${label.ja} の solid の塗りに載る文字`),
    foreground: `${name}-foreground`,
    background: name,
    kind: 'text' as const,
  })),
  ...states.map(([name, label]) => ({
    use: l(`Text on a subtle ${label.en} fill`, `${label.ja} の淡い塗りに載る文字`),
    foreground: `${name}-emphasis`,
    background: `${name}-subtle`,
    kind: 'text' as const,
  })),
  {
    use: l('Focus ring', 'フォーカスリング'),
    foreground: 'ring',
    background: 'background',
    kind: 'ui',
  },
  {
    use: l('Edge of a form control', '入力欄の枠線'),
    foreground: 'border-strong',
    background: 'background',
    kind: 'ui',
  },
  {
    use: l('Divider', '区切り線'),
    foreground: 'border',
    background: 'background',
    kind: 'ui',
  },
]

export const accessibilityPage = {
  goal: {
    title: l('Target level', '目標の水準'),
    lead: l(
      'Schatten targets WCAG 2.1 AA. Component pages name the related criteria by their WCAG 2.2 numbers; all of those criteria are in 2.1 as well. Conformance to what 2.2 adds has not been checked.',
      'Schatten は WCAG 2.1 AA を目標にしている。各コンポーネントのページでは、関連する達成基準を WCAG 2.2 の番号で示す。そこに挙げた基準は、すべて 2.1 にもある。2.2 で加わった基準への適合は確かめていない。',
    ),
    rules: [
      l(
        'Level AAA is not a target, and there is no separate high-contrast theme.',
        'AAA は目標にしていない。高コントラスト専用のテーマもない。',
      ),
      l(
        'Using Schatten does not make a page conform. Page structure, wording and the order of controls are yours.',
        'Schatten を使うだけで、ページが WCAG に適合するわけではない。ページの構造・文言・操作の順番は、使う側で決める。',
      ),
    ],
  },
  focus: {
    title: l('Visible focus', 'フォーカスの表示'),
    lead: l(
      'A control that receives keyboard focus shows a 2px ring in <code>--color-ring</code>. It follows <code>:focus-visible</code>, so clicking a button with the mouse does not show it. A text field shows it on click too, because it takes typing.',
      'キーボードでフォーカスした要素は、<code>--color-ring</code> の 2px のリングで囲まれる。<code>:focus-visible</code> に従うので、ボタンをマウスでクリックしてもリングは出ない。文字を入力する欄では、クリックしたときも出る。',
    ),
    demo: l('Press Tab to move through these controls.', 'Tab キーで、次の要素の間を移動できる。'),
    rules: [
      l(
        'Do not remove the ring to fit a layout. If a scrolling or clipping box cuts it off, add padding to that box.',
        'レイアウトの都合でリングを消さない。スクロールする枠や、はみ出しを切る枠でリングが欠けるときは、その枠に余白を足す。',
      ),
      l(
        'On a colored surface where the ring is hard to see, set <code>--color-ring</code> and <code>--color-ring-offset</code> on that surface.',
        '色の付いた面でリングが見えにくいときは、その面で <code>--color-ring</code> と <code>--color-ring-offset</code> を指定し直す。',
      ),
      l(
        'In a form control with an error, the ring takes the error color.',
        'エラーのある入力欄では、リングがエラーの色になる。',
      ),
    ],
    forcedTitle: l('Forced colors', '強制カラーモード'),
    forcedLead: l(
      'In forced-colors mode (Contrast themes in Windows), browsers do not draw <code>box-shadow</code>, and most components draw the ring with it. Breadcrumb, DateCalendar and Sidebar draw an outline that stays visible. For the others, add this rule to your own CSS, outside any <code>@layer</code>.',
      '強制カラーモード（Windows のコントラスト テーマ）では、ブラウザーが <code>box-shadow</code> を描かない。ほとんどのコンポーネントは、リングを <code>box-shadow</code> で描いている。Breadcrumb・DateCalendar・Sidebar は、このモードでも見える outline を描く。ほかのコンポーネントのために、次の指定を自分の CSS に足す。<code>@layer</code> の中には入れない。',
    ),
  },
  contrast: {
    title: l('Color and contrast', '色とコントラスト'),
    lead: l(
      'WCAG AA asks for 4.5:1 for text, 3:1 for large text (24px, or 18.66px bold), and 3:1 for the edges and marks needed to recognize a control. The ratios below are computed from the installed package; where a season theme changes the color, the lowest one is shown.',
      'WCAG の AA では、文字に 4.5:1、大きな文字（24px 以上、太字なら 18.66px 以上）に 3:1 が要る。操作する要素を見分けるための枠線や印にも 3:1 が要る。次の表の値は、インストールしたパッケージの色から計算している。季節テーマで色が変わるものは、もっとも低い値を載せた。',
    ),
    columns: {
      use: l('Use', '用途'),
      colors: l('Colors', '色'),
      light: l('Light', 'ライト'),
      dark: l('Dark', 'ダーク'),
      fit: l('Meets AA for', 'AA を満たす範囲'),
    },
    fit: {
      text: l('All text', 'すべての文字'),
      large: l('Large text only', '大きな文字だけ'),
      ui: l('Edges and marks', '枠線や印'),
      none: l('Decoration only', '飾りだけ'),
    },
    pairs: contrastPairs,
    rulesTitle: l('Below 4.5:1', '4.5:1 に届かない色の扱い'),
    rules: [
      l(
        'Use <code>color="subtle"</code> only for text the reader can do without. Use <code>muted</code> for anything they need.',
        '<code>color="subtle"</code> は、読めなくても困らない文字にだけ使う。読んでほしい文字には <code>muted</code> を使う。',
      ),
      l(
        'On a surface in <code>--color-surface-hover</code>, such as a hovered table row, write what the reader needs in the default color. In dark mode, <code>muted</code> falls below 4.5:1 there.',
        'hover 中の表の行のように <code>--color-surface-hover</code> の面では、読んでほしい文字を既定の色にする。ダークモードでは、この面に載る <code>muted</code> が 4.5:1 に届かない。',
      ),
      l(
        'Where the table says large text only for a solid fill, use <code>appearance="subtle"</code> on Badge, Callout or Toast when the text has to meet AA.',
        '表で solid の塗りが「大きな文字だけ」になっている色では、文字に AA が必要なら、Badge・Callout・Toast を <code>appearance="subtle"</code> にする。',
      ),
      l(
        'The <code>inverted</code> colors of Text and Button are for saturated surfaces, and their ratio depends on the surface. Check it where you use them.',
        'Text と Button の <code>inverted</code> は、彩度の高い面に載せるための色である。コントラスト比は面の色で変わるので、使う場所で確かめる。',
      ),
      l(
        'WCAG sets no contrast requirement for disabled controls, and Schatten draws them faintly. Do not put information there that the user must read.',
        '無効な要素には、WCAG のコントラストの基準がない。Schatten も薄く描くので、読んでほしい情報を無効な要素に入れない。',
      ),
    ],
    colorTitle: l('Not by color alone', '色だけで伝えない'),
    colorRules: [
      l(
        'Callout and Toast add an icon for each <code>variant</code>, but it is hidden from assistive technology. Say what happened in the title.',
        'Callout と Toast には <code>variant</code> ごとのアイコンが付くが、支援技術からは隠れる。何が起きたかはタイトルに書く。',
      ),
      l(
        'A Badge has no icon unless you pass one. Write the status in its text, such as “Failed”.',
        'Badge は、渡さなければアイコンが付かない。「失敗」のように、状態を文字で書く。',
      ),
      l(
        'For a field with an error, pass the message to Field as <code>error</code>. The red border alone does not say what to fix.',
        '入力欄のエラーは、Field の <code>error</code> に文を渡して示す。赤い枠線だけでは、何を直せばよいかが伝わらない。',
      ),
    ],
  },
  keyboard: {
    title: l('Keyboard', 'キーボード操作'),
    lead: l(
      'Every control can be reached and operated from the keyboard. Component names link to what each key does.',
      'すべての操作は、キーボードでもできる。コンポーネント名から、それぞれのキーの動きの説明へ移動できる。',
    ),
    columns: { component: l('Component', 'コンポーネント'), keys: l('Keys', 'キー') },
    rules: [
      l(
        'When you add your own <code>onKeyDown</code>, do not call <code>preventDefault()</code> for the keys above. The component stops responding to them.',
        '<code>onKeyDown</code> を自分で足すときは、上のキーで <code>preventDefault()</code> を呼ばない。コンポーネントがそのキーに反応しなくなる。',
      ),
      l(
        'Focus follows the order of the HTML. Do not change the visual order with CSS <code>order</code>, or the two stop matching.',
        'フォーカスは HTML の順に移る。CSS の <code>order</code> で見た目の順番だけを変えると、フォーカスの順番と合わなくなる。',
      ),
    ],
  },
  aria: {
    title: l('Screen readers and ARIA', 'スクリーンリーダーと ARIA'),
    lead: l(
      'State is set through standard attributes, and props set most of them.',
      '状態は標準の属性で伝える。ほとんどの属性は、props を渡すと付く。',
    ),
    columns: {
      attribute: l('Attribute', '属性'),
      when: l('Set when', '付くとき'),
      meaning: l('Effect', '伝わること'),
    },
    rows: [
      {
        attribute: 'aria-invalid',
        when: l(
          '<code>error</code> on Field, or <code>isError</code> on the control',
          'Field の <code>error</code>、または入力欄の <code>isError</code> を渡したとき',
        ),
        meaning: l('The value has an error.', '値に誤りがある。'),
      },
      {
        attribute: 'aria-describedby',
        when: l(
          '<code>description</code> or <code>error</code> on Field',
          'Field の <code>description</code> か <code>error</code> を渡したとき',
        ),
        meaning: l(
          'The text is read with the control.',
          '説明やエラーの文が、入力欄と一緒に読み上げられる。',
        ),
      },
      {
        attribute: 'aria-required',
        when: l('<code>required</code> on Field', 'Field の <code>required</code> を渡したとき'),
        meaning: l(
          'The field is required. It does not stop the form from being submitted.',
          '入力が必須である。空のままの送信は止めない。',
        ),
      },
      {
        attribute: 'aria-busy',
        when: l(
          '<code>isLoading</code> on Button',
          'Button の <code>isLoading</code> を渡したとき',
        ),
        meaning: l(
          'Work is in progress. The spinner is read as “Loading”.',
          '処理中である。スピナーは「Loading」と読み上げられる。',
        ),
      },
      {
        attribute: 'aria-current="page"',
        when: l(
          'BreadcrumbPage sets it. On a SidebarLink, you set it.',
          'BreadcrumbPage には付いている。SidebarLink には自分で付ける。',
        ),
        meaning: l('This is the current page.', '現在のページである。'),
      },
    ],
  },
  yours: {
    title: l('What you do', '使う側で対応すること'),
    rules: [
      l(
        'Name every control. Put form controls in a Field with a <code>label</code>, and give an icon-only Button an <code>aria-label</code>.',
        'すべての操作に名前を付ける。入力欄は <code>label</code> のある Field に入れ、アイコンだけの Button には <code>aria-label</code> を渡す。',
      ),
      l(
        'Some built-in names are in English: “Close” on Toast, “Breadcrumb” on Breadcrumb. On a page in another language, pass <code>closeLabel</code> and <code>aria-label</code>.',
        'はじめから付いている名前には、英語のものがある（Toast の「Close」、Breadcrumb の「Breadcrumb」）。日本語のページでは、<code>closeLabel</code> と <code>aria-label</code> を渡す。',
      ),
      l(
        'Build the heading outline yourself. Text takes the element from <code>as</code>, and AccordionTrigger the level from <code>headingLevel</code>.',
        '見出しの構造は自分で組む。Text の要素は <code>as</code> で、AccordionTrigger の見出しレベルは <code>headingLevel</code> で決める。',
      ),
      l(
        'Set <code>lang</code> on <code>&lt;html&gt;</code>, so a screen reader reads the page in the right language.',
        '<code>&lt;html&gt;</code> に <code>lang</code> を付ける。スクリーンリーダーが、正しい言語で読み上げるようになる。',
      ),
      l(
        'Before release, go through each page with the keyboard only, and once with a screen reader.',
        '公開の前に、各ページをキーボードだけで操作し、スクリーンリーダーでも一度確かめる。',
      ),
    ],
  },
}
