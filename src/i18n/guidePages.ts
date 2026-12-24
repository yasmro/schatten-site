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
    slug: 'layout',
    title: l('Layout', 'レイアウト'),
    summary: l(
      'Rows, columns, grids and page width, with Box, Flex and Grid and with plain CSS on the spacing tokens.',
      '横並び、縦並び、グリッド、ページの幅。Box・Flex・Grid と、余白のトークンを使った素の CSS で組む。',
    ),
    lead: l(
      'Box, Flex and Grid set padding, gaps and columns from the <code>--spacing-*</code> steps. For page width, breakpoints and anything they have no prop for, write your own CSS on the same tokens.',
      'Box・Flex・Grid は、<code>--spacing-*</code> の段階で余白・間隔・列を決める。ページの幅、ブレークポイント、props にないものは、同じトークンを使って自分の CSS で書く。',
    ),
  },
  {
    slug: 'form-composition',
    title: l('Form composition', 'フォームの組み立て'),
    summary: l(
      'Which wrapper each control needs, errors and submitting, and React Hook Form.',
      '入力欄ごとの囲み方、エラーと送信中の扱い、React Hook Form との組み合わせ。',
    ),
    lead: l(
      'How Field, FieldSet and the form controls fit together in one form. The state of the form and its validation are yours.',
      'Field・FieldSet と入力のコンポーネントを、1つのフォームにまとめる方法を示す。フォームの状態と検証は使う側で持つ。',
    ),
  },
  {
    slug: 'data-table',
    title: l('Data table', 'データテーブル'),
    summary: l(
      'Sorting, filtering and pagination on top of Table, by hand or with TanStack Table.',
      'Table に並べ替え・絞り込み・ページ送りを足す方法。自分で書く例と TanStack Table の例。',
    ),
    lead: l(
      'Table draws the rows you give it. To let the user sort, filter or page through them, hold that state yourself or in a table library, and pass the resulting rows to Table.',
      'Table は渡された行を描くだけである。並べ替え・絞り込み・ページ送りの状態は、自分のコードか表のライブラリで持ち、その結果の行を Table に渡す。',
    ),
  },
  {
    slug: 'composition',
    title: l('Rendering as another element', '別の要素で描く'),
    summary: l(
      'asChild, the class functions and as: which one to use for links and headings.',
      'asChild、クラス名を返す関数、as の使い分け。リンクや見出しに見た目を付けるとき。',
    ),
    lead: l(
      'Three ways to put the look of a component on another element, such as a link that looks like a Button.',
      'Button の見た目をしたリンクのように、コンポーネントの見た目を別の要素に付ける方法が3つある。',
    ),
  },
  {
    slug: 'accessibility',
    title: l('Accessibility', 'アクセシビリティ'),
    summary: l(
      'The target level, focus, contrast, keyboard and screen readers, and what is left to you.',
      '目標の水準、フォーカス、コントラスト、キーボード、スクリーンリーダーと、使う側で対応すること。',
    ),
    lead: l(
      'What every Schatten component does for accessibility, and what you still have to do. Notes on a single component are in the Accessibility tab of its page.',
      'Schatten のコンポーネントに共通するアクセシビリティの対応と、使う側で対応することをまとめる。コンポーネントごとの説明は各ページのアクセシビリティのタブにある。',
    ),
  },
  {
    slug: 'testing',
    title: l('Testing', 'テスト'),
    summary: l(
      'How to find Schatten components in Playwright, Cypress and React Testing Library.',
      'Playwright・Cypress・React Testing Library で、Schatten のコンポーネントを探す方法。',
    ),
    lead: l(
      'How to find and operate Schatten components from the tests of your app.',
      'アプリケーションのテストから、Schatten のコンポーネントを探して操作する方法をまとめる。',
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
    '複数のコンポーネントにまたがる使い方。1つのコンポーネントの使い方はそのコンポーネントのページにある。',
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
      'Schatten は WCAG 2.1 AA を目標にしている。各コンポーネントのページでは、関連する達成基準を WCAG 2.2 の番号で示す。そこに挙げた基準はすべて 2.1 にもある。2.2 で加わった基準への適合は確かめていない。',
    ),
    rules: [
      l(
        'Level AAA is not a target, and there is no separate high-contrast theme.',
        'AAA は目標にしていない。高コントラスト専用のテーマもない。',
      ),
      l(
        'Using Schatten does not make a page conform. Page structure, wording and the order of controls are yours.',
        'Schatten を使うだけで、ページが WCAG に適合するわけではない。ページの構造・文言・操作の順番は使う側で決める。',
      ),
    ],
  },
  focus: {
    title: l('Visible focus', 'フォーカスの表示'),
    lead: l(
      'A control that receives keyboard focus shows a 2px ring in <code>--color-ring</code>. It follows <code>:focus-visible</code>, so clicking a button with the mouse does not show it. A text field shows it on click too, because it takes typing.',
      'キーボードでフォーカスした要素は、<code>--color-ring</code> の 2px のリングで囲まれる。<code>:focus-visible</code> に従うので、ボタンをマウスでクリックしてもリングは出ない。文字を入力する欄ではクリックしたときも出る。',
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
      '強制カラーモード（Windows のコントラスト テーマ）では、ブラウザーが <code>box-shadow</code> を描かない。ほとんどのコンポーネントはリングを <code>box-shadow</code> で描いている。Breadcrumb・DateCalendar・Sidebar は、このモードでも見える outline を描く。ほかのコンポーネントのために、次の指定を自分の CSS に足す。<code>@layer</code> の中には入れない。',
    ),
  },
  contrast: {
    title: l('Color and contrast', '色とコントラスト'),
    lead: l(
      'WCAG AA asks for 4.5:1 for text, 3:1 for large text (24px, or 18.66px bold), and 3:1 for the edges and marks needed to recognize a control. The ratios below are computed from the installed package; where a season theme changes the color, the lowest one is shown.',
      'WCAG の AA では、文字に 4.5:1、大きな文字（24px 以上、太字なら 18.66px 以上）に 3:1 が要る。操作する要素を見分けるための枠線や印にも 3:1 が要る。次の表の値はインストールしたパッケージの色から計算している。季節テーマで色が変わるものは、もっとも低い値を載せた。',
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
        'hover 中の表の行など、<code>--color-surface-hover</code> の面では、読んでほしい文字を既定の色にする。ダークモードでは、この面に載る <code>muted</code> が 4.5:1 に届かない。',
      ),
      l(
        'Where the table says large text only for a solid fill, use <code>appearance="subtle"</code> on Badge, Callout or Toast when the text has to meet AA.',
        '表で solid の塗りが「大きな文字だけ」になっている色では、文字に AA が必要なら、Badge・Callout・Toast を <code>appearance="subtle"</code> にする。',
      ),
      l(
        'The <code>inverted</code> colors of Text and Button are for saturated surfaces, and their ratio depends on the surface. Check it where you use them.',
        'Text と Button の <code>inverted</code> は彩度の高い面に載せるための色である。コントラスト比は面の色で変わるので、使う場所で確かめる。',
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
        'Badge のアイコンは渡さなければ付かない。「失敗」のように、状態を文字で書く。',
      ),
      l(
        'For a field with an error, pass the message to Field as <code>error</code>. The red border alone does not say what to fix.',
        '入力欄のエラーは Field の <code>error</code> に文を渡して示す。赤い枠線だけでは、何を直せばよいかが伝わらない。',
      ),
    ],
  },
  keyboard: {
    title: l('Keyboard', 'キーボード操作'),
    lead: l(
      'Every control can be reached and operated from the keyboard. Component names link to what each key does.',
      'すべての操作はキーボードでもできる。コンポーネント名から、それぞれのキーの動きの説明へ移動できる。',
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
      '状態は標準の属性で伝える。ほとんどの属性は props を渡すと付く。',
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
        'Some built-in names are in English: “Close” on Toast, “Breadcrumb” on Breadcrumb, “Remove” on Tag, and the announcements of TagsInput and MultiSelect. On a page in another language, pass <code>closeLabel</code>, <code>aria-label</code>, <code>removeLabel</code> and <code>labels</code>.',
        'はじめから付いている名前や読み上げには、英語のものがある（Toast の「Close」、Breadcrumb の「Breadcrumb」、Tag の「Remove」、TagsInput と MultiSelect の読み上げ）。日本語のページでは、<code>closeLabel</code>・<code>aria-label</code>・<code>removeLabel</code>・<code>labels</code> を渡す。',
      ),
      l(
        'Build the heading outline yourself. Text takes the element from <code>as</code>, and AccordionTrigger the level from <code>headingLevel</code>.',
        '見出しの構造は自分で組む。Text の要素は <code>as</code> で、AccordionTrigger の見出しレベルは <code>headingLevel</code> で決める。',
      ),
      l(
        'Set <code>lang</code> on <code>&lt;html&gt;</code>, so a screen reader reads the page in the right language.',
        '<code>&lt;html&gt;</code> に <code>lang</code> を付ける。スクリーンリーダーが正しい言語で読み上げるようになる。',
      ),
      l(
        'Before release, go through each page with the keyboard only, and once with a screen reader.',
        '公開の前に、各ページをキーボードだけで操作し、スクリーンリーダーでも一度確かめる。',
      ),
    ],
  },
}

