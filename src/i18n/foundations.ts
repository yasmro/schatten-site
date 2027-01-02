// Foundations copy: one entry per page, en + ja side by side. Strings marked
// Html carry inline markup and are injected with `set:html` — authored
// constants, never user input.
//
// The text restates the library's token docs (`src/docs/*.stories.tsx` in
// yasmro/schatten). Token names and values are not typed here: they are read
// from the installed package (src/lib/library.mjs). The exception is `colorGroups`,
// which pairs each semantic color with its role; a color the package ships
// without an entry fails the build, as does a reference to a primitive the
// primitive page does not show.
import type { Localized } from './guides'

const l = (en: string, ja: string): Localized => ({ en, ja })

export const foundationPages = [
  {
    slug: 'color',
    title: l('Color', '色'),
    summary: l(
      'Primitive, Theme and Semantic: three layers, and how colors flow through them.',
      'Primitive、Theme、Semantic の 3 層と、色の流れ。',
    ),
    lead: l(
      'Colors come in three layers. Primitive holds the raw values, Theme holds the ramp a seasonal theme swaps, and Semantic names each color by its use. Components use Semantic and Theme, never Primitive.',
      '色は 3 層でできている。Primitive は生の値を、Theme は季節テーマで差し替わる階調を持ち、Semantic は用途で色に名前を付ける。コンポーネントは Semantic と Theme を使い、Primitive は直接使わない。',
    ),
  },
  {
    slug: 'typography',
    title: l('Typography', 'タイポグラフィ'),
    summary: l(
      'Font families, the type scale, and the size and leading tokens.',
      '書体、タイプスケール、サイズと行送りのトークン。',
    ),
    lead: l(
      'Each role (Heading, Body, Label) bundles font size, line height and weight into one <code>.st-text</code> class. Apply it through <code>Text</code>, so text is styled the same way everywhere.',
      'Heading / Body / Label の各ロールは、サイズ・行送り・ウェイトをひとつの <code>.st-text</code> クラスにまとめている。<code>Text</code> を通して使えば、文字組みがどこでも揃う。',
    ),
  },
  {
    slug: 'iconography',
    title: l('Iconography', 'アイコン'),
    summary: l(
      'Lucide icons in three sizes, in the same colors as text.',
      'Lucide のアイコン。サイズは3種類で、色は文字と同じものを使う。',
    ),
    lead: l(
      'Schatten uses the icons of Lucide, from the <code>lucide-react</code> package. Draw them through <code>Icon</code>, which sets the size, the color and the accessibility attributes.',
      'Schatten は <code>lucide-react</code> パッケージにある Lucide のアイコンを使う。<code>Icon</code> を通して描くと、サイズ・色・アクセシビリティの属性が揃う。',
    ),
  },
  {
    slug: 'spacing',
    title: l('Spacing', '余白'),
    summary: l(
      'The 4px-based scale, and which steps to use inside and between components.',
      '4px 基準の尺度と、コンポーネントの内側・外側で使う段階。',
    ),
    lead: l(
      'The scale is built on a 4px base. Use it instead of arbitrary pixel values, so every layout lands on the same rhythm.',
      '余白の尺度は 4px を基準にしている。任意の px 値の代わりにこの尺度を使えば、どのレイアウトでも余白が揃う。',
    ),
  },
  {
    slug: 'radius',
    title: l('Radius', '角丸'),
    summary: l(
      'The radius scale, and the names by surface type.',
      '角丸の尺度と、面の種類ごとの名前。',
    ),
    lead: l(
      'Pick a radius by what the surface is, not by an absolute corner size. In components, use a semantic token rather than a raw step.',
      '角丸は絶対的な大きさではなく、面の種類で選ぶ。コンポーネントでは primitive の段階ではなくセマンティックトークンを使う。',
    ),
  },
  {
    slug: 'elevation',
    title: l('Elevation', 'エレベーション'),
    summary: l(
      'The shadow scale, and the names by surface type.',
      '影の尺度と、面の種類ごとの名前。',
    ),
    lead: l(
      'Pick a shadow by what the surface is, not by how deep it should look. Every shadow is a translucent black, and the same value is used in light and dark mode.',
      '影は見た目の深さではなく、面の種類で選ぶ。影はすべて半透明の黒で、ライトでもダークでも同じ値を使う。',
    ),
  },
  {
    slug: 'backdrop',
    title: l('Backdrop', '装飾背景'),
    summary: l(
      'A CSS-only mesh gradient with grain, in four variants, for large sections.',
      '大きな区画に敷く、粒状のノイズ入りのグラデーション。濃さと配色は 4 種類。',
    ),
    lead: l(
      'The class <code>st-backdrop</code> paints a soft mesh gradient with fine grain behind an element. It is CSS only, with no image files or JavaScript. Of the components, only Backdrop uses it. Use it behind large sections such as a hero or a sign-in screen, not as the surface of a Card or Popover.',
      'クラス <code>st-backdrop</code> を付けると、要素の背面に、粒状のノイズを重ねた柔らかいグラデーションが敷かれる。CSS だけで描き、画像ファイルも JavaScript も要らない。このクラスを使うコンポーネントは Backdrop だけである。ヒーローやログイン画面のような大きな区画の背景に使い、Card や Popover の面には使わない。',
    ),
  },
  {
    slug: 'motion',
    title: l('Motion', 'モーション'),
    summary: l(
      'The duration scale, the names by intent, and when not to animate.',
      '時間の尺度、用途別の名前、動きを入れない場面。',
    ),
    lead: l(
      'Enter and exit motion takes its timing from a three-step duration scale and two easing curves. Pick a token by what the motion is for, not by a millisecond count.',
      'Enter と Exit の動きは 3 段階の時間の尺度と 2 つのイージングから取る。ミリ秒の数値ではなく動きの目的でトークンを選ぶ。',
    ),
  },
  {
    slug: 'z-index',
    title: l('Z-index', '重なり順'),
    summary: l(
      'The order overlay layers paint in, and the band reserved for them.',
      'オーバーレイの描画順と、そのために予約された範囲。',
    ),
    lead: l(
      'Schatten reserves the <code>0–100</code> z-index band for its overlay layers, so a Tooltip opened inside a Dialog always paints in front of it. Z-index says what paints in front; a shadow only says how raised a surface looks.',
      'Schatten は z-index の <code>0–100</code> をオーバーレイ用に予約している。Dialog の中で開いた Tooltip が必ず手前に描かれるのはこのためだ。z-index はどちらが手前かを決め、影は高さの見え方を示すだけである。',
    ),
  },
] as const

export type FoundationSlug = (typeof foundationPages)[number]['slug']

