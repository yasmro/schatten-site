// Per-component guide copy: one entry per component, en + ja side by side, so the two
// editions cannot differ in shape. `rules` strings carry inline <code> and are
// injected with `set:html` — authored constants, never user input.
//
// Scope: when and how to use a component. Each rule rests on the library's TSDoc
// or on an accessibility requirement; props and states stay in Storybook.
//
// /components/[slug] renders one page per component the installed package
// ships, and fails the build when an entry here is missing — a new component cannot
// reach the site without a guide.
import type { Locale } from './ui'

export type Localized = Record<Locale, string>

/** Do / Don't panel, rendered from real components in GuideExample.tsx. */
export type ExampleId =
  | 'backdrop-text'
  | 'breadcrumb-current'
  | 'button-priority'
  | 'button-destructive'
  | 'badge-tone'
  | 'callout-tone'
  | 'field-label'
  | 'field-error'
  | 'table-align'
  | 'tag-or-badge'
  | 'accordion-content'
  | 'avatar-fallback'
  | 'card-footer'
  | 'checkbox-indeterminate'
  | 'code-inline'
  | 'combobox-label'
  | 'datecalendar-form'
  | 'datepicker-label'
  | 'dialog-action'
  | 'dropdownmenu-destructive'
  | 'emptystate-action'
  | 'fieldset-legend'
  | 'icon-color'
  | 'input-unit'
  | 'radio-many'
  | 'select-label'
  | 'sidebar-current'
  | 'skeleton-shape'
  | 'spinner-button'
  | 'switch-label'
  | 'tabs-navigation'
  | 'text-color'
  | 'textarea-rows'
  | 'tooltip-short'

export interface GuideSection {
  title: Localized
  rules: readonly Localized[]
  example?: ExampleId
}

export type CategoryId =
  | 'layout'
  | 'action'
  | 'form'
  | 'display'
  | 'navigation'
  | 'feedback'
  | 'overlay'

export interface ComponentGuide {
  category: CategoryId
  summary: Localized
  /** Minimal usage. The `import` line is part of the snippet. */
  usage: string
  /** Further snippets under the usage, each with its own heading. */
  examples?: readonly { title: Localized; lang: 'tsx' | 'css'; code: string }[]
  sections: readonly GuideSection[]
}

/** Display order of the /components index. */
export const categoryOrder: readonly CategoryId[] = [
  'layout',
  'action',
  'form',
  'display',
  'navigation',
  'feedback',
  'overlay',
]

/** Components by category, in display order. Unknown slugs are left out. */
export function groupByCategory<T extends { slug: string }>(components: readonly T[]) {
  return categoryOrder.map((id) => ({
    id,
    items: components.filter(({ slug }) => guides[slug]?.category === id),
  }))
}