// ---- Layout ---------------------------------------------------------------

export const layoutPage = {
  components: {
    title: l('Box, Flex and Grid', 'Box・Flex・Grid'),
    lead: l(
      'Pass a spacing step to <code>padding</code> and <code>gap</code>: 0, 1, 2, 3, 4, 6, 8, 12 or 16. They stand for <code>--spacing-*</code>, so no margin or literal value is needed.',
      '<code>padding</code> と <code>gap</code> には、0・1・2・3・4・6・8・12・16 の段階を渡す。<code>--spacing-*</code> のトークンに対応するので、margin や数値の直書きは要らない。',
    ),
    rules: [
      l(
        'Use <code>Flex</code> for a row or a column, and <code>Grid</code> for columns. <code>Grid</code> with <code>autoFit</code> changes the number of columns with the width, and needs no media query.',
        '横並びと縦並びには <code>Flex</code>、列には <code>Grid</code> を使う。<code>Grid</code> の <code>autoFit</code> は幅に合わせて列の数を変えるので、メディアクエリーは要らない。',
      ),
      l(
        'They have no reverse direction, no <code>order</code>, no <code>asChild</code> and no breakpoint props. For those, use the CSS below.',
        '逆向きの方向、<code>order</code>、<code>asChild</code>、ブレークポイントの props はない。必要なときは、以下の CSS を使う。',
      ),
      l(
        'With <code>as="ul"</code> or <code>as="ol"</code>, pass <code>role="list"</code> yourself and make every child an <code>&lt;li&gt;</code>.',
        '<code>as="ul"</code> や <code>as="ol"</code> にするときは、<code>role="list"</code> を自分で渡し、子はすべて <code>&lt;li&gt;</code> にする。',
      ),
    ],
  },
  rows: {
    title: l('Rows', '横並び'),
    lead: l(
      'Use <code>flex</code> with <code>gap</code>. Do not put margins on the components: the last one would need an exception.',
      '<code>flex</code> と <code>gap</code> を使う。コンポーネントに margin を付けると、最後の1つだけ外す指定が要る。',
    ),
    actions: l('Buttons side by side', 'ボタンを並べる'),
    header: l('A title and its action at both ends', '見出しと操作を両端に置く'),
    headerRule: l(
      '<code>flex-wrap</code> moves the action to the next line when the width runs out.',
      '<code>flex-wrap</code> を付けると、幅が足りないときに操作ボタンが次の行に移る。',
    ),
  },
  columns: {
    title: l('Columns', '縦並び'),
    lead: l(
      'Use a larger gap between groups than inside a group, so the reader sees what belongs together.',
      'まとまりどうしの間隔は、まとまりの中の間隔より広くする。どれが同じまとまりかが見て分かる。',
    ),
    stack: l('Fields and the button that submits them', '入力欄と送信ボタン'),
  },
  grid: {
    title: l('Grid', 'グリッド'),
    lead: l(
      'With <code>auto-fill</code> and <code>minmax()</code>, the number of columns follows the width, with no media query. <code>min(100%, …)</code> keeps a card from overflowing on a screen narrower than the minimum.',
      '<code>auto-fill</code> と <code>minmax()</code> を使うと、列の数が幅に合わせて変わり、メディアクエリーは要らない。<code>min(100%, …)</code> は、最小の幅より狭い画面でカードがはみ出すのを防ぐ。',
    ),
  },
  width: {
    title: l('Page width', 'ページの幅'),
    lead: l(
      'Schatten has no token for page width. Set one <code>max-width</code> for the page, and keep padding at the sides for narrow screens.',
      'Schatten にページの幅のトークンはない。ページに <code>max-width</code> を1つ決め、狭い画面のために左右の余白も付ける。',
    ),
    rule: l(
      'Limit long text to a narrower measure than the page. This site uses 44rem for text.',
      '長い文章はページより狭い幅に収める。このサイトでは文章の幅を 44rem までにしている。',
    ),
  },
  responsive: {
    title: l('Side by side on wide screens', '広い画面だけ横に並べる'),
    lead: l(
      'Start with one column, and add the second in a media query. Schatten has no breakpoint tokens, and a media query cannot read a CSS variable, so write the width as a number.',
      '1列で書き始め、メディアクエリーで2列目を足す。Schatten にブレークポイントのトークンはない。メディアクエリーは CSS 変数を読めないので、幅は数値で書く。',
    ),
  },
  labels: {
    save: l('Save', '保存'),
    cancel: l('Cancel', 'キャンセル'),
    title: l('Projects', 'プロジェクト'),
    create: l('New project', '新しいプロジェクト'),
    name: l('Name', '名前'),
    email: l('Email address', 'メールアドレス'),
    main: l('Main', '本文'),
    aside: l('Related', '関連情報'),
  },
  moreTitle: l('Related pages', '関連するページ'),
  more: [
    {
      href: 'components/flex/',
      text: l('Flex, Grid and Box: props and parts', 'Flex・Grid・Box: props と構成'),
    },
    {
      href: 'foundations/spacing/',
      text: l('Spacing: the scale and the recommended steps', '余白: 尺度と推奨する段階'),
    },
    {
      href: 'components/fieldset/',
      text: l(
        'FieldSet: fields side by side in a form',
        'FieldSet: フォームの中で入力欄を横に並べる',
      ),
    },
    {
      href: 'components/sidebar/',
      text: l(
        'Sidebar: navigation at the side of a page',
        'Sidebar: ページの横に置くナビゲーション',
      ),
    },
  ],
}