export const foundationsIndex = {
  metaDescription: l(
    'Schatten foundations — color, typography, iconography, spacing, radius, elevation, backdrop, motion and z-index.',
    'Schatten のファンデーション: 色、タイポグラフィ、アイコン、余白、角丸、エレベーション、装飾背景、モーション、重なり順。',
  ),
  title: l('Foundations', 'ファンデーション'),
  lead: l(
    'The public design tokens every component is built on, and how to use them. Tokens are generated at build time from the published package.',
    'すべてのコンポーネントが使う公開デザイントークンと、その使い方。トークンの一覧は、ビルド時に npm パッケージから生成している。',
  ),
  back: l('All foundations', 'ファンデーション一覧'),
  designMd: {
    title: l('DESIGN.md for AI agents', 'AI エージェント向けの DESIGN.md'),
    body: l(
      "The npm package @yasmro/schatten ships DESIGN.md: Schatten's tokens and the rules for building with them, written in the DESIGN.md format Google published. Give it to an AI agent in a project that uses Schatten, to tell it to build UI from the public tokens and components. After install it is at node_modules/@yasmro/schatten/DESIGN.md, and this site serves the same file at /DESIGN.md.",
      'npm パッケージ @yasmro/schatten には DESIGN.md が入っている。Schatten のトークンと組み方の決まりを、Google が公開した DESIGN.md の形式で書いたファイルだ。Schatten を使うプロジェクトで AI エージェントに読ませると、公開トークンとコンポーネントで UI を組むよう伝えられる。インストールすると node_modules/@yasmro/schatten/DESIGN.md に置かれ、このサイトの /DESIGN.md でも同じファイルを読める。',
    ),
    link: l('Open DESIGN.md', 'DESIGN.md を開く'),
  },
}

// ---- Color ----------------------------------------------------------------

export interface ColorToken {
  name: string
  role: Localized
}

export interface ColorGroup {
  title: Localized
  note?: Localized
  tokens: readonly ColorToken[]
}

const stateTokens = (name: string, label: Localized): ColorToken[] => [
  { name, role: l(`${label.en} base color`, `${label.ja}の基本色`) },
  { name: `${name}-hover`, role: l(`Hover state for ${label.en}`, `${label.ja}のホバー状態`) },
  { name: `${name}-foreground`, role: l('Text on the base color', '基本色の上の文字') },
  { name: `${name}-subtle`, role: l('Faint tinted background', '淡い色付きの背景') },
  {
    name: `${name}-emphasis`,
    role: l(
      'Readable colored text on subtle or light surfaces',
      'subtle や明るい面の上で読める、色の付いた文字',
    ),
  },
]

export const colorGroups: readonly ColorGroup[] = [
  {
    title: l('Surfaces & foreground', '面と前景'),
    tokens: [
      { name: 'background', role: l('Page background', 'ページの背景') },
      { name: 'surface', role: l('Card and container surfaces', 'カードやコンテナの面') },
      { name: 'surface-hover', role: l('Hover state for surfaces', '面のホバー状態') },
      { name: 'foreground', role: l('Primary text', '主要な文字') },
      {
        name: 'foreground-muted',
        role: l(
          'Secondary and helper text. Meets AA for small text (≥ 4.5:1)',
          '補助的な文字。小さな文字でも AA を満たす(4.5:1 以上)',
        ),
      },
      {
        name: 'foreground-subtle',
        role: l(
          'Tertiary text, for large or incidental text only (AA large text, 3:1)',
          '三番目に目立つ文字。大きな文字や付随的な文字に限る(AA の大きな文字の基準 3:1)',
        ),
      },
    ],
  },
  {
    title: l('Inverted foreground', '反転した前景'),
    note: l(
      'For text on saturated or dark containers, such as a solid Toast or Callout. Mirrors the foreground hierarchy.',
      'solid の Toast や Callout など、彩度の高い面や暗い面の上の文字に使う。前景と同じ階層を持つ。',
    ),
    tokens: [
      {
        name: 'inverted-foreground',
        role: l('Primary text on a saturated surface', '彩度の高い面の上の主要な文字'),
      },
      {
        name: 'inverted-foreground-muted',
        role: l('Secondary text on a saturated surface', '彩度の高い面の上の補助的な文字'),
      },
      {
        name: 'inverted-foreground-subtle',
        role: l('Tertiary text on a saturated surface', '彩度の高い面の上で三番目に目立つ文字'),
      },
    ],
  },
  {
    title: l('Solid', 'Solid'),
    note: l(
      'For filled components. These tokens consume rungs of the Theme scale, so a seasonal theme recolors them.',
      '塗りのコンポーネントに使う。Theme の階調を参照しているので、季節テーマを適用すると色が変わる。',
    ),
    tokens: [
      {
        name: 'solid',
        role: l(
          'Filled component background, such as a primary Button',
          '塗りのコンポーネントの背景。primary の Button など',
        ),
      },
      {
        name: 'solid-hover',
        role: l('Hover state for filled components', '塗りのコンポーネントのホバー状態'),
      },
      {
        name: 'solid-foreground',
        role: l('Text on filled components', '塗りのコンポーネントの上の文字'),
      },
      {
        name: 'solid-foreground-hover',
        role: l(
          'Text on filled components, on hover',
          'ホバー時の、塗りのコンポーネントの上の文字',
        ),
      },
    ],
  },
  {
    title: l('Brand', 'ブランド'),
    note: l(
      'The two brand colors. Unlike state tokens, these name the color itself (朱 vermillion, 藍 indigo) rather than a meaning. Use them for deliberate brand emphasis.',
      'ふたつのブランドカラー。状態トークンと違い、意味ではなく色そのもの(朱、藍)を名前にしている。意図してブランドを強調するときに使う。',
    ),
    tokens: [
      { name: 'vermillion', role: l('Brand color: 朱 vermillion', 'ブランドカラー: 朱') },
      { name: 'vermillion-foreground', role: l('Text on vermillion', '朱の上の文字') },
      { name: 'indigo', role: l('Brand color: 藍 indigo', 'ブランドカラー: 藍') },
      { name: 'indigo-foreground', role: l('Text on indigo', '藍の上の文字') },
    ],
  },
  {
    title: l('Border & ring', 'ボーダーとリング'),
    tokens: [
      { name: 'border', role: l('Default border for dividers', '区切り線に使う標準のボーダー') },
      {
        name: 'border-strong',
        role: l(
          'Strong border, such as a secondary Button',
          '強いボーダー。secondary の Button など',
        ),
      },
      { name: 'ring', role: l('Focus ring', 'フォーカスリング') },
      {
        name: 'ring-offset',
        role: l(
          'Gap between a control and its focus ring',
          'コントロールとフォーカスリングの間の余白',
        ),
      },
    ],
  },
  {
    title: l('Destructive', 'Destructive'),
    note: l(
      'For destructive actions. Shares the red primitive with error, but the meaning differs.',
      '破壊的な操作に使う。error と同じ red の primitive を使うが、意味は別である。',
    ),
    tokens: stateTokens('destructive', l('destructive', 'destructive ')),
  },
  {
    title: l('Error', 'Error'),
    note: l('Form validation and error notifications.', 'フォームの検証とエラーの通知に使う。'),
    tokens: stateTokens('error', l('error', 'error ')),
  },
  {
    title: l('Success', 'Success'),
    tokens: stateTokens('success', l('success', 'success ')),
  },
  {
    title: l('Warning', 'Warning'),
    tokens: stateTokens('warning', l('warning', 'warning ')),
  },
  {
    title: l('Info', 'Info'),
    note: l(
      'Informational notifications. References blue directly, so a theme that retunes the Theme scale does not affect it.',
      '情報の通知に使う。blue を直接参照しているので、テーマが Theme の階調を変えても影響を受けない。',
    ),
    tokens: stateTokens('info', l('info', 'info ')),
  },
  {
    title: l('Non-interactive states', '操作できない状態'),
    note: l(
      'For controls that cannot be used (disabled) or only display a value (readOnly). There is no hover slot.',
      '使えないコントロール(disabled)や、値を表示するだけのコントロール(readOnly)に使う。hover はない。',
    ),
    tokens: [
      {
        name: 'surface-disabled',
        role: l('Background of disabled controls: cool and muted', 'disabled の背景。寒色で控えめ'),
      },
      {
        name: 'foreground-disabled',
        role: l('Text and icons of disabled controls', 'disabled の文字とアイコン'),
      },
      { name: 'border-disabled', role: l('Border of disabled controls', 'disabled のボーダー') },
      {
        name: 'surface-readonly',
        role: l('Background of readOnly controls: warm and static', 'readOnly の背景。暖色で静的'),
      },
      { name: 'border-readonly', role: l('Border of readOnly controls', 'readOnly のボーダー') },
    ],
  },
]