export const guides: Record<string, ComponentGuide> = {
  accordion: {
    category: 'display',
    summary: {
      en: 'Stacked sections, each opened and closed by its own heading button.',
      ja: '縦に並んだセクションを、それぞれの見出しのボタンで開閉する。',
    },
    usage: `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@yasmro/schatten'

<Accordion type="single" collapsible>
  <AccordionItem value="plan">
    <AccordionTrigger headingLevel={3}>Can I change my plan later?</AccordionTrigger>
    <AccordionContent>…</AccordionContent>
  </AccordionItem>
</Accordion>`,
    sections: [
      {
        title: { en: 'Use', ja: '使い方' },
        rules: [
          {
            en: 'Use Accordion for content the reader opens section by section, such as an FAQ or groups of settings. Do not use it for a navigation menu.',
            ja: 'Accordion は FAQ や設定のまとまりのように、読み手がセクションごとに開いて読む内容に使う。ナビゲーションのメニューには使わない。',
          },
          {
            en: 'Choose <code>type</code> by whether readers compare sections. <code>single</code> keeps one section open; <code>multiple</code> lets several stay open side by side.',
            ja: '<code>type</code> は、読み手がセクションを見比べるかで選ぶ。<code>single</code> は1つだけを開き、<code>multiple</code> は複数を開いたままにできる。',
          },
          {
            en: 'With <code>type="single"</code>, add <code>collapsible</code> so the open section can be closed again. Without it, one section always stays open once any has been opened.',
            ja: '<code>type="single"</code> では、<code>collapsible</code> を付けると開いたセクションを閉じられる。付けないと、一度開いたあとは常にどれか1つが開いたままになる。',
          },
        ],
        example: 'accordion-content',
      },
      {
        title: { en: 'Heading level', ja: '見出しのレベル' },
        rules: [
          {
            en: 'Each trigger sits inside a heading. Set <code>headingLevel</code> to fit the page’s heading outline; it defaults to 3, and the accordion does not adjust it.',
            ja: '各トリガーは見出しの中に置かれる。<code>headingLevel</code> はページの見出しの構造に合わせて決める。既定値は 3 で、Accordion が自動で合わせることはない。',
          },
        ],
      },
    ],
  },
  avatar: {
    category: 'display',
    summary: {
      en: 'A user’s profile image, falling back to initials when the image is absent or fails to load.',
      ja: 'ユーザーのプロフィール画像。画像がない、または読み込めないときはイニシャルを表示する。',
    },
    usage: `import { Avatar } from '@yasmro/schatten'

<Avatar src="/users/jd.png" alt="Jane Doe" fallback="JD" />`,
    sections: [
      {
        title: { en: 'Name and fallback', ja: '名前とフォールバック' },
        rules: [
          {
            en: 'Pass the person’s name as <code>alt</code>. Pass <code>alt=""</code> only when a visible name sits next to the avatar.',
            ja: '<code>alt</code> には人の名前を渡す。隣に名前が表示されているときだけ <code>alt=""</code> にする。',
          },
          {
            en: 'Always set <code>fallback</code> to short initials, so a failed image still identifies the person.',
            ja: '画像が読み込めなくても人物を識別できるよう、<code>fallback</code> には短いイニシャルを必ず指定する。',
          },
        ],
        example: 'avatar-fallback',
      },
      {
        title: { en: 'Status dot', ja: '状態の点' },
        rules: [
          {
            en: '<code>status</code> draws a presence dot at the bottom-end corner: <code>online</code>, <code>away</code>, <code>busy</code> or <code>offline</code>. Each value has its own shape, so colour is not the only signal.',
            ja: '<code>status</code> は右下に状態の点を重ねる。値は <code>online</code>・<code>away</code>・<code>busy</code>・<code>offline</code> の 4 つ。値ごとに形が違うので、色だけで伝えることにはならない。',
          },
          {
            en: 'Pass <code>statusLabel</code> with it, in the language of the page. A dot carries no text, so this is all assistive technology gets, and Schatten embeds no wording. The type does not enforce it. Without it, the dot is hidden from assistive technology and development warns.',
            ja: '<code>status</code> と一緒に、ページの言語で <code>statusLabel</code> を渡す。点には文字がなく、支援技術に伝わるのはこの文言だけで、Schatten は文言を持たない。型では必須にしていない。渡さないと、点は支援技術から隠れ、開発時に警告が出る。',
          },
        ],
      },
    ],
  },
  avatargroup: {
    category: 'display',
    summary: {
      en: 'Avatars laid out in an overlapping row, with the members beyond a limit folded into a “+N” chip.',
      ja: 'アバターを重ねて並べ、上限を超えた分を「+N」のチップにまとめる。',
    },
    usage: `import { AvatarGroup } from '@yasmro/schatten'

<AvatarGroup
  aria-label="Project members"
  max={4}
  items={[
    { name: 'Jane Doe', fallback: 'JD' },
    { name: 'Akira Kato', src: '/users/ak.png', fallback: 'AK' },
  ]}
/>`,
    sections: [
      {
        title: { en: 'Name and members', ja: '名前とメンバー' },
        rules: [
          {
            en: 'The root is <code>role="group"</code>. Name it with <code>aria-label</code> or <code>aria-labelledby</code>, such as “Project members”.',
            ja: '根の要素は <code>role="group"</code> になる。<code>aria-label</code> か <code>aria-labelledby</code> で、「プロジェクトのメンバー」のように名前を付ける。',
          },
          {
            en: 'Each item takes <code>name</code>, <code>src</code> and <code>fallback</code>. <code>name</code> is the avatar’s accessible name. The initials in <code>fallback</code> are not made from <code>name</code>, so pass them yourself.',
            ja: '各要素には <code>name</code>・<code>src</code>・<code>fallback</code> を渡す。<code>name</code> は Avatar のアクセシブルネームになる。<code>fallback</code> のイニシャルは <code>name</code> から作られないので、自分で渡す。',
          },
          {
            en: 'Pass <code>id</code> in each item, so the same member keeps the same element when the list is reordered.',
            ja: '並び順が変わっても同じメンバーが同じ要素のままになるよう、各要素に <code>id</code> を渡す。',
          },
        ],
      },
      {
        title: { en: 'Limit and “+N” chip', ja: '上限と「+N」のチップ' },
        rules: [
          {
            en: '<code>max</code> is the most avatars to show. The chip is not counted. The row does not wrap, so pass <code>max</code> on a narrow screen: 12 <code>lg</code> avatars are 444px wide.',
            ja: '<code>max</code> は表示するアバターの上限で、チップは数えない。行は折り返さないので、狭い画面では <code>max</code> を渡す。<code>lg</code> のアバター 12 個は 444px の幅になる。',
          },
          {
            en: 'The chip reads “+N”, and “99+” from 100 up. Change the text with <code>formatCount</code> and the name read aloud with <code>overflowLabel</code>, which carries the exact number.',
            ja: 'チップは「+N」と表示し、100 以上は「99+」になる。表示する文字は <code>formatCount</code>、読み上げる名前は <code>overflowLabel</code> で変える。正確な人数は <code>overflowLabel</code> に入る。',
          },
          {
            en: 'The names of the folded members are not read out, only their count.',
            ja: '折りたたんだメンバーの名前は読み上げられず、人数だけが伝わる。',
          },
        ],
      },
      {
        title: { en: 'Limits', ja: '制約' },
        rules: [
          {
            en: 'Nothing in it takes focus. When each member needs a link or a Tooltip, build the row yourself.',
            ja: '中にフォーカスできるものはない。メンバーごとにリンクや Tooltip が要るときは、自分で並べて組む。',
          },
          {
            en: 'The 2px ring between avatars is a <code>box-shadow</code> outside the box, so it also shows around the first avatar. Inside a parent with <code>overflow: hidden</code>, leave a margin.',
            ja: 'アバターの間の 2px のリングは、枠の外にある <code>box-shadow</code> なので、先頭のアバターの周りにも出る。<code>overflow: hidden</code> の親の中では、余白を空ける。',
          },
          {
            en: 'AvatarGroup is lv2 and ships for React only. Without React, compose the <code>.st-avatar</code> classes directly.',
            ja: 'AvatarGroup は lv2 で、React 専用。React を使わないときは、<code>.st-avatar</code> のクラスを直接組み合わせる。',
          },
        ],
      },
    ],
  },
  backdrop: {
    category: 'display',
    summary: {
      en: 'A background whose gradient folds and moves like cloth, with a button that stops it.',
      ja: '布の折り目のようなグラデーションがゆっくり動く背景。止めるボタンが付く。',
    },
    usage: `import { Text } from '@yasmro/schatten'
import { Backdrop } from '@yasmro/schatten/backdrop'
import '@yasmro/schatten/schatten.css'

<Backdrop className="hero">
  <Text as="h1" variant="heading" size="2xl">Write it down</Text>
</Backdrop>`,
    sections: [
      {
        title: { en: 'Where to use it', ja: '使う場所' },
        rules: [
          {
            en: 'Use Backdrop behind a large section such as a hero or a sign-in screen. It is not the dimming layer behind a Dialog.',
            ja: 'Backdrop は、ヒーローやログイン画面のような大きな区画の背景に使う。Dialog の後ろを暗くする層とは別のものである。',
          },
          {
            en: 'Put one or two on a page. The library is designed for that number, and it has not measured the drawing load or battery use on low-end devices.',
            ja: '1ページに置くのは1〜2個にする。本体はこの数を想定していて、性能の低い端末での描画の負荷と電池の消費は測っていない。',
          },
          {
            en: 'Import it from <code>@yasmro/schatten/backdrop</code>, and load <code>schatten.css</code>. The per-component <code>css/</code> files do not hold the background styles.',
            ja: '<code>@yasmro/schatten/backdrop</code> から読み込み、<code>schatten.css</code> を使う。コンポーネント別の <code>css/</code> のファイルには、背景のスタイルが入っていない。',
          },
        ],
      },
      {
        title: { en: 'Text on it', ja: '文字の置き方' },
        rules: [
          {
            en: 'On <code>soft</code>, the default, <code>--color-foreground</code> and <code>--color-foreground-muted</code> keep AA contrast in the top 40%. Keep text there, and check narrow screens, where it wraps and takes more height.',
            ja: '既定の <code>soft</code> では、上から40%の範囲で、<code>--color-foreground</code> と <code>--color-foreground-muted</code> の文字が AA のコントラストを保つ。文字はこの範囲に置く。狭い画面では文字が折り返して高くなるので、そこでも確認する。',
          },
          {
            en: 'On <code>vivid</code> no contrast is guaranteed. Put text on a Card or another opaque panel.',
            ja: '<code>vivid</code> では文字のコントラストが保証されない。文字は Card などの不透明なパネルに載せる。',
          },
          {
            en: 'Overriding <code>--st-backdrop-base</code> or <code>--st-backdrop-stop-1</code> to <code>-4</code> removes the guarantee on <code>soft</code> too.',
            ja: '<code>--st-backdrop-base</code> か <code>--st-backdrop-stop-1</code>〜<code>-4</code> を上書きすると、<code>soft</code> でも保証されなくなる。',
          },
        ],
        example: 'backdrop-text',
      },
      {
        title: { en: 'Motion', ja: '動き' },
        rules: [
          {
            en: 'Keep the pause button. It meets WCAG 2.2.2, which asks for a way to stop moving content. With <code>showPauseButton={false}</code>, provide your own control and drive <code>paused</code> with it.',
            ja: '停止ボタンは表示したままにする。動き続ける内容には止める手段が要る（WCAG 2.2.2）。<code>showPauseButton={false}</code> にするときは、自分で操作を用意し、<code>paused</code> を切り替える。',
          },
          {
            en: 'With <code>prefers-reduced-motion: reduce</code> the background stays still and the button is not shown, whatever <code>paused</code> says.',
            ja: '<code>prefers-reduced-motion: reduce</code> の環境では、<code>paused</code> の値にかかわらず背景は動かず、ボタンも表示されない。',
          },
          {
            en: '<code>duration</code> is the number of seconds for one loop: 20 by default, and at least 6.',
            ja: '<code>duration</code> は1周の秒数で、既定は20秒。6秒より短い値は6秒になる。',
          },
          {
            en: 'Server output, a browser without WebGL, forced colors, more contrast, reduced transparency and print show only the CSS background, without the button.',
            ja: 'サーバー描画の HTML、WebGL のないブラウザ、強制カラー、コントラストを上げる設定、透明度を下げる設定、印刷では、CSS の背景だけが表示され、ボタンは出ない。',
          },
        ],
      },
      {
        title: { en: 'A still background', ja: '動かさない背景' },
        rules: [
          {
            en: 'For a background that never moves, put <code>st-backdrop</code> and <code>st-backdrop--soft</code> or <code>st-backdrop--vivid</code> on your own element. No React or JavaScript is needed.',
            ja: '動かさない背景には、要素に <code>st-backdrop</code> と、<code>st-backdrop--soft</code> か <code>st-backdrop--vivid</code> を付ける。React も JavaScript も要らない。',
          },
        ],
      },
    ],
  },
  badge: {
    category: 'display',
    summary: {
      en: 'A small label for a status or a category. It is not clickable.',
      ja: '状態や分類を示す小さなラベル。クリックはできない。',
    },
    usage: `import { Badge } from '@yasmro/schatten'

<Badge variant="success" appearance="subtle">Active</Badge>`,
    sections: [
      {
        title: { en: 'Tone', ja: 'トーン' },
        rules: [
          {
            en: 'Use <code>success</code> / <code>error</code> / <code>warning</code> / <code>info</code> only when the label states one of those conditions.',
            ja: '<code>success</code> / <code>error</code> / <code>warning</code> / <code>info</code> は、ラベルがその状態を表すときだけ使う。',
          },
          {
            en: 'Use <code>neutral</code> for categories and other labels with no state.',
            ja: '分類など、状態を持たないラベルには <code>neutral</code> を使う。',
          },
          {
            en: 'Do not use a Badge to mean “delete”. Destructive actions are <code>&lt;Button variant="destructive"&gt;</code>.',
            ja: '削除の操作に Badge は使わない。破壊的な操作は <code>&lt;Button variant="destructive"&gt;</code> にする。',
          },
        ],
        example: 'badge-tone',
      },
      {
        title: { en: 'Badge or Tag', ja: 'Badge と Tag の使い分け' },
        rules: [
          {
            en: 'Use Badge for a state the system reports, such as “Active” or “Failed”. It is a pill with a fill.',
            ja: '「有効」「失敗」のようにシステムが示す状態には Badge を使う。丸い形で、塗りがある。',
          },
          {
            en: 'Use Tag for a value the user added and can take away. Do not put a remove button on a Badge.',
            ja: '利用者が足し、外せる値には、角が直角の Tag を使う。Badge に削除ボタンを付けない。',
          },
        ],
        example: 'tag-or-badge',
      },
      {
        title: { en: 'Appearance', ja: '見た目の強さ' },
        rules: [
          {
            en: 'Start from <code>subtle</code>, which suits list rows and status tags. Use <code>solid</code> only for a label that must stand out.',
            ja: '一覧の行やステータスには、標準の <code>subtle</code> を使う。<code>solid</code> は特に目立たせたいラベルに限る。',
          },
        ],
      },
    ],
  },
  box: {
    category: 'layout',
    summary: {
      en: 'A container that sets padding from the spacing scale. It has no role of its own.',
      ja: '余白の尺度から padding を決める入れ物。自分の role は持たない。',
    },
    usage: `import { Box } from '@yasmro/schatten'

<Box padding={4} paddingY={2}>…</Box>`,
    sections: [
      {
        title: { en: 'Padding', ja: '余白' },
        rules: [
          {
            en: '<code>padding</code>, <code>paddingX</code> and <code>paddingY</code> take a spacing step: 0, 1, 2, 3, 4, 6, 8, 12 or 16. They stand for <code>--spacing-*</code>.',
            ja: '<code>padding</code>・<code>paddingX</code>・<code>paddingY</code> には、0・1・2・3・4・6・8・12・16 の段階を渡す。<code>--spacing-*</code> のトークンに対応する。',
          },
          {
            en: '<code>paddingX</code> and <code>paddingY</code> win over <code>padding</code> on their own axis. When none is set, no class is added.',
            ja: '<code>paddingX</code> と <code>paddingY</code> は、それぞれの軸で <code>padding</code> より優先する。どれも渡さないときは、クラスを付けない。',
          },
          {
            en: 'Box sets no margin, background or border. Use Card for a surface.',
            ja: 'Box は margin・背景・罫線を付けない。面が要るときは Card を使う。',
          },
        ],
      },
      {
        title: { en: 'Element and semantics', ja: '要素と意味' },
        rules: [
          {
            en: '<code>as</code> takes <code>div</code>, <code>span</code>, <code>section</code>, <code>article</code>, <code>aside</code>, <code>nav</code>, <code>ul</code> or <code>ol</code>. To give another element the same look, put the class from <code>boxVariants()</code> on it.',
            ja: '<code>as</code> には <code>div</code>・<code>span</code>・<code>section</code>・<code>article</code>・<code>aside</code>・<code>nav</code>・<code>ul</code>・<code>ol</code> を指定できる。ほかの要素に同じ見た目を付けるときは、その要素に <code>boxVariants()</code> が返すクラスを付ける。',
          },
          {
            en: 'With <code>as="ul"</code> or <code>as="ol"</code>, pass <code>role="list"</code> yourself, and make every child an <code>&lt;li&gt;</code>. The preflight removes <code>list-style</code>, and Safari (VoiceOver) then drops the list semantics.',
            ja: '<code>as="ul"</code> や <code>as="ol"</code> にするときは、<code>role="list"</code> を自分で渡し、子はすべて <code>&lt;li&gt;</code> にする。preflight が <code>list-style</code> を外すので、Safari（VoiceOver）では一覧の意味が消える。',
          },
          {
            en: '<code>as="section"</code> is a landmark only when it has <code>aria-label</code> or <code>aria-labelledby</code>. <code>as="nav"</code> needs an <code>aria-label</code> when the page has more than one navigation.',
            ja: '<code>as="section"</code> は、<code>aria-label</code> か <code>aria-labelledby</code> があるときだけランドマークになる。<code>as="nav"</code> は、ページにナビゲーションが複数あるとき <code>aria-label</code> が要る。',
          },
        ],
      },
    ],
  },
  breadcrumb: {
    category: 'navigation',
    summary: {
      en: 'Links from the top of the site down to the current page.',
      ja: 'サイトの最上位から現在のページまでの階層を、リンクで示す。',
    },
    usage: `import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from '@yasmro/schatten'

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbItem>
      <BreadcrumbPage>Settings</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
    sections: [
      {
        title: { en: 'Levels', ja: '階層' },
        rules: [
          {
            en: 'List the levels from the top of the site, and put the current page last with <code>BreadcrumbPage</code>.',
            ja: 'サイトの最上位から順に並べ、最後に現在のページを <code>BreadcrumbPage</code> で置く。',
          },
          {
            en: 'Do not write separators in the markup. CSS draws them between the items.',
            ja: '区切りの記号はマークアップに書かない。項目の間に CSS が描く。',
          },
        ],
        example: 'breadcrumb-current',
      },
      {
        title: { en: 'Router links', ja: 'ルーターのリンク' },
        rules: [
          {
            en: 'To use your router’s link, put it in <code>BreadcrumbItem</code> and give it the class from <code>breadcrumbLinkVariants()</code> in <code>@yasmro/schatten/variants</code>.',
            ja: 'ルーターのリンクを使うときは、<code>BreadcrumbItem</code> の中に置き、<code>@yasmro/schatten/variants</code> の <code>breadcrumbLinkVariants()</code> が返すクラスを付ける。',
          },
        ],
      },
    ],
  },
  button: {
    category: 'action',
    summary: {
      en: 'Triggers an action. The variant states how important that action is.',
      ja: '操作を実行する。variant で、その操作の優先度を示す。',
    },
    usage: `import { Button } from '@yasmro/schatten'

<Button variant="primary" size="md">Save</Button>`,
    sections: [
      {
        title: { en: 'Priority', ja: '優先度' },
        rules: [
          {
            en: 'Place at most one <code>primary</code> Button in a region. It is the main action of that region.',
            ja: '<code>primary</code> はひとつの領域に 1 つまで。その領域の主要な操作に使う。',
          },
          {
            en: 'Use <code>secondary</code> for supporting actions and <code>tertiary</code> for low-priority ones.',
            ja: '補助的な操作には <code>secondary</code>、優先度の低い操作には <code>tertiary</code> を使う。',
          },
        ],
        example: 'button-priority',
      },
      {
        title: { en: 'Destructive actions', ja: '破壊的な操作' },
        rules: [
          {
            en: 'Use <code>destructive</code> for delete and remove actions, so they cannot be mistaken for a normal commit.',
            ja: '通常の確定操作と見分けられるよう、削除や除去には <code>destructive</code> を使う。',
          },
        ],
        example: 'button-destructive',
      },
      {
        title: { en: 'Icons and loading', ja: 'アイコンと読み込み中' },
        rules: [
          {
            en: 'An icon-only Button has no visible label, so give it an <code>aria-label</code>.',
            ja: 'アイコンのみの Button には表示ラベルがないので、<code>aria-label</code> を指定する。',
          },
          {
            en: 'Use <code>isLoading</code> while the action runs. It shows a spinner and disables the Button, which prevents a double submit.',
            ja: '処理中は <code>isLoading</code> を使う。スピナーを表示して Button を無効にするので、二重送信を防げる。',
          },
          {
            en: 'On a saturated surface such as a solid Toast or banner, use <code>inverted</code>.',
            ja: 'solid の Toast やバナーなど彩度の高い面の上では <code>inverted</code> を使う。',
          },
        ],
      },
    ],
  },
  callout: {
    category: 'feedback',
    summary: {
      en: 'An inline status block that stays in the page. Use it for notes and notices tied to the content around it.',
      ja: 'ページ内に置くステータス表示。周囲の内容に関わる注記やお知らせに使う。',
    },
    usage: `import { Callout } from '@yasmro/schatten'

<Callout variant="warning" title="Trial ends soon" description="Add a payment method to keep your data." />`,
    sections: [
      {
        title: { en: 'Choosing the variant', ja: 'variant の選び方' },
        rules: [
          {
            en: 'Choose the variant from the meaning of the message. The icon and color follow from it.',
            ja: 'variant はメッセージの意味で選ぶ。アイコンと色は variant に連動する。',
          },
          {
            en: 'Use a Toast instead when the message reports the result of an action and can disappear.',
            ja: '操作の結果を伝えるだけで消えてよいメッセージには、Toast を使う。',
          },
        ],
        example: 'callout-tone',
      },
      {
        title: { en: 'Actions and live messages', ja: '操作と動的なメッセージ' },
        rules: [
          {
            en: 'With <code>appearance="solid"</code>, put an <code>inverted</code> Button in <code>action</code> so it stays legible.',
            ja: '<code>appearance="solid"</code> では、背景の上でも読めるよう、<code>action</code> に <code>inverted</code> の Button を置く。',
          },
          {
            en: 'A Callout that appears dynamically needs <code>role="status"</code>, or <code>role="alert"</code> when urgent.',
            ja: '動的に現れる Callout には <code>role="status"</code>、緊急のものには <code>role="alert"</code> を指定する。',
          },
        ],
      },
    ],
  },
  card: {
    category: 'display',
    summary: {
      en: 'A bordered surface that groups related content, such as a widget or a settings panel.',
      ja: '関連する内容をまとめる枠付きの面。ウィジェットや設定パネルなどに使う。',
    },
    usage: `import { Card, CardContent, CardHeader, CardTitle } from '@yasmro/schatten'

<Card>
  <CardHeader>
    <CardTitle>Usage</CardTitle>
  </CardHeader>
  <CardContent>…</CardContent>
</Card>`,
    sections: [
      {
        title: { en: 'Structure', ja: '構成' },
        rules: [
          {
            en: 'Compose from <code>CardHeader</code>, <code>CardContent</code> and <code>CardFooter</code>. Put actions in <code>CardFooter</code>.',
            ja: '<code>CardHeader</code> / <code>CardContent</code> / <code>CardFooter</code> を組み合わせる。操作は <code>CardFooter</code> に置く。',
          },
          {
            en: '<code>CardTitle</code> renders a <code>&lt;div&gt;</code>. When the title belongs in the document outline, nest a heading inside it.',
            ja: '<code>CardTitle</code> は <code>&lt;div&gt;</code> を描画する。文書の見出しにしたいときは、中に見出し要素を入れる。',
          },
          {
            en: 'Use <code>variant="plain"</code> for nested or low-emphasis grouping.',
            ja: '入れ子のグループや、強調の弱いまとまりには <code>variant="plain"</code> を使う。',
          },
          {
            en: 'To divide one frame into several items of equal weight, use CellGroup. Inside a Card, pass it <code>variant="unframed"</code>.',
            ja: '1つの枠を同じ重みの区画に分けるときは CellGroup を使う。Card の中に置くときは <code>variant="unframed"</code> を渡す。',
          },
        ],
        example: 'card-footer',
      },
    ],
  },
  cellgroup: {
    category: 'display',
    summary: {
      en: 'Cells of equal weight inside one thin frame, divided by hairlines.',
      ja: '同じ重みの区画を、1つの細い枠の中に仕切り線で区切って並べる。',
    },
    usage: `import { CellGroup, CellGroupItem } from '@yasmro/schatten'

<CellGroup direction="row" as="dl" labelPosition="bottom">
  <CellGroupItem value="530" label="Visits" />
  <CellGroupItem value="159" label="Interested" />
</CellGroup>`,
    sections: [
      {
        title: {
          en: 'CellGroup, Card, Table or Separator',
          ja: 'CellGroup・Card・Table・Separator の使い分け',
        },
        rules: [
          {
            en: 'Use CellGroup to show several items of equal weight in one frame, such as a few counts or a list of label and value pairs.',
            ja: '件数の一覧や、ラベルと値の組のように、同じ重みの項目を 1つの枠にまとめるときは CellGroup を使う。',
          },
          {
            en: 'Use Card for one subject with its own title, body and actions.',
            ja: '見出し・本文・操作を持つ 1つのまとまりは Card にする。',
          },
          {
            en: 'Use Table when the data has column headings and is compared both across and down.',
            ja: '列の見出しがあり、横にも縦にも比べるデータは Table にする。',
          },
          {
            en: 'Use Separator to draw a single line in a layout of your own.',
            ja: '自分で組んだ配置に線を 1本引くだけなら Separator を使う。',
          },
        ],
      },
      {
        title: { en: 'Layout and frame', ja: '並べ方と枠' },
        rules: [
          {
            en: '<code>direction="column"</code>, the default, stacks the cells. <code>row</code> puts them side by side and wraps them when the width runs out.',
            ja: '標準の <code>direction="column"</code> は区画を縦に積む。<code>row</code> は横に並べ、幅が足りないと折り返す。',
          },
          {
            en: 'Inside a Card, pass <code>variant="unframed"</code> so the frame is not doubled. It has no padding at its outer edges, so the outer cells line up with the heading above. For space around the group, pad an element that wraps it with <code>--spacing-4</code>.',
            ja: 'Card の中では <code>variant="unframed"</code> にして、枠が二重にならないようにする。グループの端に余白はないので、端の区画の中身は上の見出しとそろう。周りに余白が必要なときは、グループを包む要素に <code>--spacing-4</code> の余白を付ける。',
          },
          {
            en: 'Do not change a cell’s padding or its vertical alignment with <code>className</code>. The line above the cell is placed from the top of its content, so it moves off the boundary. Arrange the content in an element inside the cell instead.',
            ja: '区画の余白や縦の配置を <code>className</code> で変えない。区画の上の横線は中身の上端を基準に引くので、区画の境目からずれる。中身の配置は、区画の中に要素を置いて指定する。',
          },
          {
            en: 'The group clips what reaches past its edge. Open popups from a cell through a portal, as the Schatten popovers do.',
            ja: '枠は、外にはみ出す内容を切り取る。区画の中から開くポップアップは、Schatten のポップオーバーと同じように portal で描く。',
          },
        ],
      },
      {
        title: { en: 'Cell content', ja: '区画の中身' },
        rules: [
          {
            en: 'Pass <code>label</code> and <code>value</code> together; the types refuse one without the other. <code>labelPosition</code> on CellGroup puts the label above (<code>top</code>, the default) or below (<code>bottom</code>) the value.',
            ja: '<code>label</code> と <code>value</code> は組で渡す。片方だけは型エラーになる。ラベルを値の上（標準の <code>top</code>）と下（<code>bottom</code>）のどちらに置くかは、CellGroup の <code>labelPosition</code> で決める。',
          },
          {
            en: '<code>children</code> take free content. With <code>label</code> and <code>value</code>, they follow the pair.',
            ja: '<code>children</code> には自由な内容を入れる。<code>label</code> と <code>value</code> を併せて渡すと、その後ろに表示される。',
          },
          {
            en: '<code>badge</code> puts a small mark, such as a Badge, at the top right of the cell. When it does not fit beside the label, it moves to its own line.',
            ja: '<code>badge</code> は、Badge などの小さな印を区画の右上に置く。ラベルの横に入らないときは、別の行に移る。',
          },
        ],
      },
      {
        title: { en: 'Without React', ja: 'React を使わないとき' },
        rules: [
          {
            en: 'Put <code>.st-cell-group</code> with <code>--column</code> or <code>--row</code>, <code>--framed</code> or <code>--unframed</code> and <code>--label-top</code> or <code>--label-bottom</code> on the root. Write each <code>__item</code> in the order <code>__label</code>, <code>__value</code>, <code>__badge</code>, <code>__content</code>.',
            ja: '外側の要素に <code>.st-cell-group</code> と、<code>--column</code> か <code>--row</code>、<code>--framed</code> か <code>--unframed</code>、<code>--label-top</code> か <code>--label-bottom</code> を付ける。<code>__item</code> の中は <code>__label</code>・<code>__value</code>・<code>__badge</code>・<code>__content</code> の順に書く。',
          },
        ],
      },
    ],
  },
  checkbox: {
    category: 'form',
    summary: {
      en: 'Turns one option on or off, or selects any number of options from a list.',
      ja: 'ひとつの項目のオン・オフや、一覧からの複数選択に使う。',
    },
    usage: `import { Checkbox } from '@yasmro/schatten'

<Checkbox label="Accept the terms" />`,
    sections: [
      {
        title: { en: 'Choosing the control', ja: 'コントロールの選び方' },
        rules: [
          {
            en: 'Use Checkbox when the choice takes effect on submit, and when several options can be on. Use Radio when exactly one option must be chosen.',
            ja: '送信時に確定する選択や、複数を選べる選択には Checkbox を使う。必ずひとつだけ選ぶ場合は Radio を使う。',
          },
          {
            en: 'Use <code>indeterminate</code> on a parent item whose children are partly selected.',
            ja: '子項目の一部だけが選択された親項目には <code>indeterminate</code> を使う。',
          },
        ],
        example: 'checkbox-indeterminate',
      },
    ],
  },
  code: {
    category: 'display',
    summary: {
      en: 'An inline word in a monospace face, with a faint background and border.',
      ja: '文章の中の語を、等幅の書体と薄い背景・枠で示す。',
    },
    usage: `import { Code, Text } from '@yasmro/schatten'

<Text>
  Switch the theme with the <Code>data-theme</Code> attribute.
</Text>`,
    sections: [
      {
        title: { en: 'In running text', ja: '本文の中での使い方' },
        rules: [
          {
            en: 'Use Code for a short expression inside a sentence, such as an identifier, a file name, an attribute or a value.',
            ja: '識別子・ファイル名・属性名・値のように、文の中の短い語に使う。',
          },
          {
            en: 'It can sit in a Text, a list item, a table cell, a link or a heading.',
            ja: 'Text、箇条書きの項目、表のセル、リンク、見出しの中に置ける。',
          },
          {
            en: 'It takes its colour from the text around it and is 0.9375 times as large. It has no <code>size</code> or <code>color</code> prop; set them on the surrounding text.',
            ja: '文字の色は周りの文章と同じになり、大きさは周りの 0.9375 倍になる。<code>size</code> と <code>color</code> の prop はないので、周りの文章で指定する。',
          },
          {
            en: 'It is not a code block. Show code of several lines in a block of its own.',
            ja: 'コードブロックではない。複数行のコードは、文章と分けたブロックで示す。',
          },
        ],
        example: 'code-inline',
      },
      {
        title: { en: 'Low-contrast combinations', ja: 'コントラストが足りない組み合わせ' },
        rules: [
          {
            en: 'The fill of Code puts the following three combinations below a contrast ratio of 4.5:1. Where 4.5:1 is required, do not use Code in them.',
            ja: 'Code の背景の分だけ、次の3つの組み合わせは、文字のコントラスト比が 4.5:1 を下回る。4.5:1 が必要な画面では、この組み合わせで Code を使わない。',
          },
          {
            en: 'Light mode: the text of a <code>warning</code> surface in <code>solid</code> (4.37:1).',
            ja: 'light の、<code>solid</code> の <code>warning</code> の面の文字（4.37:1）。',
          },
          {
            en: 'Dark mode: <code>success</code> text on the hover surface (4.41:1).',
            ja: 'dark の、hover の面の上の <code>success</code> の文字（4.41:1）。',
          },
          {
            en: 'Light mode: <code>vermillion</code> text on the <code>--color-surface-readonly</code> surface (4.46:1).',
            ja: 'light の、<code>--color-surface-readonly</code> の面の上の <code>vermillion</code> の文字（4.46:1）。',
          },
        ],
      },
      {
        title: { en: 'CSS', ja: 'CSS' },
        rules: [
          {
            en: 'Only Code and <code>.st-code</code> get this look. Other <code>&lt;code&gt;</code> elements on the page stay as they are.',
            ja: 'この見た目が付くのは、Code と <code>.st-code</code> だけである。ページのほかの <code>&lt;code&gt;</code> 要素は変わらない。',
          },
          {
            en: 'Without React, or in a translated string that carries HTML, write <code>&lt;code class="st-code"&gt;</code>.',
            ja: 'React を使わないときや、HTML を含む翻訳文では、<code>&lt;code class="st-code"&gt;</code> と書く。',
          },
          {
            en: 'To give your own element the same look, use <code>codeVariants()</code> from <code>@yasmro/schatten/variants</code>.',
            ja: '自分の要素を同じ見た目にするときは、<code>@yasmro/schatten/variants</code> の <code>codeVariants()</code> を使う。',
          },
        ],
      },
    ],
  },
  combobox: {
    category: 'form',
    summary: {
      en: 'Chooses one value from a list narrowed by a search field in the panel.',
      ja: 'パネルの検索欄で絞り込んだ一覧から、値をひとつ選ぶ。',
    },
    usage: `import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
  Field,
} from '@yasmro/schatten'

<Field label="Country">
  <Combobox>
    <ComboboxTrigger>
      <ComboboxValue placeholder="Choose" />
    </ComboboxTrigger>
    <ComboboxContent>
      <ComboboxInput placeholder="Search countries" />
      <ComboboxList>
        <ComboboxItem value="jp">Japan</ComboboxItem>
      </ComboboxList>
      <ComboboxEmpty>No matching country.</ComboboxEmpty>
    </ComboboxContent>
  </Combobox>
</Field>`,
    sections: [
      {
        title: { en: 'Accessible name', ja: 'アクセシブルネーム' },
        rules: [
          {
            en: 'Always put the trigger in <code>&lt;Field label="…"&gt;</code> or pass <code>aria-label</code>. The placeholder and the selected value never become its name.',
            ja: 'トリガーは必ず <code>&lt;Field label="…"&gt;</code> の中に置くか、<code>aria-label</code> を渡す。プレースホルダーや選択中の値は名前にならない。',
          },
          {
            en: 'Give the search field a translated <code>placeholder</code> or <code>aria-label</code>. Without either, it is named “Search” in English.',
            ja: '検索欄には翻訳した <code>placeholder</code> か <code>aria-label</code> を渡す。どちらもないと、名前は英語の “Search” になる。',
          },
        ],
        example: 'combobox-label',
      },
      {
        title: { en: 'Choosing the control', ja: 'コントロールの選び方' },
        rules: [
          {
            en: 'Use Select when the options are few enough to scan at a glance. Use Combobox when there are too many to scan and the user needs to search them, such as countries or people.',
            ja: '選択肢がひと目で見渡せる数なら Select を使う。見渡せないほど多く、検索して選ぶもの（国や人など）には Combobox を使う。',
          },
          {
            en: 'The default match ignores case and full-width / half-width differences. Pass <code>filter={false}</code> and narrow the options yourself through <code>onSearchChange</code> when the server does the search.',
            ja: '標準の絞り込みは大文字と小文字、全角と半角の違いを区別しない。検索をサーバーで行うときは <code>filter={false}</code> を渡し、<code>onSearchChange</code> で受け取った文字で選択肢を絞り込む。',
          },
          {
            en: 'Always add <code>ComboboxEmpty</code>, so the panel says so when nothing matches.',
            ja: '一致する選択肢がないときに知らせられるよう、<code>ComboboxEmpty</code> を必ず置く。',
          },
          {
            en: 'To choose several values, use MultiSelect.',
            ja: '複数の値を選ぶときは MultiSelect を使う。',
          },
        ],
      },
    ],
  },
  datecalendar: {
    category: 'form',
    summary: {
      en: 'An always-visible month grid for picking one date. DateRangeCalendar picks a range.',
      ja: '常に表示される月のカレンダーで、日付をひとつ選ぶ。期間を選ぶときは DateRangeCalendar を使う。',
    },
    usage: `import { DateCalendar } from '@yasmro/schatten'

<DateCalendar defaultValue="2026-11-14" onValueChange={setDate} />`,
    examples: [
      {
        title: { en: 'Holidays: a color and a dot', ja: '祝日を色と点で示す' },
        lang: 'tsx',
        code: `const holidays: Partial<Record<DateValue, string>> = { '2026-11-03': 'Culture Day' }

<DateCalendar
  getDayInfo={(date) => {
    const name = holidays[date]
    return name ? { description: name, attributes: { 'data-holiday': true } } : undefined
  }}
/>`,
      },
      {
        title: { en: 'The holiday style', ja: '祝日のスタイル' },
        lang: 'css',
        code: `/* Outside @layer. Selected and unavailable days keep their own colors. */
.st-date-calendar__cell[data-holiday]:not([aria-selected='true'], [aria-disabled='true'], :hover) {
  color: var(--color-destructive-emphasis);
}
.st-date-calendar__cell[data-holiday] .st-date-calendar__day {
  position: relative;
}
/* A border, not a background, so forced colors keeps the dot. */
.st-date-calendar__cell[data-holiday] .st-date-calendar__day::before {
  content: '';
  position: absolute;
  inset: auto auto 2px calc(50% - 2px);
  border: 2px solid currentColor;
  border-radius: 50%;
}`,
      },
      {
        title: { en: 'Prices fetched by month', ja: '月ごとに料金を取得する' },
        lang: 'tsx',
        code: `const [days, setDays] = useState<Partial<Record<DateValue, { price: string; soldOut: boolean }>>>({})

<DateCalendar
  // Keep every month you have fetched: isDateDisabled answers from it.
  onVisibleMonthsChange={async (months) => {
    for (const month of months) {
      const fetched = await fetchDays(month)
      setDays((known) => ({ ...known, ...fetched }))
    }
  }}
  getDayInfo={(date) => ({
    description: days[date]?.price ?? '',
    content: days[date]?.price ?? '',
  })}
  isDateDisabled={(date) => days[date]?.soldOut === true}
/>`,
      },
      {
        title: { en: 'A larger cell for the content', ja: '内容に合わせてセルを大きくする' },
        lang: 'css',
        code: `:root {
  --st-date-calendar-cell-size: 2.5rem;
}`,
      },
    ],
    sections: [
      {
        title: { en: 'Choosing the control', ja: 'コントロールの選び方' },
        rules: [
          {
            en: 'Use DateCalendar when the calendar stays on the page, as on a booking page. In a form field, use DatePicker, which pairs a typed input with the calendar in a popover.',
            ja: '予約ページのように、カレンダーを常にページに出しておくときに DateCalendar を使う。フォームの入力欄には、入力欄とポップオーバーのカレンダーを組み合わせた DatePicker を使う。',
          },
          {
            en: 'Use DateRangeCalendar for a range. Its value is <code>{ from, to }</code>, not a date, so it is a separate component rather than a <code>mode</code> prop.',
            ja: '期間には DateRangeCalendar を使う。値が日付ではなく <code>{ from, to }</code> なので、<code>mode</code> のような prop ではなく別のコンポーネントになっている。',
          },
        ],
        example: 'datecalendar-form',
      },
      {
        title: { en: 'Values and language', ja: '値と言語' },
        rules: [
          {
            en: 'Values are <code>YYYY-MM-DD</code> strings, not <code>Date</code> objects, so a time zone cannot shift a date by one day. Convert with <code>toDate</code> / <code>toDateString</code> from <code>@yasmro/schatten/date</code>.',
            ja: '値は <code>Date</code> オブジェクトではなく <code>YYYY-MM-DD</code> の文字列で、タイムゾーンで日付が 1 日ずれることはない。変換には <code>@yasmro/schatten/date</code> の <code>toDate</code> / <code>toDateString</code> を使う。',
          },
          {
            en: 'When you set <code>locale</code>, pass <code>labels</code> in the same language. Otherwise a screen reader reads two languages.',
            ja: '<code>locale</code> を指定したら、<code>labels</code> も同じ言語で渡す。渡さないと、スクリーンリーダーが 2 つの言語を混ぜて読み上げる。',
          },
          {
            en: 'With server rendering, pass <code>today</code> or <code>defaultMonth</code>, so the server and the browser show the same first month.',
            ja: 'サーバーで描画するときは <code>today</code> か <code>defaultMonth</code> を渡す。これで、サーバーとブラウザで最初に表示する月がそろう。',
          },
        ],
      },
      {
        title: { en: 'Information on a day', ja: '日ごとの情報' },
        rules: [
          {
            en: '<code>getDayInfo</code> adds a description, content under the number and <code>data-*</code> attributes to single days. It runs on every render, so return data you already hold, and fetch in <code>onVisibleMonthsChange</code>. Both work in DateRangeCalendar too.',
            ja: '<code>getDayInfo</code> で、日ごとに説明、数字の下の内容、<code>data-*</code> 属性を足す。描画のたびに呼ばれるので、取得済みのデータから返し、取得は <code>onVisibleMonthsChange</code> で行う。どちらも DateRangeCalendar でも使える。',
          },
          {
            en: '<code>content</code> is one line, cut off where it does not fit, and is not read out. Write the same facts in <code>description</code>. The default cell is 2.25rem; for longer content, set <code>--st-date-calendar-cell-size</code> on the calendar or an ancestor.',
            ja: '<code>content</code> は1行で、入りきらない分は切れる。読み上げられないので、同じ内容を <code>description</code> にも書く。セルは既定で 2.25rem。長い内容を出すときは、<code>--st-date-calendar-cell-size</code> をカレンダーかその祖先に指定する。',
          },
          {
            en: 'Mark a holiday with something besides color, such as a dot. Color alone is lost in forced colors and to many color-blind readers.',
            ja: '祝日は、色のほかに点などの印でも示す。色だけでは、強制カラーの環境と、色の見え方が異なる多くの人に伝わらない。',
          },
          {
            en: 'If <code>isDateDisabled</code> answers from fetched data, keep a month’s data after it leaves the screen. Completing a range needs the answer for the start, and without <code>allowDisabledInRange</code> for every day in between.',
            ja: '<code>isDateDisabled</code> を取得したデータから答えるときは、月が画面から消えても、その月のデータを保持する。期間を確定するには開始日の答えが必要で、<code>allowDisabledInRange</code> を付けないときは、間の日の答えもすべて必要になる。',
          },
          {
            en: '<code>onVisibleMonthsChange</code> can report the same month more than once, so cache what you fetch.',
            ja: '<code>onVisibleMonthsChange</code> は同じ月を2回以上知らせることがあるので、取得した結果はキャッシュする。',
          },
        ],
      },
    ],
  },
  datepicker: {
    category: 'form',
    summary: {
      en: 'A date input with a calendar in a popover. The typed date and the picked day stay in sync. DateRangePicker takes a range.',
      ja: '日付の入力欄と、ポップオーバーのカレンダーを組み合わせたもの。入力欄に入力した日付と、カレンダーで選んだ日付は同期する。期間は DateRangePicker で選ぶ。',
    },
    usage: `import { DatePicker, Field } from '@yasmro/schatten'

<Field label="Due date">
  <DatePicker name="due" defaultValue="2026-11-14" />
</Field>`,
    examples: [
      {
        title: { en: 'Day info in the panel', ja: 'パネルの日ごとの情報' },
        lang: 'tsx',
        code: `<Field label="Stay">
  <DateRangePicker
    getDayInfo={getDayInfo}
    onVisibleMonthsChange={loadMonths}
    isDateDisabled={(date) => days[date]?.soldOut === true}
  />
</Field>`,
      },
      {
        title: { en: 'The cell size in the panel', ja: 'パネルのセルの大きさ' },
        lang: 'css',
        code: `/* The panel is rendered under <body>, so a wrapper of the picker does not reach it. */
.st-date-picker-panel {
  --st-date-calendar-cell-size: 2.5rem;
}`,
      },
    ],
    sections: [
      {
        title: { en: 'Label', ja: 'ラベル' },
        rules: [
          {
            en: 'Place the picker in a <code>Field</code>. The Field label names the input of DatePicker, and the group of DateRangePicker’s two inputs. Outside a Field, pass <code>aria-label</code>.',
            ja: '<code>Field</code> の中に置く。Field のラベルが、DatePicker では入力欄の名前に、DateRangePicker では 2 つの入力欄をまとめたグループの名前になる。Field の外では <code>aria-label</code> を渡す。',
          },
        ],
        example: 'datepicker-label',
      },
      {
        title: { en: 'Date and time', ja: '日付と時刻' },
        rules: [
          {
            en: 'Add <code>granularity="minute"</code> when the value needs a time. The value becomes a local <code>YYYY-MM-DDTHH:mm</code> with no time zone.',
            ja: '時刻も必要なときは <code>granularity="minute"</code> を付ける。値はタイムゾーンを持たないローカルの <code>YYYY-MM-DDTHH:mm</code> になる。',
          },
          {
            en: 'A string from an API or a form is not yet a date value. Check it with <code>isDateValue</code> / <code>isDateTimeValue</code> from <code>@yasmro/schatten/date</code> before passing it.',
            ja: 'API やフォームから受け取った文字列は、そのままでは日付の値として渡せない。<code>@yasmro/schatten/date</code> の <code>isDateValue</code> / <code>isDateTimeValue</code> で確かめてから渡す。',
          },
          {
            en: "<code>onValueChange</code> receives <code>''</code> while the input holds an unfinished or invalid date. Treat <code>''</code> as no value.",
            ja: "入力途中や無効な日付の間、<code>onValueChange</code> には <code>''</code> が渡る。<code>''</code> は値がないものとして扱う。",
          },
        ],
      },
      {
        title: { en: 'Information on a day', ja: '日ごとの情報' },
        rules: [
          {
            en: '<code>getDayInfo</code> and <code>onVisibleMonthsChange</code> work as on DateCalendar, in DatePicker and DateRangePicker. The months are reported each time the panel opens and when the month changes, so cache what you fetch.',
            ja: '<code>getDayInfo</code> と <code>onVisibleMonthsChange</code> は、DatePicker と DateRangePicker でも DateCalendar と同じように使える。月は、パネルを開くたびと、月が変わったときに知らされるので、取得した結果はキャッシュする。',
          },
          {
            en: 'The panel is rendered under <code>body</code>. Set <code>--st-date-calendar-cell-size</code> on <code>:root</code> or <code>.st-date-picker-panel</code>; on a wrapper of the picker it does not reach the panel.',
            ja: 'パネルは <code>body</code> の直下に描画される。<code>--st-date-calendar-cell-size</code> は <code>:root</code> か <code>.st-date-picker-panel</code> に指定する。ピッカーを囲む要素に指定しても、パネルには届かない。',
          },
          {
            en: 'If <code>isDateDisabled</code> answers from fetched data, keep it after the month leaves the panel. A range needs the answer for its start, and without <code>allowDisabledInRange</code> for every day in between.',
            ja: '<code>isDateDisabled</code> を取得したデータから答えるときは、月がパネルから消えてもデータを保持する。期間を確定するには開始日の答えが必要で、<code>allowDisabledInRange</code> を付けないときは、間の日の答えもすべて必要になる。',
          },
        ],
      },
      {
        title: { en: 'Without React', ja: 'React を使わない場合' },
        rules: [
          {
            en: 'DatePicker is lv2 and ships for React only. Without React, use <code>&lt;input type="date"&gt;</code>, or <code>&lt;input type="datetime-local"&gt;</code> for a time.',
            ja: 'DatePicker は lv2 で、React 専用。React を使わないときは <code>&lt;input type="date"&gt;</code> を使う。時刻も必要なら <code>&lt;input type="datetime-local"&gt;</code> を使う。',
          },
        ],
      },
    ],
  },
  dialog: {
    category: 'overlay',
    summary: {
      en: 'A modal window that blocks the page until the user finishes or dismisses a focused task.',
      ja: '作業を終えるか閉じるまで、ページを操作できなくするモーダルウィンドウ。',
    },
    usage: `import { Dialog } from '@yasmro/schatten'

<Dialog
  isOpen={isOpen}
  onOpenChange={setIsOpen}
  title="Delete project?"
  actionButton={{ label: 'Delete', onClick: remove }}
  cancelButton={{ label: 'Cancel' }}
/>`,
    sections: [
      {
        title: { en: 'When to use', ja: '使う場面' },
        rules: [
          {
            en: 'Use a Dialog when the user must decide before continuing. Use a Popover when the page should stay usable.',
            ja: '続ける前に判断が必要なときに Dialog を使う。ページを操作できる状態のままにしたいときは Popover を使う。',
          },
        ],
      },
      {
        title: { en: 'Buttons', ja: 'ボタン' },
        rules: [
          {
            en: '<code>actionButton</code> is required. Name it after the action (“Delete”), not “OK”.',
            ja: '<code>actionButton</code> は必須。「OK」ではなく「削除」のように、実行する操作の名前を付ける。',
          },
          {
            en: 'Use <code>subActionButton</code> for an alternative commit path such as “Save as draft”.',
            ja: '<code>subActionButton</code> は「下書き保存」のような、別の確定操作に使う。',
          },
          {
            en: 'Set <code>isLoading</code> during async work. The Dialog then disables the other buttons and blocks dismissal.',
            ja: '非同期処理の間は <code>isLoading</code> を設定する。他のボタンが無効になり、閉じる操作もできなくなる。',
          },
        ],
        example: 'dialog-action',
      },
    ],
  },
  dropdownmenu: {
    category: 'overlay',
    summary: {
      en: 'A list of actions opened from a trigger. Use it to fold away secondary actions.',
      ja: 'トリガーから開く操作の一覧。副次的な操作をまとめるときに使う。',
    },
    usage: `import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@yasmro/schatten'

<DropdownMenu>
  <DropdownMenuTrigger>
    <Button variant="secondary">Options</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Rename</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
    sections: [
      {
        title: { en: 'Menu or Select', ja: 'メニューか Select か' },
        rules: [
          {
            en: 'Use a DropdownMenu for actions. Use Select to choose a form value.',
            ja: '操作には DropdownMenu を使う。フォームの値を選ぶときは Select を使う。',
          },
        ],
      },
      {
        title: { en: 'Items', ja: '項目' },
        rules: [
          {
            en: 'Use <code>variant="destructive"</code> for delete and remove items.',
            ja: '削除や除去の項目には <code>variant="destructive"</code> を使う。',
          },
          {
            en: 'When an item’s children are not plain text, pass <code>textValue</code> so typeahead still matches.',
            ja: '項目の中身がプレーンテキストでないときは、キー入力で項目を探せるよう <code>textValue</code> を渡す。',
          },
        ],
        example: 'dropdownmenu-destructive',
      },
    ],
  },
  emptystate: {
    category: 'feedback',
    summary: {
      en: 'Shows that there is nothing here yet: an icon, a title, a description, and the next step.',
      ja: 'まだ何もないことを示す。アイコン、見出し、説明、次の操作を決まった配置で並べる。',
    },
    usage: `import { Button, EmptyState } from '@yasmro/schatten'
import { Inbox } from 'lucide-react'

<EmptyState
  icon={Inbox}
  title="No projects yet"
  description="Create a project to get started."
  action={<Button>New project</Button>}
/>`,
    sections: [
      {
        title: { en: 'Heading and size', ja: '見出しとサイズ' },
        rules: [
          {
            en: 'Set <code>headingLevel</code> to fit the page outline. It defaults to 2, and EmptyState does not guess it.',
            ja: '<code>headingLevel</code> はページの見出し構造に合わせて指定する。標準値は 2 で、EmptyState が自動で決めることはない。',
          },
          {
            en: 'Pick <code>size</code> by where it sits: <code>sm</code> in a card or a table body, <code>md</code> in a panel or a section, <code>lg</code> for a whole page.',
            ja: '<code>size</code> は置く場所で選ぶ。カードや表の本体には <code>sm</code>、パネルやセクションには <code>md</code>、ページ全体には <code>lg</code> を使う。',
          },
        ],
      },
      {
        title: { en: 'Content', ja: '内容' },
        rules: [
          {
            en: 'The icon is decorative and hidden from screen readers. Say what is empty in <code>title</code>.',
            ja: 'アイコンは装飾扱いで、スクリーンリーダーには読まれない。何がないのかは <code>title</code> に書く。',
          },
          {
            en: 'Put the step the user can take next in <code>action</code>, usually one Button.',
            ja: '次にできる操作を <code>action</code> に置く。ふつうは Button をひとつにする。',
          },
        ],
        example: 'emptystate-action',
      },
      {
        title: { en: 'Announcing a change', ja: '表示が変わったときの伝え方' },
        rules: [
          {
            en: 'When it appears at runtime, as when search results run out, wrap it in an element with <code>role="status"</code> that stays mounted. A status region mounted together with its content is usually not read out.',
            ja: '検索結果が 0 件になったときのように途中で現れるなら、<code>role="status"</code> を付けた要素で包み、その要素は表示したままにする。中身と一緒に現れた status 領域は、ふつう読み上げられない。',
          },
        ],
      },
      {
        title: { en: 'Without React', ja: 'React を使わない場合' },
        rules: [
          {
            en: 'EmptyState is lv2 and ships for React only. Without React, compose the <code>.st-icon</code> / <code>.st-text</code> / <code>.st-btn</code> classes directly.',
            ja: 'EmptyState は lv2 で、React 専用。React を使わないときは、<code>.st-icon</code> / <code>.st-text</code> / <code>.st-btn</code> のクラスを直接組み合わせる。',
          },
        ],
      },
    ],
  },
  field: {
    category: 'form',
    summary: {
      en: 'Wraps one form control with its label, description and error, and connects them for assistive technology.',
      ja: 'フォームのコントロールひとつにラベル・説明・エラーを付け、支援技術でも読み取れるよう関連付ける。',
    },
    usage: `import { Field, Input } from '@yasmro/schatten'

<Field label="Email" description="We only use this for sign-in." required>
  <Input type="email" />
</Field>`,
    sections: [
      {
        title: { en: 'Labels', ja: 'ラベル' },
        rules: [
          {
            en: 'Give every control a <code>label</code>. A placeholder disappears as soon as the user types, so it cannot replace one.',
            ja: 'すべてのコントロールに <code>label</code> を付ける。プレースホルダーは入力すると消えるので、ラベルの代わりにならない。',
          },
          {
            en: 'Put format hints in <code>description</code>.',
            ja: '入力形式の案内は <code>description</code> に書く。',
          },
        ],
        example: 'field-label',
      },
      {
        title: { en: 'Errors', ja: 'エラー' },
        rules: [
          {
            en: 'Set <code>error</code> with a message that says how to fix the value. Setting it also puts the control in its error state.',
            ja: '<code>error</code> には値の直し方が分かるメッセージを設定する。これでコントロールもエラー状態になる。',
          },
          {
            en: 'Set <code>isError</code> alone only when a message is shown elsewhere, such as on a parent FieldSet.',
            ja: '<code>isError</code> だけを設定するのは、親の FieldSet など別の場所にメッセージがある場合に限る。',
          },
        ],
        example: 'field-error',
      },
      {
        title: { en: 'Required and optional', ja: '必須と任意' },
        rules: [
          {
            en: 'With <code>required</code> alone, the label shows <code>*</code>. To say it in words, add <code>requiredLabel="Required"</code>: a red Badge replaces the <code>*</code>.',
            ja: '<code>required</code> だけなら、ラベルに <code>*</code> が付く。言葉で示すときは <code>requiredLabel="必須"</code> を足す。<code>*</code> の代わりに、赤い Badge が出る。',
          },
          {
            en: '<code>optionalLabel="Optional"</code> puts a neutral Badge on a Field without <code>required</code>.',
            ja: '<code>optionalLabel="任意"</code> を渡すと、<code>required</code> のない Field に無彩色の Badge が出る。',
          },
          {
            en: 'Within one form, mark either the required fields or the optional ones, whichever are fewer. When you mark the optional ones, set <code>required</code> on the required controls themselves: on the Field, it would add the <code>*</code>.',
            ja: '1つのフォームでは、必須と任意のうち数の少ないほうだけに印を付ける。任意に印を付けるときは、必須の <code>required</code> を Field ではなくコントロールに付ける。Field に付けると <code>*</code> が出るためだ。',
          },
          {
            en: 'With the per-component CSS, load <code>css/badge</code> as well as <code>css/field</code>. The two Badges are styled by it.',
            ja: 'コンポーネント別の CSS を読み込むときは、<code>css/field</code> に加えて <code>css/badge</code> も読み込む。2つの Badge の見た目は <code>css/badge</code> にある。',
          },
        ],
      },
    ],
  },
  fieldset: {
    category: 'form',
    summary: {
      en: 'Groups related fields under one legend, and can share disabled and error states among them.',
      ja: '関連するフィールドをひとつの legend でまとめ、無効状態やエラー状態を共有する。',
    },
    usage: `import { Field, FieldSet, Input } from '@yasmro/schatten'

<FieldSet legend="Name" direction="row">
  <Field label="First name" flexGrow={1}><Input /></Field>
  <Field label="Last name" flexGrow={1}><Input /></Field>
</FieldSet>`,
    sections: [
      {
        title: { en: 'Grouping', ja: 'グループ化' },
        rules: [
          {
            en: 'Set <code>legend</code> when the fields form one question, such as an address. Omit it for layout-only grouping.',
            ja: '住所のように、ひとつの設問を構成するフィールドには <code>legend</code> を付ける。レイアウトだけが目的なら省く。',
          },
          {
            en: 'Use the group-level <code>error</code> for a problem that belongs to no single field.',
            ja: '特定のフィールドに属さない問題は、グループの <code>error</code> で伝える。',
          },
          {
            en: 'With <code>direction="row"</code>, set <code>wrap</code> so the fields still fit on narrow screens.',
            ja: '狭い画面でも収まるよう、<code>direction="row"</code> では <code>wrap</code> も指定する。',
          },
        ],
        example: 'fieldset-legend',
      },
    ],
  },
  flex: {
    category: 'layout',
    summary: {
      en: 'A flex container whose direction, gap, alignment and wrapping are props.',
      ja: '方向・間隔・揃え・折り返しを props で決める flex の入れ物。',
    },
    usage: `import { Button, Flex } from '@yasmro/schatten'

<Flex direction="column" gap={4}>
  <Button>Save</Button>
  <Button variant="secondary">Cancel</Button>
</Flex>`,
    sections: [
      {
        title: { en: 'Direction and gap', ja: '方向と間隔' },
        rules: [
          {
            en: '<code>direction</code> is <code>row</code> or <code>column</code>. There is no reverse value: it would split the visual order from the DOM and focus order (WCAG 1.3.2, 2.4.3).',
            ja: '<code>direction</code> は <code>row</code> か <code>column</code>。逆向きの値はない。見た目の順序と、DOM とフォーカスの順序が分かれてしまうためである（WCAG 1.3.2、2.4.3）。',
          },
          {
            en: '<code>gap</code> takes a spacing step: 0, 1, 2, 3, 4, 6, 8, 12 or 16. Do not put margins on the children.',
            ja: '<code>gap</code> には、0・1・2・3・4・6・8・12・16 の段階を渡す。子に margin は付けない。',
          },
          {
            en: '<code>wrap</code> lets the children go onto the next line when the width runs out. <code>inline</code> renders <code>inline-flex</code>.',
            ja: '<code>wrap</code> を付けると、幅が足りないときに子が次の行へ移る。<code>inline</code> を付けると <code>inline-flex</code> で描画する。',
          },
        ],
      },
      {
        title: { en: 'Alignment', ja: '揃え' },
        rules: [
          {
            en: '<code>align</code> is the cross-axis alignment, CSS <code>align-items</code>, not <code>text-align</code>. It takes <code>start</code>, <code>center</code>, <code>end</code>, <code>stretch</code> or <code>baseline</code>.',
            ja: '<code>align</code> は交差軸の揃えで、CSS の <code>align-items</code> にあたる。<code>text-align</code> ではない。<code>start</code>・<code>center</code>・<code>end</code>・<code>stretch</code>・<code>baseline</code> を渡せる。',
          },
          {
            en: '<code>justify</code> is the main-axis distribution, CSS <code>justify-content</code>. It takes <code>start</code>, <code>center</code>, <code>end</code> or <code>between</code>.',
            ja: '<code>justify</code> は主軸の配置で、CSS の <code>justify-content</code> にあたる。<code>start</code>・<code>center</code>・<code>end</code>・<code>between</code> を渡せる。',
          },
          {
            en: 'There is no prop for <code>order</code>, <code>asChild</code> or a breakpoint. For those, write your own CSS.',
            ja: '<code>order</code>・<code>asChild</code>・ブレークポイントの props はない。必要なときは、自分の CSS で書く。',
          },
        ],
      },
      {
        title: { en: 'Element and semantics', ja: '要素と意味' },
        rules: [
          {
            en: '<code>as</code> takes <code>div</code>, <code>span</code>, <code>section</code>, <code>article</code>, <code>aside</code>, <code>nav</code>, <code>ul</code> or <code>ol</code>. To give another element the same look, put the class from <code>flexVariants()</code> on it.',
            ja: '<code>as</code> には <code>div</code>・<code>span</code>・<code>section</code>・<code>article</code>・<code>aside</code>・<code>nav</code>・<code>ul</code>・<code>ol</code> を指定できる。ほかの要素に同じ見た目を付けるときは、その要素に <code>flexVariants()</code> が返すクラスを付ける。',
          },
          {
            en: 'With <code>as="ul"</code> or <code>as="ol"</code>, pass <code>role="list"</code> yourself, and make every child an <code>&lt;li&gt;</code>. The preflight removes <code>list-style</code>, and Safari (VoiceOver) then drops the list semantics.',
            ja: '<code>as="ul"</code> や <code>as="ol"</code> にするときは、<code>role="list"</code> を自分で渡し、子はすべて <code>&lt;li&gt;</code> にする。preflight が <code>list-style</code> を外すので、Safari（VoiceOver）では一覧の意味が消える。',
          },
          {
            en: '<code>as="section"</code> is a landmark only when it has <code>aria-label</code> or <code>aria-labelledby</code>. <code>as="nav"</code> needs an <code>aria-label</code> when the page has more than one navigation.',
            ja: '<code>as="section"</code> は、<code>aria-label</code> か <code>aria-labelledby</code> があるときだけランドマークになる。<code>as="nav"</code> は、ページにナビゲーションが複数あるとき <code>aria-label</code> が要る。',
          },
        ],
      },
    ],
  },
  grid: {
    category: 'layout',
    summary: {
      en: 'A grid container whose columns, gap and alignment are props.',
      ja: '列・間隔・揃えを props で決める grid の入れ物。',
    },
    usage: `import { Card, Grid } from '@yasmro/schatten'

<Grid autoFit="md" gap={4}>
  <Card>…</Card>
  <Card>…</Card>
</Grid>`,
    sections: [
      {
        title: { en: 'Columns', ja: '列' },
        rules: [
          {
            en: '<code>columns</code> is a fixed number of equal columns: 1, 2, 3, 4, 6 or 12. For another number, write <code>style={{ gridTemplateColumns }}</code>.',
            ja: '<code>columns</code> は同じ幅の列の数で、1・2・3・4・6・12 のどれか。ほかの数にするときは、<code>style={{ gridTemplateColumns }}</code> を自分で書く。',
          },
          {
            en: '<code>autoFit</code> fits as many columns as the container allows, each at least <code>sm</code> 12rem, <code>md</code> 16rem, <code>lg</code> 20rem or <code>xl</code> 28rem wide, and stretches them to fill the row. The grid reflows as its container resizes, with no breakpoint.',
            ja: '<code>autoFit</code> は、入れ物に収まる数だけ列を並べ、行いっぱいに広げる。列の最小の幅は <code>sm</code> が 12rem、<code>md</code> が 16rem、<code>lg</code> が 20rem、<code>xl</code> が 28rem。ブレークポイントなしで、入れ物の幅に合わせて列の数が変わる。',
          },
          {
            en: '<code>autoFit</code> wins over <code>columns</code>. With few items, the columns grow to fill the row.',
            ja: '<code>autoFit</code> は <code>columns</code> より優先する。要素が少ないときは、列が広がって行を埋める。',
          },
        ],
      },
      {
        title: { en: 'Gap and alignment', ja: '間隔と揃え' },
        rules: [
          {
            en: '<code>gap</code> takes a spacing step: 0, 1, 2, 3, 4, 6, 8, 12 or 16, for rows and columns alike.',
            ja: '<code>gap</code> には、0・1・2・3・4・6・8・12・16 の段階を渡す。行の間隔にも列の間隔にも使われる。',
          },
          {
            en: '<code>align</code> is how an item sits in its cell, CSS <code>align-items</code>, not <code>text-align</code>. It takes <code>start</code>, <code>center</code>, <code>end</code> or <code>stretch</code>.',
            ja: '<code>align</code> は要素がセルの中のどこに寄るかで、CSS の <code>align-items</code> にあたる。<code>text-align</code> ではない。<code>start</code>・<code>center</code>・<code>end</code>・<code>stretch</code> を渡せる。',
          },
        ],
      },
      {
        title: { en: 'Element and semantics', ja: '要素と意味' },
        rules: [
          {
            en: '<code>as</code> takes <code>div</code>, <code>span</code>, <code>section</code>, <code>article</code>, <code>aside</code>, <code>nav</code>, <code>ul</code> or <code>ol</code>. To give another element the same look, put the class from <code>gridVariants()</code> on it.',
            ja: '<code>as</code> には <code>div</code>・<code>span</code>・<code>section</code>・<code>article</code>・<code>aside</code>・<code>nav</code>・<code>ul</code>・<code>ol</code> を指定できる。ほかの要素に同じ見た目を付けるときは、その要素に <code>gridVariants()</code> が返すクラスを付ける。',
          },
          {
            en: 'With <code>as="ul"</code> or <code>as="ol"</code>, pass <code>role="list"</code> yourself, and make every child an <code>&lt;li&gt;</code>. The preflight removes <code>list-style</code>, and Safari (VoiceOver) then drops the list semantics.',
            ja: '<code>as="ul"</code> や <code>as="ol"</code> にするときは、<code>role="list"</code> を自分で渡し、子はすべて <code>&lt;li&gt;</code> にする。preflight が <code>list-style</code> を外すので、Safari（VoiceOver）では一覧の意味が消える。',
          },
          {
            en: '<code>as="section"</code> is a landmark only when it has <code>aria-label</code> or <code>aria-labelledby</code>. <code>as="nav"</code> needs an <code>aria-label</code> when the page has more than one navigation.',
            ja: '<code>as="section"</code> は、<code>aria-label</code> か <code>aria-labelledby</code> があるときだけランドマークになる。<code>as="nav"</code> は、ページにナビゲーションが複数あるとき <code>aria-label</code> が要る。',
          },
        ],
      },
    ],
  },
  icon: {
    category: 'display',
    summary: {
      en: 'Renders a lucide-react icon with Schatten’s sizes and colors.',
      ja: 'lucide-react のアイコンを、Schatten のサイズと色で描画する。',
    },
    usage: `import { Icon } from '@yasmro/schatten'
import { Search } from 'lucide-react'

<Icon icon={Search} size="md" />`,
    sections: [
      {
        title: { en: 'Meaning', ja: '意味の伝え方' },
        rules: [
          {
            en: 'An Icon is decorative by default and hidden from assistive technology. When it carries meaning on its own, give it an <code>aria-label</code>.',
            ja: 'Icon は標準で装飾扱いになり、支援技術からは隠れる。アイコン単体で意味を伝えるときは <code>aria-label</code> を指定する。',
          },
          {
            en: 'An Icon is not interactive. For a clickable icon, use <code>&lt;Button icon={…} /&gt;</code>.',
            ja: 'Icon は操作できない。クリックできるアイコンには <code>&lt;Button icon={…} /&gt;</code> を使う。',
          },
          {
            en: 'Use the same <code>color</code> as the adjacent Text; the two share one vocabulary.',
            ja: '隣の Text と同じ <code>color</code> を指定する。Icon と Text で指定できる値は共通している。',
          },
        ],
        example: 'icon-color',
      },
    ],
  },
  input: {
    category: 'form',
    summary: {
      en: 'A single-line text input.',
      ja: '1 行のテキスト入力。',
    },
    usage: `import { Field, Input } from '@yasmro/schatten'

<Field label="Price">
  <Input type="number" textRight="JPY" />
</Field>`,
    sections: [
      {
        title: { en: 'Use', ja: '使い方' },
        rules: [
          {
            en: 'Place Input inside a Field so it gets a label, and so errors and disabled state reach it.',
            ja: 'Input は Field の中に置く。ラベルが付き、エラーと無効状態も伝わるようになる。',
          },
          {
            en: 'Use <code>textLeft</code> / <code>textRight</code> for units. Each takes priority over the icon on the same side.',
            ja: '単位には <code>textLeft</code> / <code>textRight</code> を使う。同じ側にアイコンがあれば、テキストが優先される。',
          },
          {
            en: 'Use Textarea when the expected text runs to several lines.',
            ja: '複数行の入力が想定されるときは Textarea を使う。',
          },
        ],
        example: 'input-unit',
      },
    ],
  },
  multiselect: {
    category: 'form',
    summary: {
      en: 'Chooses several values from a given list. The chosen values are shown as Tags in the field.',
      ja: '決まった一覧から複数の値を選ぶ。選んだ値は入力欄の中に Tag で並ぶ。',
    },
    usage: `import {
  Field,
  MultiSelect,
  MultiSelectContent,
  MultiSelectEmpty,
  MultiSelectItem,
  MultiSelectList,
  MultiSelectTrigger,
} from '@yasmro/schatten'

<Field label="Countries">
  <MultiSelect name="countries">
    <MultiSelectTrigger placeholder="Choose" searchable clearable />
    <MultiSelectContent>
      <MultiSelectList>
        <MultiSelectItem value="jp">Japan</MultiSelectItem>
      </MultiSelectList>
      <MultiSelectEmpty>No matching country.</MultiSelectEmpty>
    </MultiSelectContent>
  </MultiSelect>
</Field>`,
    sections: [
      {
        title: { en: 'MultiSelect or TagsInput', ja: 'MultiSelect と TagsInput の使い分け' },
        rules: [
          {
            en: 'Use MultiSelect when the reader chooses from a list you give, such as countries or members.',
            ja: '国やメンバーのように、用意した一覧から選んでもらうときは MultiSelect を使う。',
          },
          {
            en: 'Use TagsInput when the reader types words that no list can hold in advance, such as keywords.',
            ja: 'キーワードのように、前もって一覧にできない言葉を自由に入力してもらうときは TagsInput を使う。',
          },
          {
            en: 'For a single value, use Select or Combobox.',
            ja: '選ぶ値が 1つなら、Select か Combobox を使う。',
          },
        ],
      },
      {
        title: { en: 'Name and options', ja: '名前と選択肢' },
        rules: [
          {
            en: 'Put it in <code>&lt;Field label="…"&gt;</code> or pass <code>aria-label</code> to MultiSelectTrigger. The placeholder is not its name.',
            ja: '<code>&lt;Field label="…"&gt;</code> の中に置くか、MultiSelectTrigger に <code>aria-label</code> を渡す。プレースホルダーは名前にならない。',
          },
          {
            en: '<code>searchable</code> lets the reader type to narrow the list, and <code>clearable</code> adds a button that removes every value. Both are off by default.',
            ja: '<code>searchable</code> は入力した文字で一覧を絞り込めるようにし、<code>clearable</code> はすべての値を外すボタンを足す。標準はどちらも無効。',
          },
          {
            en: '<code>max</code> limits how many values can be chosen. At the limit, the other options cannot be chosen.',
            ja: '<code>max</code> は選べる数の上限。上限に達すると、ほかの項目は選べなくなる。',
          },
          {
            en: 'Give each item its own <code>value</code>. A selected tag shows the item’s text, also in HTML rendered on the server. When a MultiSelectItem is created inside a component of your own, or written in a React Server Component, the tag shows the <code>value</code> until hydration ends.',
            ja: '項目の <code>value</code> は重複させない。選択済みのタグには、サーバーで描画した HTML でも項目の文字が出る。ただし、MultiSelectItem を独自コンポーネントの中で作る場合と、React Server Component に書く場合は、ハイドレーションが終わるまで <code>value</code> が出る。',
          },
        ],
      },
      {
        title: { en: 'Forms and CSS', ja: 'フォームと CSS' },
        rules: [
          {
            en: 'With <code>name</code>, each value is submitted as its own entry, read with <code>FormData.getAll(name)</code>. <code>required</code> on MultiSelect blocks submission while nothing is chosen; <code>required</code> on Field does not.',
            ja: '<code>name</code> を渡すと、値が 1つずつ送信され、<code>FormData.getAll(name)</code> で受け取れる。MultiSelect の <code>required</code> は、何も選んでいない間の送信を止める。Field の <code>required</code> は止めない。',
          },
          {
            en: 'When you load the per-component CSS, import <code>css/tag</code> with <code>css/multiselect</code>. The values are drawn with Tag.',
            ja: 'コンポーネントごとの CSS を読み込むときは、<code>css/multiselect</code> と一緒に <code>css/tag</code> も読み込む。値の表示に Tag を使うためである。',
          },
        ],
      },
    ],
  },
  pageheader: {
    category: 'navigation',
    summary: {
      en: 'The top of a page: an optional breadcrumb, a title with its description, and the page’s actions in a fixed layout.',
      ja: 'ページの先頭に置く。パンくずリスト、タイトルと説明、ページの操作を、決まった配置で並べる。',
    },
    usage: `import { Button, PageHeader } from '@yasmro/schatten'

<PageHeader
  breadcrumb={<Breadcrumb aria-label="Breadcrumb">…</Breadcrumb>}
  title="Settings"
  description="Manage the members and notifications of this project."
  actions={<Button>Save</Button>}
/>`,
    sections: [
      {
        title: { en: 'Title and size', ja: 'タイトルとサイズ' },
        rules: [
          {
            en: '<code>headingLevel</code> defaults to 1, the page’s one <code>h1</code>. Set it to fit the outline when the header sits inside a panel.',
            ja: '<code>headingLevel</code> の標準値は 1 で、ページに 1 つの <code>h1</code> になる。パネルの中に置くときは、見出し構造に合わせて指定する。',
          },
          {
            en: 'Pick <code>size</code> by where it sits: <code>sm</code> in a panel or a drawer, <code>md</code> on an ordinary page, <code>lg</code> on a landing or a top-level section page.',
            ja: '<code>size</code> は置く場所で選ぶ。パネルやドロワーには <code>sm</code>、ふつうのページには <code>md</code>、ランディングや最上位のセクションのページには <code>lg</code> を使う。',
          },
        ],
      },
      {
        title: { en: 'Breadcrumb and actions', ja: 'パンくずリストとアクション' },
        rules: [
          {
            en: 'Pass a <code>Breadcrumb</code> to <code>breadcrumb</code>. It is placed before the title in the DOM, so the reading order matches the visual order.',
            ja: '<code>breadcrumb</code> には <code>Breadcrumb</code> を渡す。DOM でもタイトルの前に置かれるので、読み上げの順序と見た目の順序が一致する。',
          },
          {
            en: 'Put the page’s actions in <code>actions</code>: one or more Buttons, several wrapped in a fragment. Keep to one primary Button. On a narrow screen, the row moves below the title.',
            ja: 'ページの操作は <code>actions</code> に置く。Button を 1 つ以上渡し、複数なら Fragment で包む。primary の Button は 1 つにする。幅が狭い画面では、タイトルの下に移る。',
          },
        ],
      },
      {
        title: { en: 'Landmarks and styling', ja: 'ランドマークと見た目' },
        rules: [
          {
            en: 'PageHeader renders no <code>&lt;header&gt;</code> and has no role. Wrap it in <code>&lt;header&gt;</code> or <code>&lt;main&gt;</code> yourself when it should be a landmark.',
            ja: 'PageHeader は <code>&lt;header&gt;</code> を描画せず、role も持たない。ランドマークにしたいときは、<code>&lt;header&gt;</code> や <code>&lt;main&gt;</code> で包む。',
          },
          {
            en: 'It sets no background and no border. Add a divider with <code>className</code> when the page wants one.',
            ja: '背景と罫線は付かない。区切りの線が必要なときは、<code>className</code> で足す。',
          },
          {
            en: '<code>description</code> is rendered inside a <code>&lt;p&gt;</code>, so pass inline content only.',
            ja: '<code>description</code> は <code>&lt;p&gt;</code> の中に描画するので、インライン要素だけを渡す。',
          },
        ],
      },
      {
        title: { en: 'Without React', ja: 'React を使わない場合' },
        rules: [
          {
            en: 'PageHeader is lv2 and ships for React only. Without React, compose the <code>.st-text</code> / <code>.st-btn</code> classes directly.',
            ja: 'PageHeader は lv2 で、React 専用。React を使わないときは、<code>.st-text</code> / <code>.st-btn</code> のクラスを直接組み合わせる。',
          },
        ],
      },
    ],
  },
  popover: {
    category: 'overlay',
    summary: {
      en: 'A click-triggered panel anchored to an element. The rest of the page stays usable.',
      ja: 'クリックで開き、要素に紐づいて表示されるパネル。開いている間もページは操作できる。',
    },
    usage: `import { Button, Popover, PopoverContent, PopoverTrigger } from '@yasmro/schatten'

<Popover>
  <PopoverTrigger>
    <Button variant="secondary">Filters</Button>
  </PopoverTrigger>
  <PopoverContent>…</PopoverContent>
</Popover>`,
    sections: [
      {
        title: { en: 'Choosing the overlay', ja: 'オーバーレイの選び方' },
        rules: [
          {
            en: 'Use a Popover for interactive content such as filters. Use a Tooltip for short text with no controls.',
            ja: 'フィルターのように操作を含む内容には Popover を使う。操作を含まない短い補足には Tooltip を使う。',
          },
          {
            en: 'Use a Dialog when the user must finish the task before continuing.',
            ja: '作業を終えるまで先に進ませたくないときは Dialog を使う。',
          },
        ],
      },
    ],
  },
  progress: {
    category: 'feedback',
    summary: {
      en: 'A bar that shows how far a task has got, built on the native progress element.',
      ja: '作業がどこまで進んだかを示すバー。ブラウザ標準の progress 要素を土台にしている。',
    },
    usage: `import { Progress } from '@yasmro/schatten'

<Progress aria-label="Upload" value={60} />`,
    sections: [
      {
        title: { en: 'Name', ja: '名前' },
        rules: [
          {
            en: 'Name it with <code>aria-label</code>, <code>aria-labelledby</code> or a <code>&lt;label htmlFor&gt;</code>. A native <code>&lt;progress&gt;</code> with no name is not reported by axe, so the check is yours. In development, Progress warns once when it has no name.',
            ja: '<code>aria-label</code>・<code>aria-labelledby</code>・<code>&lt;label htmlFor&gt;</code> のどれかで名前を付ける。名前のない <code>&lt;progress&gt;</code> は axe が報告しないので、確かめるのは使う側になる。開発時に名前がないと、Progress は一度だけ警告を出す。',
          },
        ],
      },
      {
        title: { en: 'Value', ja: '値' },
        rules: [
          {
            en: 'Pass <code>value</code> from 0 to <code>max</code>. <code>max</code> is 100 by default. A value outside the range is clamped, and a value that is not finite is treated as indeterminate. Both warn in development.',
            ja: '<code>value</code> には 0 から <code>max</code> までの数を渡す。<code>max</code> の標準値は 100。範囲の外の値は範囲に収め、有限でない値は不確定として扱う。どちらも開発時に警告を出す。',
          },
          {
            en: 'Leave <code>value</code> out, or pass <code>null</code>, when the amount is unknown. The bar moves until the work finishes. Under <code>prefers-reduced-motion: reduce</code>, it pulses in place instead of sliding.',
            ja: '進み具合が分からないときは、<code>value</code> を省くか <code>null</code> を渡す。作業が終わるまでバーが動き続ける。<code>prefers-reduced-motion: reduce</code> の環境では、バーは流れずその場で明滅する。',
          },
          {
            en: 'The default announcement is a percentage, “60%”. To read steps, pass <code>aria-valuetext</code>, such as “3 of 5 steps”, with <code>max</code>.',
            ja: '読み上げは標準では「60%」のような割合になる。段階として読ませるときは、<code>max</code> と一緒に <code>aria-valuetext</code>（「5 段階のうち 3」など）を渡す。',
          },
        ],
      },
      {
        title: { en: 'Text and announcements', ja: '文字と通知' },
        rules: [
          {
            en: 'Progress shows no text. For a visible “60%”, put a <code>&lt;label&gt;</code> or a Text beside it.',
            ja: 'Progress は文字を表示しない。「60%」と見せたいときは、隣に <code>&lt;label&gt;</code> か Text を置く。',
          },
          {
            en: 'It does not announce changes. For a completion message, keep a <code>role="status"</code> region mounted.',
            ja: '値の変化は通知しない。完了を知らせるときは、<code>role="status"</code> の領域を残したまま表示を書き換える。',
          },
          {
            en: 'The track is a faint tint, so at <code>value={0}</code> the bar’s full length is hard to see. Put a label beside it where that matters.',
            ja: 'トラックは薄い色なので、<code>value={0}</code> のときはバーの全長が見えにくい。見えないと困るときは、隣にラベルを置く。',
          },
        ],
      },
    ],
  },
  radio: {
    category: 'form',
    summary: {
      en: 'Chooses exactly one option from a short list where every option stays visible.',
      ja: '選択肢をすべて見せたまま、短い一覧からひとつを選ぶ。',
    },
    usage: `import { Field, Radio, RadioGroup } from '@yasmro/schatten'

<Field label="Plan">
  <RadioGroup defaultValue="free">
    <Radio value="free" label="Free" />
    <Radio value="pro" label="Pro" />
  </RadioGroup>
</Field>`,
    sections: [
      {
        title: { en: 'Choosing the control', ja: 'コントロールの選び方' },
        rules: [
          {
            en: 'Use Select instead when the list is long and showing every option would take too much room.',
            ja: '選択肢が多く、すべて表示すると場所を取りすぎるときは Select を使う。',
          },
          {
            en: 'Set <code>size</code>, <code>isError</code> and <code>disabled</code> on <code>RadioGroup</code> so they apply to every item.',
            ja: '<code>size</code> / <code>isError</code> / <code>disabled</code> は <code>RadioGroup</code> に設定する。全項目に適用される。',
          },
        ],
        example: 'radio-many',
      },
    ],
  },
  select: {
    category: 'form',
    summary: {
      en: 'Chooses one value from a list that opens on demand.',
      ja: '開いた一覧から値をひとつ選ぶ。',
    },
    usage: `import { Field, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@yasmro/schatten'

<Field label="Country">
  <Select>
    <SelectTrigger>
      <SelectValue placeholder="Choose" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="jp">Japan</SelectItem>
    </SelectContent>
  </Select>
</Field>`,
    sections: [
      {
        title: { en: 'Accessible name', ja: 'アクセシブルネーム' },
        rules: [
          {
            en: 'Always put the trigger in <code>&lt;Field label="…"&gt;</code> or pass <code>aria-label</code>. The placeholder and the selected value never become its name.',
            ja: 'トリガーは必ず <code>&lt;Field label="…"&gt;</code> の中に置くか、<code>aria-label</code> を渡す。プレースホルダーや選択中の値は名前にならない。',
          },
        ],
        example: 'select-label',
      },
      {
        title: { en: 'Choosing the control', ja: 'コントロールの選び方' },
        rules: [
          {
            en: 'Use Radio when the options are few enough to show all at once.',
            ja: '選択肢が少なく、すべて表示できるときは Radio を使う。',
          },
          {
            en: 'Use DropdownMenu when the items are actions rather than values.',
            ja: '項目が値ではなく操作のときは DropdownMenu を使う。',
          },
          {
            en: 'To choose several values, use MultiSelect.',
            ja: '複数の値を選ぶときは MultiSelect を使う。',
          },
        ],
      },
    ],
  },
  separator: {
    category: 'display',
    summary: {
      en: 'A thin line between groups of content.',
      ja: '内容のまとまりを区切る細い線。',
    },
    usage: `import { Separator } from '@yasmro/schatten'

<Separator />`,
    sections: [
      {
        title: { en: 'Semantics', ja: 'セマンティクス' },
        rules: [
          {
            en: 'By default it is decorative and hidden from assistive technology.',
            ja: '標準では装飾扱いで、支援技術からは隠れる。',
          },
          {
            en: 'Set <code>decorative={false}</code> when the line marks a real boundary between sections. It is then exposed with <code>role="separator"</code>.',
            ja: '線が内容の区切りそのものを示すときは <code>decorative={false}</code> にする。支援技術には <code>role="separator"</code> として伝わる。',
          },
          {
            en: 'To divide cells of equal weight inside one frame, use CellGroup. It draws the dividers itself.',
            ja: '1つの枠の中で同じ重みの区画を区切るときは CellGroup を使う。仕切り線は CellGroup が引く。',
          },
        ],
      },
    ],
  },
  sidebar: {
    category: 'navigation',
    summary: {
      en: 'A vertical list of links for moving between pages, with optional groups.',
      ja: 'ページの間を移動するリンクを縦に並べる。グループに分けることもできる。',
    },
    usage: `import { Sidebar, SidebarGroup, SidebarItem, SidebarLink } from '@yasmro/schatten'

<Sidebar aria-label="Docs">
  <SidebarGroup label="Settings">
    <SidebarItem>
      <SidebarLink href="/profile" aria-current="page" label="Profile" />
    </SidebarItem>
    <SidebarItem>
      <SidebarLink href="/billing" label="Billing" />
    </SidebarItem>
  </SidebarGroup>
</Sidebar>`,
    sections: [
      {
        title: { en: 'Links', ja: 'リンク' },
        rules: [
          {
            en: 'Set <code>aria-current="page"</code> on the link to the current page. The same attribute draws the current-page style.',
            ja: '現在のページへのリンクに <code>aria-current="page"</code> を付ける。現在のページを示す見た目もこの属性で付く。',
          },
          {
            en: 'Show a number with <code>notificationCount</code>, or only that something is new with <code>hasDot</code> and <code>dotLabel</code>. A link takes one of the two.',
            ja: '件数は <code>notificationCount</code> で示す。新しいものがあることだけを示すなら、<code>hasDot</code> と <code>dotLabel</code> を使う。1つのリンクに使えるのは、どちらか一方。',
          },
          {
            en: 'Pass <code>formatCount</code> to change the count’s text, such as <code>99+</code> or <code>1,024</code>. What it returns is both the visible text and part of the link’s name (“Inbox 99+”), so a voice-control user can say what they see (WCAG 2.5.3). Put the real number in <code>countLabel</code> when it matters.',
            ja: '件数の文字を <code>99+</code> や <code>1,024</code> の形にするときは、<code>formatCount</code> を渡す。返した文字列が、見た目とリンクの名前（「Inbox 99+」）の両方になるので、音声操作の利用者は見えている文字をそのまま言える（WCAG 2.5.3）。実際の数を読ませたいときは、<code>countLabel</code> に書く。',
          },
          {
            en: '<code>formatCount</code> cannot be combined with <code>hasDot</code>. Sidebar embeds no locale, so it does not group digits on its own. An exception thrown inside the function stops rendering, so keep the function total.',
            ja: '<code>formatCount</code> は <code>hasDot</code> と組み合わせられない。Sidebar はロケールを持たないので、桁区切りは自動では付かない。関数の中で例外を投げると描画が止まるので、どんな数でも値を返す関数にする。',
          },
          {
            en: 'To use your router’s link, put it in <code>SidebarItem</code> and give it the class from <code>sidebarLinkVariants()</code> in <code>@yasmro/schatten/variants</code>.',
            ja: 'ルーターのリンクを使うときは、<code>SidebarItem</code> の中に置き、<code>@yasmro/schatten/variants</code> の <code>sidebarLinkVariants()</code> が返すクラスを付ける。',
          },
        ],
        example: 'sidebar-current',
      },
      {
        title: { en: 'Placement', ja: '配置' },
        rules: [
          {
            en: 'Sidebar sets no width, height or position. Place it in a column of your layout and size that column.',
            ja: 'Sidebar は幅・高さ・位置を持たない。レイアウトの中の枠に置き、その枠の大きさを決める。',
          },
          {
            en: 'It does not collapse or turn into a drawer. On narrow screens, hide it and offer another way to the same pages.',
            ja: '折りたたみやドロワーへの切り替えはない。狭い画面では非表示にし、同じページへ移動できる別の手段を用意する。',
          },
        ],
      },
    ],
  },
  skeleton: {
    category: 'feedback',
    summary: {
      en: 'A shimmering placeholder that holds the shape of content while it loads.',
      ja: '読み込み中の内容の形を示すプレースホルダー。',
    },
    usage: `import { Skeleton } from '@yasmro/schatten'

<div role="status" aria-busy="true">
  <Skeleton className="h-4 w-48" />
</div>`,
    sections: [
      {
        title: { en: 'Loading state', ja: '読み込み中の表現' },
        rules: [
          {
            en: 'A Skeleton is hidden from assistive technology. Announce loading on the container with <code>role="status"</code> and <code>aria-busy="true"</code>.',
            ja: 'Skeleton は支援技術からは隠れる。読み込み中であることは、親要素に <code>role="status"</code> と <code>aria-busy="true"</code> を付けて伝える。',
          },
          {
            en: 'Use a Skeleton when the shape of the result is known. Use a Spinner otherwise.',
            ja: '結果の形が分かっているときは Skeleton、分からないときは Spinner を使う。',
          },
        ],
        example: 'skeleton-shape',
      },
    ],
  },
  spinner: {
    category: 'feedback',
    summary: {
      en: 'An animated indicator for work in progress.',
      ja: '処理中であることを示すアニメーション。',
    },
    usage: `import { Spinner } from '@yasmro/schatten'

<Spinner label="Loading results" />`,
    sections: [
      {
        title: { en: 'Use', ja: '使い方' },
        rules: [
          {
            en: 'Set <code>label</code> to say what is loading. It is read by screen readers and defaults to “Loading”.',
            ja: '<code>label</code> には読み込んでいる対象を書く。スクリーンリーダーが読み上げる文言で、標準値は「Loading」。',
          },
          {
            en: 'Under <code>prefers-reduced-motion: reduce</code>, the Spinner stops rotating and scaling and pulses its opacity slowly. No setting is needed.',
            ja: '<code>prefers-reduced-motion: reduce</code> の環境では、回転と拡大縮小をやめ、不透明度だけがゆっくり変わる明滅になる。設定は要らない。',
          },
          {
            en: 'Use <code>variant="inverted"</code> on a saturated surface.',
            ja: '彩度の高い面の上では <code>variant="inverted"</code> を使う。',
          },
          {
            en: 'For a Button, use its <code>isLoading</code> instead of placing a Spinner beside it.',
            ja: 'Button の処理中は、隣に Spinner を置かず <code>isLoading</code> を使う。',
          },
        ],
        example: 'spinner-button',
      },
    ],
  },
  switch: {
    category: 'form',
    summary: {
      en: 'Turns a single setting on or off.',
      ja: 'ひとつの設定をオン・オフする。',
    },
    usage: `import { Switch } from '@yasmro/schatten'

<Switch label="Notifications" />`,
    sections: [
      {
        title: { en: 'Choosing the control', ja: 'コントロールの選び方' },
        rules: [
          {
            en: 'Use a Switch when the change applies immediately. Use a Checkbox when it applies on submit.',
            ja: '切り替えた時点で反映される設定には Switch を使う。送信時に反映されるものには Checkbox を使う。',
          },
          {
            en: 'Name the setting in <code>label</code>, and keep the label the same in both states.',
            ja: '<code>label</code> には設定の名前を書き、オンでもオフでも文言を変えない。',
          },
        ],
        example: 'switch-label',
      },
    ],
  },
  table: {
    category: 'display',
    summary: {
      en: 'A semantic table for tabular data. It provides the look only: no sorting, filtering or pagination.',
      ja: '表形式のデータを示すセマンティックなテーブル。見た目のみを提供し、並べ替え・絞り込み・ページ送りの機能は持たない。',
    },
    usage: `import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@yasmro/schatten'

<Table>
  <TableCaption>Invoices</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead scope="col">Number</TableHead>
      <TableHead scope="col" align="end">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>INV-001</TableCell>
      <TableCell align="end">¥12,000</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
    sections: [
      {
        title: { en: 'Accessible structure', ja: 'アクセシブルな構造' },
        rules: [
          {
            en: 'Name the table with <code>TableCaption</code>.',
            ja: 'テーブルの名前は <code>TableCaption</code> で示す。',
          },
          {
            en: 'Pass <code>scope="col"</code> or <code>scope="row"</code> to <code>TableHead</code>. Table does not set it for you.',
            ja: '<code>TableHead</code> に <code>scope="col"</code> または <code>scope="row"</code> を渡す。Table は自動では設定しない。',
          },
          {
            en: 'For a few counts or label and value pairs with no column headings, use CellGroup.',
            ja: '列の見出しがない少数の件数や、ラベルと値の組は CellGroup で示す。',
          },
        ],
      },
      {
        title: { en: 'Alignment', ja: '揃え方' },
        rules: [
          {
            en: 'Align numbers to the end, in the head and the cells alike, so digits line up for comparison.',
            ja: '数値は見出しもセルも末尾に揃える。桁が揃うので比較しやすい。',
          },
        ],
        example: 'table-align',
      },
      {
        title: { en: 'Interactive rows', ja: '操作できる行' },
        rules: [
          {
            en: '<code>hoverable</code> and <code>selected</code> change only the look. If a row is interactive, add a real button or link to it.',
            ja: '<code>hoverable</code> と <code>selected</code> は見た目だけを変える。行を操作できるようにするなら、ボタンやリンクを実際に置く。',
          },
        ],
      },
    ],
  },
  tabs: {
    category: 'navigation',
    summary: {
      en: 'Switches between panels of related content on the same page.',
      ja: '同じページの中で、関連する内容のパネルを切り替える。',
    },
    usage: `import { Tabs, TabsContent, TabsList, TabsTrigger } from '@yasmro/schatten'

<Tabs defaultValue="account">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="billing">Billing</TabsTrigger>
  </TabsList>
  <TabsContent value="account">…</TabsContent>
  <TabsContent value="billing">…</TabsContent>
</Tabs>`,
    sections: [
      {
        title: { en: 'Use', ja: '使い方' },
        rules: [
          {
            en: 'Use Tabs for content at the same level that is not compared side by side. Do not use them to move between pages.',
            ja: 'Tabs は同じ階層の内容で、並べて比較しないものに使う。ページ間の移動には使わない。',
          },
          {
            en: 'Use <code>activationMode="manual"</code> when switching a panel is slow, so arrow keys do not load the panel of each tab they pass.',
            ja: 'パネルの切り替えに時間がかかるときは <code>activationMode="manual"</code> にする。矢印キーでフォーカスが通り過ぎただけのタブを、読み込まずに済む。',
          },
        ],
        example: 'tabs-navigation',
      },
    ],
  },
  tag: {
    category: 'display',
    summary: {
      en: 'A small label for a value the user adds and removes, such as a filter or a keyword.',
      ja: '絞り込みの条件やキーワードのように、利用者が足したり外したりする値を示す小さなラベル。',
    },
    usage: `import { Tag } from '@yasmro/schatten'

<Tag onRemove={() => remove('design')}>Design</Tag>`,
    sections: [
      {
        title: { en: 'Tag or Badge', ja: 'Tag と Badge の使い分け' },
        rules: [
          {
            en: 'Use Tag for a value the user added and can take away. Its corners are square, and it has only a border.',
            ja: '利用者が足し、外せる値には Tag を使う。角は直角で、枠線だけで描かれる。',
          },
          {
            en: 'Use Badge for a state the system reports, such as “Active” or “Failed”. It is a pill with a fill.',
            ja: '「有効」「失敗」のようにシステムが示す状態には Badge を使う。丸い形で、塗りがある。',
          },
          {
            en: 'A Tag has no tone, so do not colour it by state. A Tag is not an action either; use Button for one.',
            ja: 'Tag にはトーンがないので、状態の色を付けない。操作でもないので、操作には Button を使う。',
          },
        ],
        example: 'tag-or-badge',
      },
      {
        title: { en: 'Removing', ja: '削除' },
        rules: [
          {
            en: 'The remove button appears only when <code>onRemove</code> is given. Tag does not hold the list, so remove the value from your own state.',
            ja: '削除ボタンは <code>onRemove</code> を渡したときだけ付く。Tag は一覧を持たないので、値は自分の状態から取り除く。',
          },
          {
            en: 'After a removal, move focus yourself, for example to the next tag’s remove button. The pressed button leaves the page with its tag.',
            ja: '削除のあとは、次のタグの削除ボタンなどに自分でフォーカスを移す。押したボタンはタグと一緒に消える。',
          },
          {
            en: 'The button is named “Remove” followed by the tag’s text. In another language, pass the whole name as <code>removeLabel</code>.',
            ja: '削除ボタンの名前は、「Remove」にタグの文字を続けたものになる。日本語のページでは、<code>removeLabel</code> で名前の全体を渡す。',
          },
        ],
      },
    ],
  },
  tagsinput: {
    category: 'form',
    summary: {
      en: 'One field where typed words become Tags.',
      ja: '入力した言葉が Tag になって並ぶ入力欄。',
    },
    usage: `import { Field, TagsInput } from '@yasmro/schatten'

<Field label="Keywords">
  <TagsInput name="keywords" defaultValue={['design']} />
</Field>`,
    sections: [
      {
        title: { en: 'TagsInput or MultiSelect', ja: 'TagsInput と MultiSelect の使い分け' },
        rules: [
          {
            en: 'Use TagsInput when the reader types words freely, such as keywords or email addresses.',
            ja: 'キーワードやメールアドレスのように、言葉を自由に入力してもらうときは TagsInput を使う。',
          },
          {
            en: 'Use MultiSelect when the values must come from a list you give.',
            ja: '用意した一覧の中から選んでもらうときは MultiSelect を使う。',
          },
        ],
      },
      {
        title: { en: 'Adding and refusing', ja: '追加と拒否' },
        rules: [
          {
            en: "Enter or a delimiter turns the text into a tag. <code>delimiters</code> is <code>[',']</code> by default. Pasted text is split on them, on new lines and on tabs.",
            ja: "Enter か区切り文字で、入力中の文字がタグになる。<code>delimiters</code> の標準は <code>[',']</code>。貼り付けた文字は、区切り文字・改行・タブで分割される。",
          },
          {
            en: 'Leaving the field adds the text too. Pass <code>addOnBlur={false}</code> to stop that.',
            ja: '入力欄からフォーカスが外れたときも追加される。追加したくないときは <code>addOnBlur={false}</code> を渡す。',
          },
          {
            en: 'Duplicates are refused unless <code>allowDuplicates</code> is set. <code>maxTags</code> limits the number, and <code>validate</code> refuses a word by returning <code>false</code>.',
            ja: '同じタグは、<code>allowDuplicates</code> を渡さない限り追加されない。<code>maxTags</code> は数の上限で、<code>validate</code> が <code>false</code> を返した言葉も追加されない。',
          },
          {
            en: 'A refused word stays in the input, and nothing on screen says why. Use <code>onReject</code> to show the reason, for example as the <code>error</code> of the Field.',
            ja: '追加されなかった言葉は入力欄に残るが、理由は画面に表示されない。<code>onReject</code> で理由を受け取り、Field の <code>error</code> などで表示する。',
          },
          {
            en: 'A word left in the input is tried again, and <code>onReject</code> called again, on Enter, when the field loses focus, and when another delimiter is typed. Words refused from a paste are joined by the first delimiter.',
            ja: '残った言葉は、Enter を押したとき、入力欄からフォーカスが外れたとき、区切り文字をもう一度入力したときに、追加を再び試みる。そのたびに <code>onReject</code> も呼ばれる。貼り付けで複数を拒否した場合は、先頭の区切り文字でつないで残す。',
          },
        ],
      },
      {
        title: { en: 'Forms and CSS', ja: 'フォームと CSS' },
        rules: [
          {
            en: 'With <code>name</code>, each tag is submitted as its own entry, read with <code>FormData.getAll(name)</code>. Text still being typed is not submitted.',
            ja: '<code>name</code> を渡すと、タグが 1つずつ送信され、<code>FormData.getAll(name)</code> で受け取れる。入力中の文字は送信されない。',
          },
          {
            en: '<code>ref</code> and the other attributes go to the <code>&lt;input&gt;</code>, and <code>className</code> goes to the field around it.',
            ja: '<code>ref</code> などの属性は <code>&lt;input&gt;</code> に付き、<code>className</code> は外側の枠に付く。',
          },
          {
            en: 'When you load the per-component CSS, import <code>css/tag</code> with <code>css/tagsinput</code>. The values are drawn with Tag.',
            ja: 'コンポーネントごとの CSS を読み込むときは、<code>css/tagsinput</code> と一緒に <code>css/tag</code> も読み込む。値の表示に Tag を使うためである。',
          },
        ],
      },
    ],
  },
  text: {
    category: 'display',
    summary: {
      en: 'All typography: paragraphs, labels and headings, on the type tokens.',
      ja: '本文・ラベル・見出しなど、すべての文字組みをタイポグラフィトークンで扱う。',
    },
    usage: `import { Text } from '@yasmro/schatten'

<Text as="h2" variant="heading" size="lg">Billing</Text>`,
    sections: [
      {
        title: { en: 'Role and element', ja: '役割と要素' },
        rules: [
          {
            en: '<code>variant</code> and <code>size</code> set the look; <code>as</code> sets the element. Choose <code>as</code> from the document outline, not from the visual size.',
            ja: '見た目は <code>variant</code> と <code>size</code>、要素は <code>as</code> で決める。<code>as</code> は文字の大きさではなく文書構造で選ぶ。',
          },
          {
            en: 'Use <code>color</code> for hierarchy: <code>default</code>, <code>muted</code>, <code>subtle</code>, from most to least prominent.',
            ja: '情報の階層は <code>color</code> で示す。目立つ順に <code>default</code> / <code>muted</code> / <code>subtle</code>。',
          },
          {
            en: '<code>family="serif"</code> suits long-form and display copy. You must load the serif webfonts yourself.',
            ja: '<code>family="serif"</code> は長文や見出し向け。serif の Web フォントは利用側で読み込む。',
          },
          {
            en: 'For an identifier or a file name inside a sentence, use Code.',
            ja: '文の中の識別子やファイル名には Code を使う。',
          },
        ],
        example: 'text-color',
      },
    ],
  },
  textarea: {
    category: 'form',
    summary: {
      en: 'A multi-line text input.',
      ja: '複数行のテキスト入力。',
    },
    usage: `import { Field, Textarea } from '@yasmro/schatten'

<Field label="Message">
  <Textarea rows={4} />
</Field>`,
    sections: [
      {
        title: { en: 'Use', ja: '使い方' },
        rules: [
          {
            en: 'Place Textarea inside a Field so it gets a label, and so errors and disabled state reach it.',
            ja: 'Textarea は Field の中に置く。ラベルが付き、エラーと無効状態も伝わるようになる。',
          },
          {
            en: 'Set <code>rows</code> near the length you expect, so the size of the box suggests how much to write.',
            ja: '<code>rows</code> は想定する分量に近い値にする。入力欄の大きさが書く量の目安になる。',
          },
        ],
        example: 'textarea-rows',
      },
    ],
  },
  toast: {
    category: 'feedback',
    summary: {
      en: 'A short message that overlays the page and dismisses itself.',
      ja: 'ページに重ねて表示され、自動で消える短いメッセージ。',
    },
    usage: `import { Button, Toaster, toast } from '@yasmro/schatten'

<Toaster />
<Button onClick={() => toast({ variant: 'success', title: 'Saved' })}>Save</Button>`,
    sections: [
      {
        title: { en: 'When to use', ja: '使う場面' },
        rules: [
          {
            en: 'Use a Toast to report the result of an action. It closes after 5 seconds by default, so anything the user must read belongs in a Callout or a Dialog.',
            ja: 'Toast は操作の結果を伝えるのに使う。標準で 5 秒後に閉じるので、必ず読んでほしい内容は Callout や Dialog にする。',
          },
          {
            en: 'Render <code>&lt;Toaster /&gt;</code> once at the app root.',
            ja: '<code>&lt;Toaster /&gt;</code> はアプリのルートに 1 度だけ置く。',
          },
          {
            en: 'A bar on the bottom edge shows the time left before the toast closes. Turn it off with <code>&lt;Toaster showTimer={false}&gt;</code>.',
            ja: '下端のバーは、自動で閉じるまでの残り時間を示す。表示しないときは <code>&lt;Toaster showTimer={false}&gt;</code> とする。',
          },
          {
            en: "The close button is read as “Close”. In an app in another language, pass <code>closeLabel</code>, as in <code>toast({ title: '保存しました', closeLabel: '閉じる' })</code>.",
            ja: "閉じるボタンは「Close」と読み上げられる。日本語のアプリでは <code>toast({ title: '保存しました', closeLabel: '閉じる' })</code> のように、<code>closeLabel</code> を渡す。",
          },
        ],
      },
      {
        title: { en: 'Async work', ja: '非同期処理' },
        rules: [
          {
            en: 'Use <code>toast.promise</code> to show loading, then success or error, from one promise.',
            ja: '<code>toast.promise</code> を使うと、ひとつの Promise から読み込み中、成功、失敗を順に表示できる。',
          },
          {
            en: 'A <code>toast.loading</code> toast does not dismiss itself. Always switch it to the result with the returned handle’s <code>update()</code>, or close it with <code>dismiss()</code>.',
            ja: '<code>toast.loading</code> は自動では閉じない。必ず、返されるハンドルの <code>update()</code> で結果の表示に切り替えるか、<code>dismiss()</code> で閉じる。',
          },
        ],
      },
    ],
  },
  tooltip: {
    category: 'overlay',
    summary: {
      en: 'A short text hint shown on hover or keyboard focus.',
      ja: 'ホバーやキーボードフォーカスで表示される短い補足テキスト。',
    },
    usage: `import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@yasmro/schatten'

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger>
      <Button variant="secondary">Export</Button>
    </TooltipTrigger>
    <TooltipContent>Download as CSV</TooltipContent>
  </Tooltip>
</TooltipProvider>`,
    sections: [
      {
        title: { en: 'Content', ja: '内容' },
        rules: [
          {
            en: 'Keep it to short text. Use a Popover when the content needs a link or a control.',
            ja: '短いテキストにとどめる。リンクや操作が必要なら Popover を使う。',
          },
          {
            en: 'Do not put required information in a Tooltip. On a touch screen there is no hover to reveal it.',
            ja: 'タッチ操作の画面ではホバーできず表示されないので、必須の情報は Tooltip に入れない。',
          },
        ],
        example: 'tooltip-short',
      },
    ],
  },
}