// ---- Form composition -----------------------------------------------------

export const formPage = {
  wrap: {
    title: l('Wrapping each control', '入力欄の囲み方'),
    lead: l(
      'Every control needs a label. Whether it comes from the control itself or from a Field depends on the control.',
      'どの入力欄にもラベルが要る。ラベルを自分で持つか、Field から受け取るかは、コンポーネントによって違う。',
    ),
    columns: [l('Control', '入力欄'), l('Wrap it in', '囲むもの'), l('Label', 'ラベル')],
    rows: [
      [
        l(
          'Input, Textarea, Select, Combobox, MultiSelect, TagsInput, DatePicker',
          'Input・Textarea・Select・Combobox・MultiSelect・TagsInput・DatePicker',
        ),
        l('One Field each', '1つずつ Field で囲む'),
        l('<code>label</code> on Field', 'Field の <code>label</code>'),
      ],
      [
        l('RadioGroup', 'RadioGroup'),
        l('One Field around the group', 'グループ全体を1つの Field で囲む'),
        l(
          'Field names the group, and each Radio has its own <code>label</code>',
          'グループの名前は Field、選択肢の名前は各 Radio の <code>label</code>',
        ),
      ],
      [
        l('One Checkbox or Switch', '1つの Checkbox・Switch'),
        l(
          'Nothing, or a Field without <code>label</code> to show an error',
          '囲まない。エラーを出すなら <code>label</code> のない Field で囲む',
        ),
        l('<code>label</code> on the control', 'コントロールの <code>label</code>'),
      ],
      [
        l('Several Checkboxes for one question', '1つの設問に答える複数の Checkbox'),
        l('One FieldSet', '1つの FieldSet で囲む'),
        l(
          '<code>legend</code> names the question, and each Checkbox has its own <code>label</code>',
          '設問は <code>legend</code>、選択肢は各 Checkbox の <code>label</code>',
        ),
      ],
      [
        l(
          'Several fields for one item, such as an address',
          '住所のように、1つの項目を分けて入力する欄',
        ),
        l('One FieldSet around the Fields', 'Field をまとめて FieldSet で囲む'),
        l(
          '<code>legend</code> on FieldSet, <code>label</code> on each Field',
          'FieldSet の <code>legend</code> と、各 Field の <code>label</code>',
        ),
      ],
    ],
    rules: [
      l(
        'Put one control in a Field. The label is tied to one element, so a second control in the same Field is left without a name.',
        '1つの Field には入力欄を1つだけ入れる。ラベルが結び付く要素は1つなので、2つ目の入力欄には名前が付かない。',
      ),
    ],
  },
  complete: {
    title: l('A complete form', 'フォームの例'),
    lead: l(
      'Submit it empty to see the errors. Nothing is sent.',
      '空のまま送信すると、エラーの表示を確かめられる。入力した内容はどこにも送信されない。',
    ),
    codeLead: l(
      'The same form with plain React state:',
      '同じフォームを React の状態だけで書くと、次のようになる。',
    ),
    rules: [
      l(
        'Keep the messages in one object and pass each one to its Field as <code>error</code>. Field then marks the control as invalid and links the message to it.',
        'エラーの文は1つのオブジェクトで持ち、それぞれの Field の <code>error</code> に渡す。Field は入力欄をエラーの状態にし、文を入力欄と関連付ける。',
      ),
      l(
        'After a failed submit, move focus to the first field with an error. A keyboard or screen-reader user then lands on what needs fixing.',
        '送信に失敗したら、エラーのある最初の入力欄にフォーカスを移す。キーボードやスクリーンリーダーを使う人が、直す場所から操作を続けられる。',
      ),
      l(
        'Pass <code>isLoading</code> to the submit Button while the request runs. It disables the Button, so the form is not sent twice.',
        '送信中は送信ボタンに <code>isLoading</code> を渡す。Button が無効になり、二重送信を防げる。',
      ),
      l(
        '<code>required</code> on Field adds the mark and <code>aria-required</code>, and does not stop an empty submit. Check the value yourself, as here, or also put <code>required</code> on the control to use the browser’s check.',
        'Field の <code>required</code> は印と <code>aria-required</code> を付けるだけで、空のままの送信は止めない。この例のように自分で検証するか、入力欄にも <code>required</code> を付けてブラウザーに検証させる。',
      ),
    ],
  },
  demo: {
    email: l('Email address', 'メールアドレス'),
    emailError: l('Enter your email address.', 'メールアドレスを入力してください。'),
    plan: l('Plan', 'プラン'),
    planError: l('Choose a plan.', 'プランを選んでください。'),
    free: l('Free', '無料'),
    pro: l('Pro', '有料'),
    terms: l('Accept the terms', '利用規約に同意する'),
    termsError: l('Accept the terms to continue.', '続けるには、利用規約に同意してください。'),
    submit: l('Sign up', '登録する'),
    done: l('The form passed its checks.', '入力内容に問題はありませんでした。'),
  },
  states: {
    title: l('When states overlap', '状態が重なったとき'),
    lead: l(
      'Disabled looks win over read-only, and read-only over error. <code>aria-invalid</code> stays on the control, so assistive technology can still read the error.',
      '見た目は、無効・読み取り専用・エラーの順に優先する。<code>aria-invalid</code> は残るので、支援技術にはエラーも伝わる。',
    ),
    error: l('Error', 'エラー'),
    readOnly: l('Read-only and error', '読み取り専用とエラー'),
    disabled: l('Disabled and error', '無効とエラー'),
    message: l('This name is taken.', 'この名前は使われています。'),
    value: l('my-project', 'my-project'),
    rules: [
      l(
        'The states of a Field and its control add up. <code>isError={false}</code> on an Input does not clear the error of the Field around it.',
        'Field の状態と入力欄の状態は足し合わされる。Input に <code>isError={false}</code> を渡しても、外側の Field のエラーは消えない。',
      ),
      l(
        'The browser does not submit a disabled control. For a value that cannot be edited but has to be sent, use <code>readOnly</code> on Input or Textarea.',
        '無効な入力欄の値を、ブラウザーは送信しない。編集はさせずに値を送るときは、Input か Textarea に <code>readOnly</code> を渡す。',
      ),
    ],
  },
  library: {
    title: l('React Hook Form', 'React Hook Form'),
    lead: l(
      'Spread <code>register()</code> on Input and Textarea. The other controls report a value instead of a DOM event, so connect them through <code>Controller</code>.',
      'Input と Textarea には <code>register()</code> の戻り値を渡す。そのほかのコンポーネントは DOM のイベントではなく値を渡してくるので、<code>Controller</code> でつなぐ。',
    ),
    columns: [l('Component', 'コンポーネント'), l('Value', '値'), l('Change', '変更の通知')],
    rows: [
      [
        l('Input, Textarea', 'Input・Textarea'),
        l('<code>register()</code>', '<code>register()</code>'),
        l('<code>register()</code>', '<code>register()</code>'),
      ],
      [
        l(
          'Select, Combobox, MultiSelect, TagsInput, RadioGroup, DatePicker',
          'Select・Combobox・MultiSelect・TagsInput・RadioGroup・DatePicker',
        ),
        l('<code>value</code>', '<code>value</code>'),
        l('<code>onValueChange</code>', '<code>onValueChange</code>'),
      ],
      [
        l('Checkbox, Switch', 'Checkbox・Switch'),
        l('<code>checked</code>', '<code>checked</code>'),
        l('<code>onCheckedChange</code>', '<code>onCheckedChange</code>'),
      ],
    ],
    rules: [
      l(
        'Give <code>ref</code> and <code>onBlur</code> to SelectTrigger, not Select. React Hook Form uses the <code>ref</code> to focus the field after a failed submit.',
        '<code>ref</code> と <code>onBlur</code> は Select ではなく SelectTrigger に渡す。React Hook Form は、送信に失敗したとき、この <code>ref</code> を使ってフォーカスを移す。',
      ),
    ],
  },
}