export const colorStates = ['destructive', 'error', 'success', 'warning', 'info'] as const

export const inkAndPaper: readonly ColorToken[] = [
  { name: 'ink-black', role: l('Darkest ink', '最も濃い墨') },
  { name: 'ink-dark', role: l('Secondary ink', '二番目に濃い墨') },
  { name: 'ink-medium', role: l('Medium ink', '中間の墨') },
  { name: 'ink-faint', role: l('Faint ink', '淡い墨') },
  { name: 'ink-light', role: l('Light ink', '薄い墨') },
  {
    name: 'ink-subtle',
    role: l('Faintest ink. Too light for AA text', '最も薄い墨。文字には薄すぎて AA を満たさない'),
  },
  { name: 'paper-white', role: l('Lightest paper', '最も明るい紙') },
  { name: 'paper-warm', role: l('Warm paper', '暖かみのある紙') },
  { name: 'paper-cream', role: l('Cream paper', 'クリーム色の紙') },
]

export const inkAndPaperInverted: readonly ColorToken[] = [
  { name: 'ink-black-inverted', role: l('Strongest ink on dark paper', '暗い紙の上で最も強い墨') },
  { name: 'ink-dark-inverted', role: l('Second ink on dark paper', '暗い紙の上で二番目に強い墨') },
  { name: 'ink-medium-inverted', role: l('Medium ink on dark paper', '暗い紙の上の中間の墨') },
  { name: 'ink-light-inverted', role: l('Light ink on dark paper', '暗い紙の上の薄い墨') },
  { name: 'ink-subtle-inverted', role: l('Faintest ink on dark paper', '暗い紙の上で最も薄い墨') },
  { name: 'paper-white-inverted', role: l('Dark paper for surfaces', '面に使う暗い紙') },
  { name: 'paper-warm-inverted', role: l('Dark paper for the page', 'ページに使う暗い紙') },
  { name: 'paper-cream-inverted', role: l('Lightest dark paper', '暗い紙の中で最も明るい色') },
]

/** Primitive scales in display order. Their steps come from the package. */
export const colorScales: readonly { name: string; title: Localized; note?: Localized }[] = [
  {
    name: 'gray',
    title: l('Gray', 'Gray'),
    note: l(
      'Neutral scale defined in OKLCH for perceptually uniform steps.',
      'OKLCH で定義した、知覚的に均等な無彩色の階調。',
    ),
  },
  {
    name: 'sumi',
    title: l('Sumi (墨)', 'Sumi(墨)'),
    note: l(
      'Ink-tinted neutral with a subtle blue undertone.',
      'わずかに青みを帯びた、墨の無彩色。',
    ),
  },
  {
    name: 'alabaster',
    title: l('Alabaster (和紙)', 'Alabaster(和紙)'),
    note: l(
      'Paper-tinted neutral. Mirrors sumi in lightness and chroma, with a warm hue. It is the default Theme scale.',
      '紙の無彩色。明度と彩度は sumi と同じで、色相だけが暖色である。Theme の標準の階調でもある。',
    ),
  },
  {
    name: 'vermillion',
    title: l('Vermillion (朱)', 'Vermillion(朱)'),
    note: l(
      'The primary brand color. The semantic token uses -600 in light and -400 in dark, the AA-safe rungs, rather than the vivid -500.',
      '第一のブランドカラー。セマンティックトークンは鮮やかな -500 ではなく、AA を満たすライトの -600、ダークの -400 を使う。',
    ),
  },
  {
    name: 'indigo',
    title: l('Indigo (藍)', 'Indigo(藍)'),
    note: l(
      'The second brand color. Deeper and more saturated than blue.',
      '第二のブランドカラー。blue より深く、彩度が高い。',
    ),
  },
  {
    name: 'red',
    title: l('Red', 'Red'),
    note: l(
      'Backs error and destructive. A separate primitive from vermillion, so the two can be retuned independently.',
      'error と destructive の元の色。vermillion とは別の primitive なので、それぞれ独立して調整できる。',
    ),
  },
  { name: 'green', title: l('Green', 'Green') },
  { name: 'yellow', title: l('Yellow', 'Yellow') },
  { name: 'amber', title: l('Amber', 'Amber') },
  {
    name: 'blue',
    title: l('Blue', 'Blue'),
    note: l(
      'Backs info. Independent of the Theme scale, so a theme cannot change its meaning.',
      'info の元の色。Theme の階調から独立しているので、テーマで意味が変わらない。',
    ),
  },
  { name: 'purple', title: l('Purple', 'Purple') },
]