// ---- Data table -----------------------------------------------------------

export const dataTablePage = {
  roles: {
    title: l('Who does what', '役割の分担'),
    columns: [l('Task', 'すること'), l('Done by', '担当')],
    rows: [
      [
        l('Density, stripes, borders and hover', '行の高さ・縞模様・枠線・hover の見た目'),
        l('Table', 'Table'),
      ],
      [
        l(
          'Sorting, filtering and choosing the rows of a page',
          '並べ替え・絞り込み・ページごとの行の選択',
        ),
        l('Your code or a table library', '自分のコードか、表のライブラリ'),
      ],
      [
        l(
          '<code>aria-sort</code> and the buttons that sort',
          '<code>aria-sort</code> と、並べ替えのボタン',
        ),
        l('You. Table passes the attributes through', '自分で付ける。Table は属性をそのまま渡す'),
      ],
    ],
  },
  sorting: {
    title: l('Sorting', '並べ替え'),
    lead: l(
      'Press a column header to sort by it, and again to reverse the order.',
      '列の見出しを押すと、その列で並べ替わる。もう一度押すと逆の順になる。',
    ),
    codeLead: l('A small table needs no library:', '件数の少ない表なら、ライブラリなしで書ける。'),
    rules: [
      l(
        'Put a Button in the TableHead. An <code>onClick</code> on the header cell itself cannot be reached from the keyboard.',
        'TableHead の中に Button を置く。見出しのセルに <code>onClick</code> を付けただけでは、キーボードで操作できない。',
      ),
      l(
        'Set <code>aria-sort</code> on the TableHead, not on the Button, and only on the column that is sorted.',
        '<code>aria-sort</code> は Button ではなく TableHead に付ける。付けるのは並べ替えに使っている列だけにする。',
      ),
      l(
        'Show the direction with an icon as well. <code>aria-sort</code> does not change the look.',
        '向きはアイコンでも示す。<code>aria-sort</code> を付けても見た目は変わらない。',
      ),
    ],
  },
  demo: {
    caption: l('Invoices', '請求書'),
    customer: l('Customer', '請求先'),
    amount: l('Amount', '金額'),
    customers: [
      l('Maple Books', 'かえで書店'),
      l('Cedar Dental', 'すぎ歯科'),
      l('Birch Cafe', 'しらかば珈琲'),
      l('Willow Design', 'やなぎデザイン'),
    ],
  },
  library: {
    title: l('With TanStack Table', 'TanStack Table と組み合わせる'),
    lead: l(
      'A library pays off once sorting, filtering and pagination have to work together. This example uses TanStack Table 9, which has no look of its own. Schatten does not include it, so install <code>@tanstack/react-table</code> yourself.',
      '並べ替え・絞り込み・ページ送りをまとめて扱うなら、ライブラリを使うほうが短く書ける。次の例では見た目を持たない TanStack Table 9 を使う。Schatten には入っていないので、<code>@tanstack/react-table</code> を自分でインストールする。',
    ),
    rules: [
      l(
        'Other libraries work the same way, as long as they give you the rows and leave the markup to you.',
        'ほかのライブラリでも、行のデータを受け取って自分でマークアップを書けるものなら、同じように組み合わせられる。',
      ),
      l(
        'For thousands of rows, send one page at a time from the server, or draw only the visible rows with a virtualization library such as TanStack Virtual.',
        '数千行あるなら、サーバーから1ページずつ受け取るか、TanStack Virtual のような仮想化のライブラリで、見えている行だけを描く。',
      ),
      l(
        'When no row matches the filter, say so with an EmptyState instead of an empty table.',
        '絞り込みに合う行がないときは、空の表ではなく EmptyState で伝える。',
      ),
    ],
  },
}

// ---- Composition ----------------------------------------------------------

export const compositionPage = {
  choose: {
    title: l('Which one to use', '使い分け'),
    columns: [
      l('You want to', 'したいこと'),
      l('Use', '使うもの'),
      l('Where it works', '使える場所'),
    ],
    rows: [
      [
        l('Make a link look like a Button', 'リンクを Button の見た目にする'),
        l('<code>asChild</code> on Button', 'Button の <code>asChild</code>'),
        l('React', 'React'),
      ],
      [
        l(
          'Put the look of a component on your own element, such as a router’s link',
          'ルーターのリンクなど、自分の要素にコンポーネントの見た目を付ける',
        ),
        l(
          'The class functions, such as <code>buttonVariants()</code>',
          '<code>buttonVariants()</code> などのクラス名を返す関数',
        ),
        l('Anywhere that takes a class name', 'クラス名を指定できる場所すべて'),
      ],
      [
        l(
          'Change the tag of a Text, such as to <code>h2</code>',
          'Text のタグを <code>h2</code> などに変える',
        ),
        l('<code>as</code> on Text', 'Text の <code>as</code>'),
        l('React', 'React'),
      ],
    ],
  },
  asChild: {
    title: l('asChild', 'asChild'),
    lead: l(
      'Button renders no <code>&lt;button&gt;</code> and puts its class, attributes and <code>ref</code> on the child you pass. Only Button has this prop.',
      'Button は <code>&lt;button&gt;</code> を描かず、クラス・属性・<code>ref</code> を、渡された子要素に付ける。この prop があるのは Button だけである。',
    ),
    sample: l('See pricing', '料金を見る'),
    rules: [
      l('Pass exactly one element.', '子要素は必ず1つだけ渡す。'),
      l(
        '<code>icon</code>, <code>isLoading</code> and <code>disabled</code> have no effect. Write the icon inside the child. To turn a link off, leave the link out.',
        '<code>icon</code>・<code>isLoading</code>・<code>disabled</code> は反映されない。アイコンは子要素の中に書く。リンクを無効にしたいときは、リンク自体を出さない。',
      ),
      l(
        'Use a link to go to a page, and a plain Button to do something. The look does not change what the element does.',
        'ページを移動するならリンク、操作をするなら通常の Button を使う。見た目を変えても、要素の働きは変わらない。',
      ),
      l(
        'In an Astro template the child reaches Button as finished HTML, and the class is lost. Write the Button and its child together in a <code>.tsx</code> file.',
        'Astro のテンプレートでは、子要素が HTML に変換されてから Button に渡るので、クラスが付かない。Button と子要素を、1つの <code>.tsx</code> ファイルにまとめて書く。',
      ),
    ],
  },
  classes: {
    title: l('Class functions', 'クラス名を返す関数'),
    lead: l(
      'The functions in <code>@yasmro/schatten/variants</code> take the same options as the component and return its class names. They add no behavior, so the element keeps its own.',
      '<code>@yasmro/schatten/variants</code> の関数は、コンポーネントと同じ選択肢を受け取り、クラス名の文字列を返す。付くのは見た目だけで、要素の動きは変わらない。',
    ),
    link: l('Settings', '設定'),
    rules: [
      l(
        'Load the CSS as well, from <code>schatten.css</code> or the component’s own file. The functions return names only.',
        'CSS も読み込む。<code>schatten.css</code> か、コンポーネント別のファイルを使う。関数が返すのはクラス名だけである。',
      ),
      l(
        'For a router’s link in a Sidebar or a Breadcrumb, use <code>sidebarLinkVariants()</code> or <code>breadcrumbLinkVariants()</code>, and set <code>aria-current</code> yourself.',
        'Sidebar や Breadcrumb の中でルーターのリンクを使うときは、<code>sidebarLinkVariants()</code> か <code>breadcrumbLinkVariants()</code> を使う。<code>aria-current</code> は自分で付ける。',
      ),
    ],
    listTitle: l('Available functions', '使える関数'),
    listLead: l(
      'Read from the installed package.',
      'この一覧はインストールしたパッケージから作っている。',
    ),
  },
  as: {
    title: l('as on Text', 'Text の as'),
    lead: l(
      'Choose the look with <code>variant</code> and <code>size</code>, and the meaning with <code>as</code>. It takes <code>p</code>, <code>span</code> and <code>h1</code> to <code>h6</code>.',
      '見た目は <code>variant</code> と <code>size</code> で、要素の意味は <code>as</code> で決める。指定できるのは <code>p</code>・<code>span</code>・<code>h1</code>〜<code>h6</code> である。',
    ),
    sample: l('Invoices', '請求書'),
    rules: [
      l(
        'For any other element, such as a link or a <code>figcaption</code>, use <code>textVariants()</code>.',
        'リンクや <code>figcaption</code> など、そのほかの要素には <code>textVariants()</code> を使う。',
      ),
    ],
  },
  triggers: {
    title: l('Triggers', '開くためのボタン'),
    lead: l(
      'TooltipTrigger, PopoverTrigger and DropdownMenuTrigger have no <code>asChild</code>. Pass an element, and the trigger puts its behavior on it. Pass only text, and it renders a <code>&lt;button&gt;</code>.',
      'TooltipTrigger・PopoverTrigger・DropdownMenuTrigger に <code>asChild</code> はない。要素を渡すと、開閉の動きがその要素に付く。文字だけを渡すと <code>&lt;button&gt;</code> を描く。',
    ),
  },
}