export const colorPage = {
  flowPrimitive: { title: l('Primitive', 'Primitive'), note: l('Raw values', '生の値') },
  flowTheme: { title: l('Theme', 'Theme'), note: l('Ramp a season swaps', '季節で差し替わる階調') },
  flowSemantic: { title: l('Semantic', 'Semantic'), note: l('Named by use', '用途で名付けた色') },
  flowSolid: {
    title: l('Semantic (solid)', 'Semantic の solid 系'),
    note: l('and {components}', 'と {components}'),
  },
  flowComponents: {
    title: l('Components', 'コンポーネント'),
    note: l('Fills, borders, text', '塗り・線・文字'),
  },
  flowCaption: l(
    '{direct} of the {total} semantic colors point at a Primitive directly. Only the {solid} solid colors go through Theme, and among components only {components} uses Theme directly.',
    'Semantic の {total} 色のうち {direct} 色は、Primitive を直接参照する。Theme を経由するのは solid 系の {solid} 色だけで、コンポーネントで Theme を直接使うのは {components} だけである。',
  ),
  primitiveTitle: l('Primitive', 'Primitive'),
  primitiveLead: l(
    'Raw values. They carry no use and do not change between light and dark mode. Theme and Semantic point at these.',
    '生の値。用途を持たず、ライトとダークで値も変わらない。Theme と Semantic がこれを参照する。',
  ),
  themeTitle: l('Theme', 'Theme'),
  themeLead: l(
    'The ramp the solid colors and {components} use. With no seasonal theme it points at alabaster; a seasonal theme swaps all eleven steps at once.',
    'solid 系と {components} が使う階調。季節テーマがなければ alabaster を指し、季節テーマを適用すると 11 段がまとめて差し替わる。',
  ),
  semanticTitle: l('Semantic', 'Semantic'),
  semanticLead: l(
    'Each color is named by its use and points at a Primitive or Theme step. The target changes with the mode. In each swatch, the left half is light mode and the right half is dark mode.',
    '用途で名付けた色で、それぞれ Primitive か Theme の段を参照する。参照先はモードで切り替わる。見本の左半分がライト、右半分がダーク。',
  ),
  approxNote: l(
    'Click a swatch to copy its CSS custom property, such as <code>--sumi-500</code>. Names under the swatches leave out the leading <code>--</code>. Hex values are converted from OKLCH; a value marked ≈ is outside sRGB, so its hex is approximate.',
    '見本をクリックすると、<code>--sumi-500</code> のような CSS 変数名をコピーできる。見本の下の名前は、先頭の <code>--</code> を省いて示す。HEX は OKLCH から変換した値で、≈ の付いた値は sRGB の範囲外にあるため近似値になる。',
  ),
  combinationsTitle: l('Combinations', '組み合わせ'),
  copyLabel: l('Copy {name}', '{name} をコピー'),
  copiedLabel: l('Copied', 'コピーしました'),
  copyFailedLabel: l('Could not copy', 'コピーできませんでした'),
  light: l('Light', 'ライト'),
  dark: l('Dark', 'ダーク'),
  stateTitle: l('How state tokens work', '状態トークンの仕組み'),
  stateLead: l(
    'Each state has five tokens: <code>base</code> for fills, borders and icons, <code>hover</code>, <code>foreground</code> for text on the base, <code>subtle</code> for a faint background, and <code>emphasis</code> for colored text. Use <code>emphasis</code> for text: <code>base</code> as text falls just under AA for small text.',
    '各状態には 5 つのトークンがある。<code>base</code> は塗り・ボーダー・アイコン、<code>hover</code> はホバー、<code>foreground</code> は base の上の文字、<code>subtle</code> は淡い背景、<code>emphasis</code> は色の付いた文字に使う。<code>base</code> を文字に使うと、小さな文字の AA 基準にわずかに届かない。',
  ),
  treatmentsTitle: l('Combinations', '組み合わせ'),
  treatmentsLead: l(
    'How the tokens are used together. Toggle the theme to compare both modes.',
    'トークンの組み合わせ方。テーマを切り替えると両方のモードを比べられる。',
  ),
  sample: l('The quick brown fox jumps over the lazy dog', '素早い茶色の狐が怠惰な犬を飛び越える'),
  nonInteractiveTitle: l('Disabled and readOnly', 'disabled と readOnly'),
  nonInteractiveLead: l(
    'Disabled uses a cool, muted palette to say “not usable”. ReadOnly uses a warm palette to say “the value is informational, but static”.',
    'disabled は寒色の控えめな配色で「使えない」ことを示す。readOnly は暖色の配色で「値は読めるが変更できない」ことを示す。',
  ),
  filledTitle: l('Filled', '塗り'),
  filledLead: l(
    '<code>X</code> as the background with <code>X-foreground</code> as the text.',
    '<code>X</code> を背景に、<code>X-foreground</code> を文字に使う。',
  ),
  subtleTitle: l('Subtle', '淡色'),
  subtleLead: l(
    '<code>X-subtle</code> as the background with <code>X-emphasis</code> as the text.',
    '<code>X-subtle</code> を背景に、<code>X-emphasis</code> を文字に使う。',
  ),
  inkTitle: l('Ink & paper', '墨と紙'),
  inkLead: l(
    'Names for the colors of ink and paper. Most ink tokens are aliases of a rung on a scale; the paper tones have values of their own. They still describe a color, not a use.',
    '墨と紙の色に付けた名前である。墨の多くは階調の 1 段の別名で、紙は固有の値を持つ。どちらも用途ではなく色を表す。',
  ),
  inkInvertedTitle: l('Ink & paper for dark mode', 'ダークモードの墨と紙'),
  inkInvertedLead: l(
    'The dark-mode counterparts. Semantic colors switch to these in dark mode.',
    'ライト用の墨と紙に対応する、ダークモード用の色。セマンティックカラーはダークモードでこれらに切り替わる。',
  ),
  scalesTitle: l('Color scales', '色の階調'),
  seasonsTitle: l('Seasonal themes', '季節テーマ'),
  seasonsLead: l(
    'Eight themes based on the Japanese solar terms. Each replaces <code>--color-theme-*</code> through the <code>data-theme</code> attribute on the root element, with values like <code>season--spring-early</code>.',
    '二十四節気に基づく 8 つのテーマ。ルート要素の <code>data-theme</code> 属性に <code>season--spring-early</code> のような値を指定すると、<code>--color-theme-*</code> が置き換わる。',
  ),
}

// ---- Typography -----------------------------------------------------------

type TextVariant = 'heading' | 'body' | 'label'
type TextSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'

export const typeRoles: readonly {
  title: Localized
  note: Localized
  variant: TextVariant
  sizes: readonly { size: TextSize; use: Localized }[]
}[] = [
  {
    title: l('Heading', 'Heading'),
    note: l(
      'Page titles, section headers and card headings. Semibold or bold, with snug or tight leading.',
      'ページタイトル、セクション見出し、カード見出しに使う。ウェイトは semibold か bold で、行送りは詰める。',
    ),
    variant: 'heading',
    sizes: [
      { size: '2xl', use: l('Display titles', '表示用のタイトル') },
      { size: 'xl', use: l('Page titles', 'ページタイトル') },
      { size: 'lg', use: l('Section titles', 'セクションタイトル') },
      { size: 'md', use: l('Subsection titles', 'サブセクションタイトル') },
      { size: 'sm', use: l('Card titles', 'カードタイトル') },
    ],
  },
  {
    title: l('Body', 'Body'),
    note: l(
      'Paragraphs, descriptions and general content. Normal weight, with relaxed leading for readability.',
      '段落、説明、一般的な内容に使う。ウェイトは normal で、読みやすいよう行送りはゆったりしている。',
    ),
    variant: 'body',
    sizes: [
      { size: 'lg', use: l('Lead paragraphs and introductions', 'リード文や導入') },
      { size: 'md', use: l('Default body text', '標準の本文') },
      { size: 'sm', use: l('Secondary text and descriptions', '補助的な文字や説明') },
      { size: 'xs', use: l('Captions and footnotes', 'キャプションや脚注') },
    ],
  },
  {
    title: l('Label', 'Label'),
    note: l(
      'Form labels, buttons, navigation and badges. Medium weight, with tight leading.',
      'フォームのラベル、ボタン、ナビゲーション、バッジに使う。ウェイトは medium で、行送りは詰める。',
    ),
    variant: 'label',
    sizes: [
      { size: 'lg', use: l('Navigation items', 'ナビゲーションの項目') },
      { size: 'md', use: l('Form labels and buttons', 'フォームのラベルとボタン') },
      { size: 'sm', use: l('Tags and badges', 'タグとバッジ') },
      { size: 'xs', use: l('Overlines and micro labels', 'オーバーラインや小さなラベル') },
    ],
  },
]