// ---- Testing --------------------------------------------------------------

export const testingPage = {
  role: {
    title: l('Find by role and name', 'ロールと名前で探す'),
    lead: l(
      'Find an element the way a user recognizes it: by its role and its accessible name. The test then also fails when the name goes missing.',
      '要素は、使う人が見分けるときと同じように、ロールとアクセシブルな名前で探す。名前がなくなったときに、テストの失敗で気づける。',
    ),
    rules: [
      l(
        '<code>required</code> on Field puts <code>*</code> in the name, as in “Email address*”. React Testing Library compares the whole string, so search with a regular expression. With <code>requiredLabel</code>, the name is the label alone.',
        'Field に <code>required</code> を付けると、「Email address*」のように <code>*</code> も名前に入る。React Testing Library は文字列の全体を比べるので、正規表現で探す。<code>requiredLabel</code> を使うと、名前はラベルだけになる。',
      ),
      l(
        'While <code>isLoading</code> is set, the name of a Button starts with “Loading”. Search with a regular expression there too.',
        '<code>isLoading</code> の間は Button の名前の先頭に「Loading」が付く。このときも正規表現で探す。',
      ),
      l(
        'Select is a <code>combobox</code>, not a <code>button</code>, and Switch is a <code>switch</code>.',
        'Select のロールは <code>button</code> ではなく <code>combobox</code>、Switch は <code>switch</code> である。',
      ),
    ],
  },
  testid: {
    title: l('data-testid', 'data-testid'),
    lead: l(
      'Where role and name cannot tell elements apart, add <code>data-testid</code>. Schatten sets none of its own. Most components pass it to their outermost element; these differ.',
      'ロールと名前で見分けられないときは、<code>data-testid</code> を付ける。Schatten が自分で付けることはない。ほとんどのコンポーネントでは一番外側の要素に付くが、次のものは異なる。',
    ),
    columns: [l('Component', 'コンポーネント'), l('Where it lands', '付く要素')],
    rows: [
      [
        l('Input', 'Input'),
        l(
          'The <code>&lt;input&gt;</code>, not the frame around it',
          '外枠ではなく <code>&lt;input&gt;</code>',
        ),
      ],
      [
        l('Checkbox, Radio, Switch', 'Checkbox・Radio・Switch'),
        l(
          'The <code>&lt;button&gt;</code> that is toggled',
          '切り替える <code>&lt;button&gt;</code>',
        ),
      ],
      [
        l('TagsInput', 'TagsInput'),
        l(
          'The <code>&lt;input&gt;</code>, not the field around it',
          '外枠ではなく <code>&lt;input&gt;</code>',
        ),
      ],
      [
        l('MultiSelect', 'MultiSelect'),
        l(
          'The field of MultiSelectTrigger; MultiSelect itself takes none',
          'MultiSelectTrigger の外枠（MultiSelect には付かない）',
        ),
      ],
      [
        l('Table', 'Table'),
        l(
          'The <code>&lt;table&gt;</code>, not the box that scrolls',
          'スクロールする枠ではなく <code>&lt;table&gt;</code>',
        ),
      ],
      [
        l(
          'TooltipTrigger, PopoverTrigger, DropdownMenuTrigger',
          'TooltipTrigger・PopoverTrigger・DropdownMenuTrigger',
        ),
        l('The element you pass as the child', '子要素として渡した要素'),
      ],
      [
        l('Field, FieldSet, Dialog, Toast', 'Field・FieldSet・Dialog・Toast'),
        l('Nowhere', 'どこにも付かない'),
      ],
    ],
    rules: [
      l(
        'TypeScript does not report a <code>data-testid</code> that a component drops. If the test cannot find it, check the table.',
        'コンポーネントが <code>data-testid</code> を受け取らなくても、TypeScript のエラーにはならない。テストで見つからないときは、この表を確かめる。',
      ),
      l(
        'In a Field or a Dialog, put it on the elements you pass as children.',
        'Field や Dialog では中に入れる要素のほうに付ける。',
      ),
    ],
  },
  floating: {
    title: l('Content that opens on top', '手前に開く内容'),
    lead: l(
      'The contents of Select, Combobox, MultiSelect, DatePicker, Popover, DropdownMenu, Tooltip and Dialog are added to the end of <code>&lt;body&gt;</code>. Search the whole page for them, not inside the element that opened them.',
      'Select・Combobox・MultiSelect・DatePicker・Popover・DropdownMenu・Tooltip・Dialog の中身は、<code>&lt;body&gt;</code> の末尾に追加される。開くのに使った要素の中ではなく、ページ全体から探す。',
    ),
    toast: l(
      'Find a Toast by its text. It is created by calling <code>toast()</code>, so there is no element to put an attribute on.',
      'Toast は表示した文字で探す。<code>toast()</code> を呼んで作るので、属性を付ける要素がない。',
    ),
  },
  tools: {
    title: l('Queries by tool', 'ツールごとの書き方'),
    columns: [
      l('Tool', 'ツール'),
      l('Role and name', 'ロールと名前'),
      l('data-testid', 'data-testid'),
    ],
    cypress: l(
      '<code>findByRole</code> in Cypress comes from <code>@testing-library/cypress</code>, which you install separately.',
      'Cypress の <code>findByRole</code> は <code>@testing-library/cypress</code> のコマンドなので、別にインストールする。',
    ),
  },
  jsdom: {
    title: l('Running in jsdom', 'jsdom で動かすとき'),
    lead: l(
      'jsdom lacks two browser features Schatten relies on. Opening a Select, a Combobox or a MultiSelect calls <code>scrollIntoView</code>, and a Checkbox, Radio or Switch in a form uses <code>ResizeObserver</code>. Add empty versions in the setup file of Vitest or Jest.',
      'jsdom には、Schatten が使うブラウザーの機能のうち2つがない。Select・Combobox・MultiSelect は開くときに <code>scrollIntoView</code> を呼ぶ。フォームの中の Checkbox・Radio・Switch は <code>ResizeObserver</code> を使う。Vitest や Jest のセットアップ用のファイルに、何もしない実装を足す。',
    ),
    rules: [
      l(
        'jsdom does not lay out the page. Check positions, scrolling and the focus ring in a real browser, for example with Playwright.',
        'jsdom はレイアウトを計算しない。位置・スクロール・フォーカスリングは Playwright などを使って実際のブラウザーで確かめる。',
      ),
    ],
  },
}