export const typeFaces: readonly { token: string; name: string; note: Localized }[] = [
  {
    token: '--font-sans',
    name: 'Hanken Grotesk / LINE Seed JP',
    note: l(
      'The default for UI and body text. Load both faces yourself; otherwise it falls back to the system sans stack. LINE Seed JP has no 500 or 600 weight, so Japanese glyphs use the nearest available weight.',
      'UI と本文の標準の書体。どちらのフォントも利用側で読み込む。読み込まないとシステムのサンセリフになる。LINE Seed JP には 500 と 600 がないので、和文は最も近いウェイトで表示される。',
    ),
  },
  {
    token: '--font-serif',
    name: 'EB Garamond / Noto Serif JP',
    note: l(
      'Editorial serif, used through <code>&lt;Text family="serif"&gt;</code>. Load weights 400 to 700 yourself: a missing weight renders as synthetic bold.',
      '長文や見出し向けのセリフ体。<code>&lt;Text family="serif"&gt;</code> で使う。ウェイト 400〜700 を利用側で読み込む。足りないウェイトは合成の太字になる。',
    ),
  },
  {
    token: '--font-mono',
    name: 'Fira Code / M PLUS 1 Code',
    note: l(
      'For code and technical content. Load both faces yourself; otherwise it falls back to the system monospace stack. A full-width glyph is about 1.57 half-widths wide, not 2, so lines that mix Japanese and Latin do not line up in columns.',
      'コードや技術的な内容に使う。どちらのフォントも利用側で読み込む。読み込まないとシステムの等幅フォントになる。全角 1 文字の幅は半角 2 文字分ではなく約 1.57 文字分なので、和文と欧文が混ざる行は桁がそろわない。',
    ),
  },
]

export const typographyPage = {
  familiesTitle: l('Font families', '書体'),
  sampleLatin: 'The quick brown fox jumps over the lazy dog.',
  sampleJa: '素早い茶色の狐が怠惰な犬を飛び越える。',
  sizeAdjustTitle: l('Japanese and Latin sizes', '和文と欧文のサイズ'),
  sizeAdjustLead: l(
    'At the same pixel size, Latin faces look smaller than Japanese faces, which fill their em box. Schatten applies <code>font-size-adjust: cap-height</code> library-wide to lift Latin glyphs to the Japanese height. Tune or turn it off with <code>--st-font-size-adjust</code>.',
    '同じ px では、em ボックスいっぱいに字面を持つ和文より、欧文のほうが小さく見える。Schatten はライブラリ全体に <code>font-size-adjust: cap-height</code> を適用し、欧文を和文の高さに合わせている。調整や無効化は <code>--st-font-size-adjust</code> で行う。',
  ),
  scaleTitle: l('Type scale', 'タイプスケール'),
  primitivesTitle: l('Primitives', 'Primitive'),
  primitivesLead: l(
    'The values behind the roles. Do not apply them to your own elements: go through <code>Text</code>.',
    'ロールの元になる値。自前の要素に直接指定せず、<code>Text</code> を通して使う。',
  ),
  sizesTitle: l('Font sizes', 'フォントサイズ'),
  leadingTitle: l('Line heights', '行送り'),
  sample: l('Typography 文字組み', '文字組み Typography'),
}

// ---- Spacing --------------------------------------------------------------

export const iconographyPage = {
  sizeTitle: l('Size', 'サイズ'),
  sizeLead: l(
    'Match the icon to the text beside it: <code>sm</code> for small text, <code>md</code> for body text.',
    '隣の文字に合わせる。小さな文字には <code>sm</code>、本文には <code>md</code> を使う。',
  ),
  sizes: [
    { size: 'sm', px: '16px' },
    { size: 'md', px: '20px' },
    { size: 'lg', px: '24px' },
  ],
  colorTitle: l('Color', '色'),
  colorLead: l(
    'An Icon takes the color of the text around it (<code>inherit</code>). Set <code>color</code> to one of the values of Text when the icon needs its own.',
    'Icon は、色を指定しなければ周りの文字と同じ色になる（<code>inherit</code>）。別の色にするときは、Text と同じ値を <code>color</code> に渡す。',
  ),
  colors: [
    'default',
    'muted',
    'subtle',
    'vermillion',
    'indigo',
    'error',
    'success',
    'warning',
    'info',
  ],
  useTitle: l('Usage', '使い方'),
  useLead: l(
    'Import the icon and pass the component itself, not its name as a string. Only the icons you import end up in the bundle, and a misspelled name fails the type check.',
    'アイコンを import し、名前の文字列ではなくコンポーネントを渡す。バンドルには import したアイコンだけが入り、名前を間違えると型エラーになる。',
  ),
  rules: [
    l(
      'An icon next to text that says the same thing needs no label; Icon hides it from assistive technology. An icon that stands alone needs an <code>aria-label</code>.',
      '同じ意味の文字が隣にあるアイコンに、ラベルは要らない。Icon が支援技術から隠す。アイコンだけで意味を伝えるときは <code>aria-label</code> を付ける。',
    ),
    l(
      'Components with an <code>icon</code> prop, such as Button, take the icon directly. Do not wrap it in Icon.',
      'Button のように <code>icon</code> の prop を持つコンポーネントには、アイコンを直接渡す。Icon で包まない。',
    ),
    l(
      'Use one icon for one meaning across the app.',
      'アプリケーション全体で、1つの意味には同じアイコンを使う。',
    ),
    l(
      'Draw your own <code>&lt;svg&gt;</code> only for a mark Lucide does not have, such as a brand logo.',
      '自分で <code>&lt;svg&gt;</code> を描くのは、ブランドのロゴのように Lucide にないものだけにする。',
    ),
  ],
  rawTitle: l('Always through Icon', 'Icon を通して描く'),
  rawLead: l(
    'An icon drawn directly is 24px and ignores the size steps, so it does not match the text beside it.',
    'アイコンを直接描くと 24px になり、サイズの段階から外れるので、隣の文字と合わない。',
  ),
  sample: l('Search', '検索'),
  galleryTitle: l('Common icons', 'よく使うアイコン'),
  galleryLead: l(
    'A selection, not a limit: Icon takes any icon in Lucide. Find the rest at <a href="https://lucide.dev/icons/">lucide.dev/icons</a>.',
    '代表的なものを並べた。Icon には Lucide のどのアイコンも渡せる。ほかのアイコンは <a href="https://lucide.dev/icons/">lucide.dev/icons</a> で探せる。',
  ),
}

// ---- Spacing --------------------------------------------------------------

export const spacingPage = {
  scaleTitle: l('Scale', '尺度'),
  scaleLead: l(
    'These are the public, recommended values. The CSS also defines half steps such as <code>--spacing-0-5</code> and in-between steps such as <code>--spacing-7</code>. They are not public, so do not use them.',
    'ここに並ぶのが公開された推奨値である。CSS には <code>--spacing-0-5</code> や <code>--spacing-7</code> のような中間の値も定義されているが、公開トークンではないので使わない。',
  ),
  recommendedTitle: l('Recommended steps', '推奨する段階'),
  innerTitle: l('Inner spacing: gap and padding', '内側の余白: gap と padding'),
  innerLead: l(
    'Between elements inside a component or a tight group.',
    'コンポーネントや密なまとまりの内側の間隔。',
  ),
  innerSteps: ['1', '2', '3', '4', '6', '8'],
  outerTitle: l('Outer spacing: margins and section gaps', '外側の余白: margin とセクション間隔'),
  outerLead: l(
    'Between components and between page sections.',
    'コンポーネントの間やページのセクションの間隔。',
  ),
  outerSteps: ['4', '6', '8', '12', '16'],
  stayTitle: l('Stay on the scale', '尺度から外れない'),
  stayRules: [
    l(
      'Off-scale values render fine, so nothing stops them: this is a rule to keep. Choose the nearest recommended step.',
      '尺度外の値でも描画はされるので、仕組みでは防げない。運用で守る規則として、最も近い推奨値を選ぶ。',
    ),
  ],
  save: l('Save', '保存'),
  cancel: l('Cancel', 'キャンセル'),
  layoutTitle: l('Box, Flex and Grid take these steps', 'Box・Flex・Grid はこの段階を受け取る'),
  layoutLead: l(
    '<code>Box</code> takes <code>padding</code>, and <code>Flex</code> and <code>Grid</code> take <code>gap</code>, as a step of this scale. Use them to lay components out, or write <code>flex</code> and <code>gap</code> in your own CSS on these tokens. <code>Stack</code> and <code>HStack</code> do not exist.',
    '<code>Box</code> の <code>padding</code> と、<code>Flex</code>・<code>Grid</code> の <code>gap</code> は、この尺度の段階で渡す。コンポーネントを並べるときに使う。自分の CSS で、これらのトークンを使って <code>flex</code> と <code>gap</code> を書いてもよい。<code>Stack</code> や <code>HStack</code> は提供していない。',
  ),
}

// ---- Radius / Elevation ---------------------------------------------------

/**
 * A semantic token on the Radius / Elevation / Motion pages. Which components
 * use it is not written here: SemanticSteps.astro reads it from the package's
 * per-component CSS, so it cannot fall behind a library release.
 */
export interface SemanticStep {
  name: string
  use: Localized
}

export const statusLabels = {
  applied: l('Applied', '適用済み'),
  defined: l('Defined only', '定義のみ'),
  usedBy: l('Used by', '使うコンポーネント'),
}

export const radiusPage = {
  scaleTitle: l('Scale', '尺度'),
  scaleLead: l(
    '<code>--radius-full</code> is a sentinel that rounds any element into a pill or circle. The others are fixed lengths.',
    '<code>--radius-full</code> はどの要素もピル形や円にするための特別な値で、他は固定の長さである。',
  ),
  semanticTitle: l('Semantic tokens', 'セマンティックトークン'),
  semanticLead: l(
    'Each one is an alias of a step above. “Defined only” tokens wait for a component to use them.',
    'それぞれ上の段階の別名である。「定義のみ」のトークンは、使うコンポーネントがまだない。',
  ),
  semantic: [
    {
      name: '--radius-pill',
      use: l('Chips and toggles', 'チップやトグル'),
    },
    {
      name: '--radius-control',
      use: l('Buttons and text inputs', 'ボタンとテキスト入力'),
    },
    {
      name: '--radius-surface',
      use: l('Larger floating surfaces', '浮いて表示される大きな面'),
    },
  ] satisfies SemanticStep[],
}

export const elevationPage = {
  scaleTitle: l('Scale', '尺度'),
  scaleLead: l(
    'The primitives behind the semantic tokens. <code>--shadow-xl</code> ships in the scale, but no component uses it yet.',
    'セマンティックトークンの元になる段階。<code>--shadow-xl</code> は尺度に含まれるが、まだどのコンポーネントも使っていない。',
  ),
  semanticTitle: l('Semantic tokens', 'セマンティックトークン'),
  semanticLead: l(
    'Pick by surface type. Each token already encodes the right depth.',
    '面の種類で選ぶ。各トークンに適切な深さが含まれている。',
  ),
  semantic: [
    {
      name: '--shadow-card',
      use: l(
        'Resting content cards. The lowest elevation',
        'ページに置かれたコンテンツのカード。エレベーションは最も低い',
      ),
    },
    {
      name: '--shadow-popover',
      use: l(
        'Transient floating content. The value is none: a border and a surface step set these apart, not a shadow',
        '一時的に浮かぶ内容。値は none で、影ではなく枠線と面の色の違いで周りと分ける',
      ),
    },
    {
      name: '--shadow-toast',
      use: l(
        'Notifications that overlay content but are not modal',
        '内容に重なるが、モーダルではない通知',
      ),
    },
    {
      name: '--shadow-modal',
      use: l(
        'Focus-trapping surfaces. The highest elevation today',
        'フォーカスを閉じ込める面。今あるトークンの中で、エレベーションが最も高い',
      ),
    },
  ] satisfies SemanticStep[],
  overTitle: l('Do not over-elevate', '影を付けすぎない'),
  overRules: [
    l(
      'A shadow is a signal, not decoration. Most in-flow content is right with no shadow.',
      '影は装飾ではなく合図である。通常の流れにある内容の多くは、影なしが正しい。',
    ),
    l(
      'Reserve elevation for what really floats above the page. Stacking many shadowed surfaces flattens the hierarchy.',
      '影は実際にページの上に浮くものに限る。影のある面を重ねすぎると、階層が分からなくなる。',
    ),
  ],
  darkTitle: l('Dark mode', 'ダークモード'),
  darkLead: l(
    'There are no dark-specific shadow tokens. The same translucent black reads softer against a dark surface, and that is intended.',
    'ダーク専用の影トークンはない。同じ半透明の黒は暗い面の上では弱く見えるが、これは意図した見え方である。',
  ),
}

// ---- Motion ---------------------------------------------------------------

export const motionPage = {
  scaleTitle: l('Duration scale', '時間の尺度'),
  scaleLead: l(
    'Three steps that are perceptually distinct. Run the transition to compare them: the faster knob settles first.',
    '知覚的に区別できる 3 段階。実行すると、速いノブから先に止まる。',
  ),
  run: l('Run transition', '実行する'),
  reset: l('Reset', '戻す'),
  reducedNote: l(
    'prefers-reduced-motion is on, so this demo runs without a transition.',
    'prefers-reduced-motion が有効なので、このデモは動きなしで実行する。',
  ),
  semanticTitle: l('By intent', '用途別'),
  semanticLead: l(
    'The <code>--motion-*</code> tokens name the steps of the scale and the two easing curves by what they are for. Components refer to these names, so overriding one changes every component that uses it. Enter and exit timing comes in two tiers, by whether the surface is modal.',
    '<code>--motion-*</code> は尺度の各段階と 2 つのイージングに用途の名前を付けたトークンである。コンポーネントはこの名前を参照するので、1 つを上書きすると、それを使うすべてのコンポーネントに反映される。Enter と Exit の時間は、面がモーダルかどうかで 2 つの層に分かれる。',
  ),
  semantic: [
    {
      name: '--motion-feedback',
      use: l(
        'Hover and state changes: colors, the Switch thumb, the Tabs indicator',
        'ホバーと状態の変化: 色、Switch のつまみ、Tabs のバー',
      ),
    },
    {
      name: '--motion-overlay-enter',
      use: l('Enter of a modal surface', 'モーダルの面の Enter'),
    },
    {
      name: '--motion-overlay-exit',
      use: l('Exit of a modal surface', 'モーダルの面の Exit'),
    },
    {
      name: '--motion-popover-enter',
      use: l('Enter of every other surface that opens and closes', 'そのほかの開閉する面の Enter'),
    },
    {
      name: '--motion-popover-exit',
      use: l(
        'Exit of the same surfaces. Shorter than their enter',
        '同じ面の Exit。Enter より短い',
      ),
    },
    {
      name: '--motion-ease-enter',
      use: l(
        'Easing for enter. It reaches a readable state early',
        'Enter のイージング。早い段階で読める状態になる',
      ),
    },
    {
      name: '--motion-ease-exit',
      use: l(
        'Easing for exit. A closing surface leaves without lingering',
        'Exit のイージング。閉じる面がその場に残らない',
      ),
    },
    {
      name: '--motion-quick',
      use: l(
        'Hover feedback that should feel near-instant',
        'ほぼ一瞬に感じさせたいホバーのフィードバック',
      ),
    },
    {
      name: '--motion-base',
      use: l('The middle step, for motion of your own', '中間の段階。利用側の動きに使う'),
    },
    {
      name: '--motion-expressive',
      use: l(
        'The slowest step, for larger motion of your own',
        '最も遅い段階。利用側の大きな動きに使う',
      ),
    },
  ] satisfies SemanticStep[],
  rulesTitle: l('Principles', '原則'),
  rules: [
    l(
      'Respect <code>prefers-reduced-motion</code>. Animated components stop moving under it (the Spinner keeps only a slow opacity pulse), and new motion must do the same.',
      '<code>prefers-reduced-motion</code> を尊重する。これが有効なら、動きのあるコンポーネントは動きを止める（Spinner は不透明度の明滅だけを残す）。新しい動きも同様にする。',
    ),
    l(
      'Do not animate without a reason. If a transition does not help the user see what changed, leave it out.',
      '理由なく動かさない。何が変わったかの理解に役立たないトランジションは入れない。',
    ),
    l(
      'Dialog, Popover and Select appear by opacity alone. Fade your own floating surfaces too, without sliding or scaling them.',
      'Dialog・Popover・Select は、不透明度の変化だけで現れる。自分で作る浮いた面もそれに合わせ、移動や拡大は加えない。',
    ),
    l(
      'Continuous loops such as the Spinner use timing of their own, not this scale.',
      'Spinner のような繰り返しの動きは、この尺度ではなく独自のタイミングを使う。',
    ),
  ],
}

// ---- Backdrop -------------------------------------------------------------

export const backdropPage = {
  variantsTitle: l('Variants', '種類'),
  variants: [
    {
      className: 'st-backdrop',
      title: l('Default', '標準'),
      body: l(
        'Mixes a little of the Theme color into the page background, and follows dark mode. <code>--color-foreground</code> and <code>--color-foreground-muted</code> keep AA contrast on it, so text can sit on it directly.',
        'ページの背景に Theme の色を少しだけ混ぜ、ダークモードに従う。<code>--color-foreground</code> と <code>--color-foreground-muted</code> は、この上でも AA のコントラストを保つので、文字を直接置ける。',
      ),
    },
    {
      className: 'st-backdrop st-backdrop--deep',
      title: l('Deep: more accent color', 'アクセントの色を増やした背景'),
      body: l(
        'The same mesh with the accent mixed in at 40%. Contrast of text on it is not guaranteed. Put text and forms on an opaque panel such as a Card.',
        '同じグラデーションに、アクセントの色を 40% 混ぜる。この上の文字のコントラストは保証されない。文字とフォームは、Card などの不透明なパネルに載せる。',
      ),
    },
    {
      className: 'st-backdrop st-backdrop--soft',
      title: l('Soft: page color at the top', '上はページの色のまま（soft）'),
      body: l(
        'The base color at the top and the colors of the season towards the bottom. <code>--color-foreground</code> and <code>--color-foreground-muted</code> keep AA contrast in the top 40% only, and only while <code>--st-backdrop-base</code> and <code>--st-backdrop-stop-*</code> are not overridden.',
        '上は下地の色で、下に向かって季節の色が現れる。<code>--color-foreground</code> と <code>--color-foreground-muted</code> が AA のコントラストを保つのは、上から40%の範囲だけで、<code>--st-backdrop-base</code> と <code>--st-backdrop-stop-*</code> を上書きしない場合に限る。',
      ),
    },
    {
      className: 'st-backdrop st-backdrop--vivid',
      title: l('Vivid', '鮮やかな背景'),
      body: l(
        'Four colors running from dark to light, the same in light and dark mode. With no seasonal theme it is a warm gray. Contrast of text on it is not guaranteed, so put text on an opaque panel.',
        '暗い色から明るい色へ進む 4 色で、ライトでもダークでも同じ色になる。季節テーマがなければ、温かい灰色である。この上の文字のコントラストも保証されないので、文字は不透明なパネルに載せる。',
      ),
    },
  ],
  movingLead: l(
    'To move these colors, use the <code>Backdrop</code> component with <code>soft</code> or <code>vivid</code>.',
    '色をゆっくり動かすには、コンポーネント <code>Backdrop</code> を <code>soft</code> か <code>vivid</code> で使う。',
  ),
  movingLink: l('Backdrop component', 'Backdrop コンポーネント'),
  sampleTitle: l('Section title', '区画の見出し'),
  sampleBody: l('Body text in the muted color.', '補助的な色の本文。'),
  panelTitle: l('Text on a Card', 'Card に載せた文字'),
  seasonsTitle: l('Vivid in each season', '季節ごとの鮮やかな背景'),
  seasonsLead: l(
    '<code>st-backdrop--vivid</code> takes its four colors from the seasonal theme in <code>data-theme</code>. The palettes are drawn from the scenes in the first section of <cite>The Pillow Book</cite>: dawn in spring, night in summer, dusk in autumn and early morning in winter.',
    '<code>st-backdrop--vivid</code> の 4 色は、<code>data-theme</code> の季節テーマで替わる。配色は『枕草子』第一段の情景（春はあけぼの、夏は夜、秋は夕暮れ、冬はつとめて）がもとになっている。',
  ),
  variablesTitle: l('CSS variables', 'CSS 変数'),
  variablesLead: l(
    'Set them on the element or an ancestor to change the backdrop. The names come from the package manifest.',
    '要素か、その祖先に指定すると、背景を変えられる。変数の一覧は、パッケージの manifest から作っている。',
  ),
  variables: {
    '--st-backdrop-base': l(
      'Color under the mesh. Defaults to <code>--color-background</code>.',
      'グラデーションの下地の色。既定は <code>--color-background</code>。',
    ),
    '--st-backdrop-accent': l(
      'First color mixed in, for the default and deep. Defaults to <code>--color-theme-500</code>.',
      '標準の背景と <code>deep</code> に混ぜる、1つ目の色。既定は <code>--color-theme-500</code>。',
    ),
    '--st-backdrop-accent-2': l(
      'Second color mixed in. Follows <code>--st-backdrop-accent</code> when that is set, and is <code>--color-theme-300</code> otherwise.',
      '混ぜる2つ目の色。指定しなければ <code>--st-backdrop-accent</code> に従い、それもなければ <code>--color-theme-300</code> になる。',
    ),
    '--st-backdrop-grain': l(
      'Opacity of the grain, as a number. <code>0</code> turns it off. Default 0.08 up to 0.1; on vivid, default 0.18 up to 0.25.',
      '粒状のノイズの不透明度。数値で指定し、<code>0</code> で消える。既定は 0.08、上限は 0.1。鮮やかな背景では、既定が 0.18、上限が 0.25。',
    ),
    '--st-backdrop-grain-size': l(
      'Size of one tile of grain. Defaults to <code>240px</code>.',
      'ノイズの画像1枚の大きさ。既定は <code>240px</code>。',
    ),
    '--st-backdrop-stop-1': l(
      'Vivid and soft: the darkest of the four colors.',
      '鮮やかな背景と <code>soft</code> の4色のうち、最も暗い色。',
    ),
    '--st-backdrop-stop-2': l('Vivid and soft: the second color.', '同じ4色の、2番目に暗い色。'),
    '--st-backdrop-stop-3': l('Vivid and soft: the third color.', '同じ4色の、3番目に暗い色。'),
    '--st-backdrop-stop-4': l('Vivid and soft: the lightest color.', '同じ4色の、最も明るい色。'),
  } as Record<string, Localized>,
  rulesTitle: l('Usage', '使い方'),
  rules: [
    l(
      'Put the class on an outer element. On an element that scrolls, such as one with <code>overflow: auto</code>, the grain scrolls away with the content.',
      'クラスは外側の要素に付ける。<code>overflow: auto</code> などでスクロールする要素に付けると、ノイズが内容と一緒に流れて消える。',
    ),
    l(
      'When you change the accent of the default backdrop, text keeps AA contrast with a color whose OKLCH lightness is 0.56 to 0.71, or with <code>--color-vermillion</code> or <code>--color-indigo</code> alone. Using those two together is not covered.',
      '標準の背景でアクセントの色を変えるとき、文字が AA のコントラストを保つのは、OKLCH の明度が 0.56〜0.71 の色か、<code>--color-vermillion</code> と <code>--color-indigo</code> の片方だけを使う場合である。この2つを同時に使うと保証されない。',
    ),
    l(
      'With <code>forced-colors</code>, <code>prefers-contrast: more</code>, <code>prefers-reduced-transparency: reduce</code> and in print, the gradient and grain are removed and the element is painted in <code>--st-backdrop-base</code>.',
      '<code>forced-colors</code>、<code>prefers-contrast: more</code>、<code>prefers-reduced-transparency: reduce</code> の環境と印刷では、グラデーションとノイズを外し、<code>--st-backdrop-base</code> の単色にする。',
    ),
    l(
      'The grain is an SVG in a <code>data:</code> URL. Where a CSP forbids <code>img-src data:</code>, only the gradient is drawn.',
      'ノイズは <code>data:</code> URL の SVG である。CSP が <code>img-src data:</code> を禁じる環境では、グラデーションだけが描かれる。',
    ),
    l(
      'The class ships in <code>schatten.css</code> only. There is no <code>css/backdrop</code> subpath.',
      'クラスは <code>schatten.css</code> にだけ入っている。<code>css/backdrop</code> という単独のファイルはない。',
    ),
  ],
}

// ---- Z-index --------------------------------------------------------------

export const zIndexPage = {
  scaleTitle: l('Scale', '尺度'),
  scaleLead: l(
    'Values increase strictly with stacking order. The four lowest slots have no consumer in the library and are reserved for your own page chrome.',
    '値は重なり順に沿って増える。下の 4 つはライブラリでは使っておらず、ページ側の要素のために空けてある。',
  ),
  layers: {
    '--z-base': l('Default flow', '通常の流れ'),
    '--z-dropdown': l('Reserved for your page', 'ページ側用に予約'),
    '--z-sticky': l('Reserved for your sticky chrome', 'ページ側の sticky 要素用に予約'),
    '--z-fixed': l('Reserved for your fixed chrome', 'ページ側の fixed 要素用に予約'),
    '--z-modal-backdrop': l('Dialog overlay', 'Dialog のオーバーレイ'),
    '--z-modal': l('Dialog content', 'Dialog の中身'),
    '--z-popover': l('Select and Popover content', 'Select と Popover の中身'),
    '--z-tooltip': l('Tooltip', 'Tooltip'),
    '--z-toast': l('Toast, the front-most layer', 'Toast。最前面'),
  } as Record<string, Localized>,
  paintTitle: l('Paint order', '描画順'),
  paintLead: l(
    'The later token paints on top, regardless of DOM order. Here the DOM runs from front to back, and the tokens still win.',
    'DOM の順序に関係なく、後のトークンが手前に描かれる。この例の DOM は手前から奥の順に並んでいるが、それでも描画はトークンの順になる。',
  ),
  paintTokens: ['--z-toast', '--z-tooltip', '--z-popover', '--z-modal', '--z-modal-backdrop'],
  ruleTitle: l('Your own stacking values', 'アプリケーション側の重なり順'),
  rules: [
    l(
      'Keep your own z-index values outside the <code>0–100</code> band, so they cannot collide with Schatten’s overlays.',
      'Schatten のオーバーレイと衝突しないよう、自前の z-index は <code>0–100</code> の外に置く。',
    ),
    l(
      'In inline styles, use <code>tokens.zIndex</code> from <code>@yasmro/schatten/tokens</code>. It holds references such as <code>var(--z-modal)</code>, not numbers.',
      'インラインスタイルでは <code>@yasmro/schatten/tokens</code> の <code>tokens.zIndex</code> を使える。中身は数値ではなく、<code>var(--z-modal)</code> のような参照である。',
    ),
  ],
}
