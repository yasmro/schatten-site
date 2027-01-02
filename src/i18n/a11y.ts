// Per-component accessibility copy for the Accessibility tab of /components/[slug]:
// what Schatten already does, what the consumer still has to do, the keyboard
// interaction, and the related WCAG 2.2 success criteria. en + ja side by side.
// Strings carry inline <code> and are injected with `set:html` — authored
// constants, never user input.
//
// Scope: every claim rests on the installed package — its TSDoc, its compiled
// output, or the documented keyboard behaviour of the Radix primitive a
// component is built on. Contrast ratios and target sizes are not claimed,
// except where a release states a limit of its own.
import type { Localized } from './guides'

/** WCAG 2.2 success criteria referenced below, by number. */
export const wcagCriteria = {
  '1.1.1': { en: 'Non-text Content', ja: '非テキストコンテンツ' },
  '1.3.1': { en: 'Info and Relationships', ja: '情報及び関係性' },
  '1.3.2': { en: 'Meaningful Sequence', ja: '意味のある順序' },
  '1.3.5': { en: 'Identify Input Purpose', ja: '入力目的の特定' },
  '1.4.1': { en: 'Use of Color', ja: '色の使用' },
  '1.4.3': { en: 'Contrast (Minimum)', ja: 'コントラスト (最低限)' },
  '1.4.13': {
    en: 'Content on Hover or Focus',
    ja: 'ホバー又はフォーカスで表示されるコンテンツ',
  },
  '2.1.1': { en: 'Keyboard', ja: 'キーボード' },
  '2.1.2': { en: 'No Keyboard Trap', ja: 'キーボードトラップなし' },
  '2.2.1': { en: 'Timing Adjustable', ja: 'タイミング調整可能' },
  '2.2.2': { en: 'Pause, Stop, Hide', ja: '一時停止、停止、非表示' },
  '2.4.3': { en: 'Focus Order', ja: 'フォーカス順序' },
  '2.4.6': { en: 'Headings and Labels', ja: '見出し及びラベル' },
  '2.4.7': { en: 'Focus Visible', ja: 'フォーカスの可視化' },
  '2.5.3': { en: 'Label in Name', ja: '名前の中にラベル' },
  '3.3.1': { en: 'Error Identification', ja: 'エラーの特定' },
  '3.3.2': { en: 'Labels or Instructions', ja: 'ラベル又は説明' },
  '3.3.3': { en: 'Error Suggestion', ja: 'エラー修正の提案' },
  '4.1.2': {
    en: 'Name, Role, Value',
    ja: '名前 (name) ・役割 (role) 及び値 (value)',
  },
  '4.1.3': { en: 'Status Messages', ja: 'ステータスメッセージ' },
} as const satisfies Record<string, Localized>

export type WcagId = keyof typeof wcagCriteria

export interface ComponentA11y {
  /** What the component already does — no extra work for the consumer. */
  builtIn: readonly Localized[]
  /** What the consumer must still do when using it. */
  yourJob: readonly Localized[]
  /** Keyboard interaction. Omit for non-interactive components. `key` is e.g. 'Tab', 'Space', 'Enter', 'Esc', '↑ / ↓', 'Home / End'. */
  keys?: readonly { key: string; action: Localized }[]
  wcag: readonly WcagId[]
}

export const a11y: Record<string, ComponentA11y> = {
  accordion: {
    builtIn: [
      {
        en: 'Built on Radix Accordion. Each trigger is a <code>&lt;button&gt;</code> inside a heading and carries <code>aria-expanded</code>. Its panel is <code>role="region"</code>, named by the trigger.',
        ja: 'Radix の Accordion を使っている。各トリガーは見出しの中の <code>&lt;button&gt;</code> で、<code>aria-expanded</code> を持つ。パネルは <code>role="region"</code> で、トリガーがその名前になる。',
      },
      {
        en: 'The chevron is hidden from assistive technology.',
        ja: '矢印のアイコンは支援技術からは隠れる。',
      },
      {
        en: 'Under <code>prefers-reduced-motion</code>, the open and close animation stops.',
        ja: '<code>prefers-reduced-motion</code> が有効なときは、開閉のアニメーションを止める。',
      },
    ],
    yourJob: [
      {
        en: 'Set <code>headingLevel</code> so the triggers fit the page’s heading outline. It defaults to 3.',
        ja: 'トリガーがページの見出しの構造に合うよう、<code>headingLevel</code> を決める。既定値は 3。',
      },
      {
        en: 'Each panel is a named region, and so a landmark. Do not use Accordion for navigation menus.',
        ja: '各パネルは名前の付いた region なので、ランドマークになる。ナビゲーションのメニューには Accordion を使わない。',
      },
    ],
    keys: [
      {
        key: 'Enter / Space',
        action: {
          en: 'Opens or closes the focused section.',
          ja: 'フォーカスのあるセクションを開閉する。',
        },
      },
      {
        key: '↑ / ↓',
        action: { en: 'Moves to the previous or next trigger.', ja: '前後のトリガーに移る。' },
      },
      {
        key: 'Home / End',
        action: { en: 'Moves to the first or last trigger.', ja: '最初・最後のトリガーに移る。' },
      },
      {
        key: 'Tab',
        action: {
          en: 'Moves to the next focusable element, including those inside an open panel.',
          ja: '次のフォーカスできる要素に移る。開いたパネルの中の要素にも移る。',
        },
      },
    ],
    wcag: ['1.3.1', '2.1.1', '4.1.2'],
  },
  avatar: {
    builtIn: [
      {
        en: 'While the image is shown, <code>alt</code> is its alternative text and the avatar’s accessible name.',
        ja: '画像を表示している間は、<code>alt</code> が画像の代替テキストになり、Avatar のアクセシブルネームになる。',
      },
      {
        en: 'When the image is missing or fails to load, the <code>fallback</code> initials are shown instead.',
        ja: '画像がないときや読み込めないときは、代わりに <code>fallback</code> のイニシャルを表示する。',
      },
      {
        en: 'In development, passing <code>src</code> without <code>alt</code> logs a warning.',
        ja: '開発時に <code>alt</code> を付けずに <code>src</code> を渡すと、警告を出す。',
      },
      {
        en: 'The status dot has a shape for each value, so colour is not the only signal. <code>statusLabel</code> is its accessible name.',
        ja: '状態の点は値ごとに形が違うので、色だけで伝えることにはならない。<code>statusLabel</code> が点のアクセシブルネームになる。',
      },
      {
        en: 'Without a <code>statusLabel</code>, or with a blank one, the dot is hidden from assistive technology and development warns.',
        ja: '<code>statusLabel</code> がないか空のときは、点を支援技術から隠し、開発時に警告を出す。',
      },
    ],
    yourJob: [
      {
        en: 'Pass the person’s name as <code>alt</code>. Pass <code>alt=""</code> only when a visible name sits next to the avatar.',
        ja: '<code>alt</code> には人の名前を渡す。隣に名前が表示されているときだけ <code>alt=""</code> にする。',
      },
      {
        en: 'Initials do not replace the person’s name. When only the fallback can show, place the name next to the avatar or pass <code>aria-label</code>.',
        ja: 'イニシャルは人の名前の代わりにならない。フォールバックだけが表示されるときは、隣に名前を置くか <code>aria-label</code> を渡す。',
      },
      {
        en: 'Pass <code>statusLabel</code> with <code>status</code>, in the language of the page, such as “Online”. The type does not enforce it.',
        ja: '<code>status</code> には、ページの言語で <code>statusLabel</code>（「オンライン」など）を一緒に渡す。型では必須にしていない。',
      },
    ],
    wcag: ['1.1.1'],
  },
  avatargroup: {
    builtIn: [
      {
        en: 'The root is <code>role="group"</code>. Each avatar is an image named by the member’s <code>name</code>, and the “+N” chip is named by <code>overflowLabel</code>.',
        ja: '根の要素は <code>role="group"</code> になる。各アバターは画像として、メンバーの <code>name</code> を名前に持つ。「+N」のチップは <code>overflowLabel</code> が名前になる。',
      },
      {
        en: 'The names of the folded members are not read out, only their count.',
        ja: '折りたたんだメンバーの名前は読み上げず、人数だけを伝える。',
      },
      {
        en: 'Nothing in it takes focus.',
        ja: '中にフォーカスできるものはない。',
      },
    ],
    yourJob: [
      {
        en: 'Name the group with <code>aria-label</code> or <code>aria-labelledby</code>, in the language of the page.',
        ja: 'グループには、ページの言語で <code>aria-label</code> か <code>aria-labelledby</code> を渡して名前を付ける。',
      },
      {
        en: 'Pass <code>overflowLabel</code> in the language of the page. Its default is English: “3 more”.',
        ja: '<code>overflowLabel</code> は、ページの言語で渡す。標準は英語の「3 more」。',
      },
      {
        en: 'When each member needs a link or a Tooltip, build the row yourself.',
        ja: 'メンバーごとにリンクや Tooltip が要るときは、自分で並べて組む。',
      },
    ],
    wcag: ['1.1.1', '1.3.1', '4.1.2'],
  },
  backdrop: {
    builtIn: [
      {
        en: 'The canvas that draws the motion is hidden from assistive technology.',
        ja: '動きを描く canvas は、支援技術から隠している。',
      },
      {
        en: 'The pause button is a <code>button</code> whose name changes with its state: “Pause background animation” or “Play background animation” by default.',
        ja: '停止ボタンは <code>button</code> で、状態に合わせて名前が変わる。既定は「Pause background animation」と「Play background animation」。',
      },
      {
        en: 'With <code>prefers-reduced-motion: reduce</code> the background does not move.',
        ja: '<code>prefers-reduced-motion: reduce</code> の環境では、背景は動かない。',
      },
      {
        en: 'Forced colors, more contrast, reduced transparency and print show only the CSS background, without the motion or the button.',
        ja: '強制カラー、コントラストを上げる設定、透明度を下げる設定、印刷では、CSS の背景だけになり、動きもボタンもなくなる。',
      },
    ],
    yourJob: [
      {
        en: 'Pass <code>labels</code> in the language of the page. The button names are English by default.',
        ja: '<code>labels</code> はページの言語で渡す。ボタンの名前は、既定では英語になる。',
      },
      {
        en: 'Put text in the top 40% of <code>soft</code>, or on an opaque panel.',
        ja: '文字は、<code>soft</code> の上から40%の範囲か、不透明なパネルに置く。',
      },
      {
        en: 'If you hide the button with <code>showPauseButton={false}</code>, give another way to stop the motion.',
        ja: '<code>showPauseButton={false}</code> でボタンを隠すときは、動きを止める別の手段を用意する。',
      },
    ],
    keys: [
      {
        key: 'Tab',
        action: { en: 'Moves focus to the pause button.', ja: '停止ボタンにフォーカスを移す。' },
      },
      {
        key: 'Enter / Space',
        action: { en: 'Stops or starts the motion.', ja: '動きを止める、または再開する。' },
      },
    ],
    wcag: ['1.4.3', '2.1.1', '2.2.2', '4.1.2'],
  },
  badge: {
    builtIn: [
      {
        en: 'The <code>icon</code> is hidden from assistive technology. The label text carries the meaning.',
        ja: '<code>icon</code> のアイコンは支援技術からは隠れる。意味はラベルの文字で伝わる。',
      },
      {
        en: 'A Badge with an icon and no text gets <code>role="img"</code>.',
        ja: '文字がなくアイコンだけの Badge には、<code>role="img"</code> が付く。',
      },
    ],
    yourJob: [
      {
        en: 'State the condition in the label text. Color and icon alone do not tell every user whether it is an error or a success.',
        ja: '状態はラベルの文字で書く。色やアイコンだけでは、エラーか成功かがすべての利用者には伝わらない。',
      },
      {
        en: 'Give an icon-only Badge an <code>aria-label</code>. Without it, the image has no name.',
        ja: 'アイコンだけの Badge には <code>aria-label</code> を付ける。付けないと、名前のない画像になる。',
      },
      {
        en: 'A Badge is not interactive. For an action, use a Button.',
        ja: 'Badge は操作できない。操作には Button を使う。',
      },
    ],
    wcag: ['1.1.1', '1.4.1'],
  },
  box: {
    builtIn: [
      {
        en: 'It has no role, name or keyboard behaviour of its own. Those come from the element <code>as</code> renders.',
        ja: '自分の role・名前・キーボード操作は持たない。これらは <code>as</code> で描画した要素から得る。',
      },
    ],
    yourJob: [
      {
        en: 'With <code>as="ul"</code> or <code>as="ol"</code>, pass <code>role="list"</code> yourself and make every child an <code>&lt;li&gt;</code>. Without it, Safari (VoiceOver) drops the list semantics.',
        ja: '<code>as="ul"</code> や <code>as="ol"</code> にするときは、<code>role="list"</code> を自分で渡し、子はすべて <code>&lt;li&gt;</code> にする。渡さないと、Safari（VoiceOver）では一覧の意味が消える。',
      },
      {
        en: 'Give <code>as="section"</code> an <code>aria-label</code> or <code>aria-labelledby</code>, or it is not a landmark. Give <code>as="nav"</code> an <code>aria-label</code> when the page has more than one navigation.',
        ja: '<code>as="section"</code> には <code>aria-label</code> か <code>aria-labelledby</code> を渡す。渡さないとランドマークにならない。ページにナビゲーションが複数あるときは、<code>as="nav"</code> に <code>aria-label</code> を渡す。',
      },
    ],
    wcag: ['1.3.1'],
  },
  breadcrumb: {
    builtIn: [
      {
        en: 'Renders <code>&lt;nav&gt;</code>, <code>&lt;ol&gt;</code> and <code>&lt;li&gt;</code>, so a screen reader can tell it is navigation and how many levels there are.',
        ja: '<code>&lt;nav&gt;</code> / <code>&lt;ol&gt;</code> / <code>&lt;li&gt;</code> で描画する。スクリーンリーダーに、ナビゲーションであることと階層の数が伝わる。',
      },
      {
        en: '<code>BreadcrumbPage</code> carries <code>aria-current="page"</code>. It is not a link and takes no focus.',
        ja: '<code>BreadcrumbPage</code> には <code>aria-current="page"</code> が付く。リンクではないので、フォーカスは止まらない。',
      },
      {
        en: 'The separators are drawn by CSS and have no text, so they are not read out.',
        ja: '区切りは CSS が描き、テキストを持たないので読み上げられない。',
      },
    ],
    yourJob: [
      {
        en: 'The <code>&lt;nav&gt;</code> is named “Breadcrumb” by default. Pass <code>aria-label</code> in the language of the page, such as “パンくずリスト” on a Japanese page.',
        ja: '<code>&lt;nav&gt;</code> の名前は渡さなければ「Breadcrumb」になる。<code>aria-label</code> に「パンくずリスト」のようにページの言語の文言を渡す。',
      },
      {
        en: 'If the current page stays a link, set <code>aria-current="page"</code> on that <code>BreadcrumbLink</code>.',
        ja: '現在のページもリンクにするときは、その <code>BreadcrumbLink</code> に <code>aria-current="page"</code> を付ける。',
      },
    ],
    keys: [
      {
        key: 'Tab',
        action: {
          en: 'Moves to the next link. The current page is skipped.',
          ja: '次のリンクに移る。現在のページには止まらない。',
        },
      },
      { key: 'Enter', action: { en: 'Follows the link.', ja: 'リンク先に移動する。' } },
    ],
    wcag: ['1.3.1', '2.1.1', '2.4.7', '4.1.2'],
  },
  button: {
    builtIn: [
      {
        en: 'Renders a native <code>&lt;button&gt;</code>, so it takes focus and responds to Enter and Space with no extra code.',
        ja: 'ネイティブの <code>&lt;button&gt;</code> を描画する。追加のコードなしで、フォーカスでき、Enter と Space で押せる。',
      },
      {
        en: 'The <code>icon</code> is hidden from assistive technology.',
        ja: '<code>icon</code> のアイコンは支援技術からは隠れる。',
      },
      {
        en: '<code>isLoading</code> disables the Button and sets <code>aria-busy</code>. Its spinner is read as “Loading”.',
        ja: '<code>isLoading</code> は Button を無効にし、<code>aria-busy</code> を付ける。スピナーは「Loading」と読み上げられる。',
      },
      {
        en: 'Shows a focus ring when focused from the keyboard.',
        ja: 'キーボードでフォーカスしたときに、フォーカスリングを表示する。',
      },
    ],
    yourJob: [
      {
        en: 'An icon-only Button has no visible label, so give it an <code>aria-label</code>.',
        ja: 'アイコンだけの Button には表示ラベルがないので、<code>aria-label</code> を指定する。',
      },
      {
        en: 'To go to another page, use a link. <code>variant="link"</code> keeps the button role, so render an <code>&lt;a&gt;</code> through <code>asChild</code>.',
        ja: 'ページを移動する操作にはリンクを使う。<code>variant="link"</code> でも role はボタンのままなので、<code>asChild</code> で <code>&lt;a&gt;</code> を描画する。',
      },
    ],
    keys: [
      {
        key: 'Enter / Space',
        action: { en: 'Activates the Button.', ja: 'Button を押す。' },
      },
    ],
    wcag: ['1.1.1', '2.1.1', '2.4.7', '4.1.2'],
  },
  callout: {
    builtIn: [
      {
        en: 'The variant icon is hidden from assistive technology.',
        ja: 'variant に応じたアイコンは、支援技術からは隠れる。',
      },
      {
        en: 'It has no ARIA role by default, so a Callout present from the start is read as ordinary content.',
        ja: '標準では ARIA の role を持たない。最初から表示されている Callout は通常の内容として読まれる。',
      },
      {
        en: 'With <code>onClose</code>, it adds a close button named “Close”.',
        ja: '<code>onClose</code> を渡すと、「Close」という名前の閉じるボタンを付ける。',
      },
    ],
    yourJob: [
      {
        en: 'State the meaning in <code>title</code> or the body text. The color and icon of the variant do not reach every user.',
        ja: '意味は <code>title</code> か本文の文字で書く。variant の色とアイコンだけでは、すべての利用者には伝わらない。',
      },
      {
        en: 'For a Callout that appears at runtime, pass <code>role="alert"</code> when it is urgent. Otherwise render it inside a <code>role="status"</code> element that stays mounted.',
        ja: '途中で現れる Callout は、緊急なら <code>role="alert"</code> を渡す。そうでなければ、表示したままの <code>role="status"</code> の要素の中に置く。',
      },
    ],
    wcag: ['1.4.1', '4.1.3'],
  },
  card: {
    builtIn: [
      {
        en: 'Renders <code>&lt;div&gt;</code> elements with no role, so it adds nothing for assistive technology to read.',
        ja: 'role のない <code>&lt;div&gt;</code> だけを描画する。支援技術が読む情報は増やさない。',
      },
      {
        en: '<code>CardTitle</code> is a <code>&lt;div&gt;</code>, not a heading, so it does not change the page’s heading levels.',
        ja: '<code>CardTitle</code> は見出し要素ではなく <code>&lt;div&gt;</code> なので、ページの見出しのレベルを変えない。',
      },
    ],
    yourJob: [
      {
        en: 'When the title belongs in the document outline, nest a heading of the right level inside <code>CardTitle</code>.',
        ja: 'タイトルを文書の見出しにするときは、<code>CardTitle</code> の中に適切なレベルの見出し要素を入れる。',
      },
      {
        en: 'To expose the Card as a landmark, pass <code>role="region"</code> and point <code>aria-labelledby</code> at the <code>id</code> of <code>CardTitle</code>.',
        ja: 'Card をランドマークにするときは <code>role="region"</code> を渡す。<code>aria-labelledby</code> には <code>CardTitle</code> の <code>id</code> を指定する。',
      },
    ],
    wcag: ['1.3.1', '2.4.6'],
  },
  cellgroup: {
    builtIn: [
      {
        en: '<code>as="dl"</code> renders <code>label</code> as a <code>&lt;dt&gt;</code> and <code>value</code> as a <code>&lt;dd&gt;</code>, and <code>ul</code> or <code>ol</code> renders each cell as an <code>&lt;li&gt;</code>.',
        ja: '<code>as="dl"</code> では <code>label</code> が <code>&lt;dt&gt;</code>、<code>value</code> が <code>&lt;dd&gt;</code> になる。<code>ul</code> や <code>ol</code> では、各区画が <code>&lt;li&gt;</code> になる。',
      },
      {
        en: 'The label always comes first in the HTML, so it is read before the value even with <code>labelPosition="bottom"</code>. The <code>badge</code> follows the value.',
        ja: 'HTML ではラベルが常に先なので、<code>labelPosition="bottom"</code> でもラベル、値の順に読み上げられる。<code>badge</code> は値の後ろになる。',
      },
      {
        en: 'It adds no role, keyboard or focus behaviour. A focus ring on a control inside a cell is not clipped.',
        ja: 'role、キーボード操作、フォーカスの動きは足さない。区画の中の操作要素のフォーカスリングは欠けない。',
      },
    ],
    yourJob: [
      {
        en: 'Use <code>as="dl"</code> for label and value pairs. With <code>div</code> or <code>ul</code>, the two are linked only by reading order.',
        ja: 'ラベルと値の組には <code>as="dl"</code> を使う。<code>div</code> や <code>ul</code> では、ラベルと値は読み上げの順序でしか結び付かない。',
      },
      {
        en: 'In a <code>dl</code>, a cell without <code>label</code> and <code>value</code> must contain its own <code>&lt;dt&gt;</code> and <code>&lt;dd&gt;</code>.',
        ja: '<code>dl</code> で <code>label</code> と <code>value</code> のない区画には、<code>&lt;dt&gt;</code> と <code>&lt;dd&gt;</code> を自分で書く。',
      },
      {
        en: 'With <code>as="ul"</code> or <code>as="ol"</code>, pass <code>role="list"</code>. The preflight removes <code>list-style</code>, and Safari (VoiceOver) then drops the list semantics.',
        ja: '<code>as="ul"</code> や <code>as="ol"</code> では <code>role="list"</code> を渡す。preflight が <code>list-style</code> を外すので、Safari（VoiceOver）では一覧の意味が消える。',
      },
    ],
    wcag: ['1.3.1', '1.3.2'],
  },
  checkbox: {
    builtIn: [
      {
        en: 'Built on Radix Checkbox. It is exposed as <code>role="checkbox"</code>, and <code>indeterminate</code> sets <code>aria-checked="mixed"</code>.',
        ja: 'Radix の Checkbox を使っている。<code>role="checkbox"</code> として公開し、<code>indeterminate</code> では <code>aria-checked="mixed"</code> にする。',
      },
      {
        en: '<code>label</code> is tied to the control with <code>htmlFor</code>, so clicking the text toggles it too.',
        ja: '<code>label</code> は <code>htmlFor</code> でコントロールと関連付く。文字をクリックしても切り替わる。',
      },
      {
        en: 'Inside a Field, it takes the description, error, required and disabled states from the Field. Without its own <code>label</code>, the Field label names it.',
        ja: 'Field の中では、説明・エラー・必須・無効の状態を Field から受け取る。自身の <code>label</code> がなければ、Field のラベルが名前になる。',
      },
    ],
    yourJob: [
      {
        en: 'Give every Checkbox a name: its own <code>label</code>, a Field label, or <code>aria-label</code>.',
        ja: 'すべての Checkbox に名前を付ける。自身の <code>label</code>、Field のラベル、<code>aria-label</code> のいずれかを使う。',
      },
      {
        en: 'For several related checkboxes, wrap them in a FieldSet and state the question in <code>legend</code>.',
        ja: '関連する複数の Checkbox は FieldSet で包み、<code>legend</code> に設問を書く。',
      },
    ],
    keys: [
      {
        key: 'Tab',
        action: { en: 'Moves focus to the Checkbox.', ja: 'Checkbox にフォーカスを移す。' },
      },
      {
        key: 'Space',
        action: { en: 'Checks or unchecks it.', ja: 'チェックを付ける、または外す。' },
      },
    ],
    wcag: ['2.1.1', '3.3.2', '4.1.2'],
  },
  code: {
    builtIn: [
      {
        en: 'Renders a native <code>&lt;code&gt;</code> element. It adds no role, keyboard or focus behaviour.',
        ja: 'ネイティブの <code>&lt;code&gt;</code> 要素を描画する。role、キーボード操作、フォーカスの動きは足さない。',
      },
      {
        en: 'The text takes the colour of the text around it, and ligatures are off, so <code>!=</code> and <code>=&gt;</code> show each character.',
        ja: '文字の色は周りの文章と同じになる。合字は使わないので、<code>!=</code> や <code>=&gt;</code> は1文字ずつ表示される。',
      },
    ],
    yourJob: [
      {
        en: 'Do not rely on the typeface and the fill alone to say what a word is. Where it matters, say it in the sentence, as in “the <code>data-theme</code> attribute”.',
        ja: '語の種類を、書体と背景だけで伝えない。読み手に必要なときは、「<code>data-theme</code> 属性」のように文の中で書く。',
      },
      {
        en: 'Where 4.5:1 is required, do not use it in these: a light <code>solid</code> <code>warning</code> surface (4.37:1), <code>success</code> text on the dark hover surface (4.41:1), and <code>vermillion</code> text on the light <code>--color-surface-readonly</code> surface (4.46:1).',
        ja: '4.5:1 が必要な画面では、次の3つで使わない。light の <code>solid</code> の <code>warning</code> の面（4.37:1）、dark の hover の面の上の <code>success</code> の文字（4.41:1）、light の <code>--color-surface-readonly</code> の面の上の <code>vermillion</code> の文字（4.46:1）。',
      },
    ],
    wcag: ['1.3.1', '1.4.3'],
  },
  combobox: {
    builtIn: [
      {
        en: 'The trigger is <code>role="combobox"</code>. When the panel opens, focus moves to the search field and stays there, and the highlighted item is exposed through <code>aria-activedescendant</code>.',
        ja: 'トリガーは <code>role="combobox"</code>。パネルを開くとフォーカスは検索欄に移り、そこに留まる。強調中の項目は <code>aria-activedescendant</code> で支援技術に伝わる。',
      },
      {
        en: 'Inside a Field, the Field label names the trigger, the panel and the list. The trigger also takes <code>aria-describedby</code>, <code>aria-invalid</code> and <code>aria-required</code> from the Field.',
        ja: 'Field の中では、Field のラベルがトリガー・パネル・リストの名前になる。トリガーは <code>aria-describedby</code> / <code>aria-invalid</code> / <code>aria-required</code> も Field から受け取る。',
      },
      {
        en: '<code>ComboboxEmpty</code> stays mounted as a <code>role="status"</code> region, so its text is announced when nothing matches.',
        ja: '<code>ComboboxEmpty</code> は <code>role="status"</code> の領域として常に置かれる。一致する項目がなくなると、その文が読み上げられる。',
      },
    ],
    yourJob: [
      {
        en: 'Always put the trigger in <code>&lt;Field label="…"&gt;</code> or pass <code>aria-label</code>. The placeholder and the selected value never become its name.',
        ja: 'トリガーは必ず <code>&lt;Field label="…"&gt;</code> の中に置くか、<code>aria-label</code> を渡す。プレースホルダーや選択中の値は名前にならない。',
      },
      {
        en: 'Give the search field a translated <code>placeholder</code> or <code>aria-label</code>. Without either, it is named “Search” in English.',
        ja: '検索欄には翻訳した <code>placeholder</code> か <code>aria-label</code> を渡す。どちらもないと、名前は英語の “Search” になる。',
      },
      {
        en: 'When an item renders no text, such as an icon only, pass <code>textValue</code>. It is used for matching and on the trigger.',
        ja: '項目の中身が文字を含まないとき（アイコンだけなど）は、<code>textValue</code> を渡す。絞り込みとトリガーの表示に使われる。',
      },
    ],
    keys: [
      {
        key: 'Enter',
        action: {
          en: 'On the trigger, opens the panel. In the search field, selects the highlighted item and closes the panel.',
          ja: 'トリガーではパネルを開く。検索欄では強調中の項目を選んでパネルを閉じる。',
        },
      },
      {
        key: 'Space',
        action: { en: 'On the trigger, opens the panel.', ja: 'トリガーではパネルを開く。' },
      },
      {
        key: '↑ / ↓',
        action: {
          en: 'On the trigger, opens the panel. In the search field, moves the highlight to the previous or next item.',
          ja: 'トリガーではパネルを開く。検索欄では強調を前後の項目に移す。',
        },
      },
      {
        key: 'Esc',
        action: {
          en: 'Closes the panel without changing the value, and returns focus to the trigger.',
          ja: '値を変えずにパネルを閉じ、トリガーにフォーカスを戻す。',
        },
      },
      {
        key: 'Tab',
        action: {
          en: 'In the search field, closes the panel and returns focus to the trigger.',
          ja: '検索欄ではパネルを閉じてトリガーにフォーカスを戻す。',
        },
      },
    ],
    wcag: ['2.1.1', '3.3.2', '4.1.2', '4.1.3'],
  },
  datecalendar: {
    builtIn: [
      {
        en: 'Each month is a <code>role="grid"</code> table. Each day is a button named by the full date, weekday included, in the <code>locale</code> language.',
        ja: '各月は <code>role="grid"</code> の表で描画する。各日はボタンで、曜日を含む日付が <code>locale</code> の言語で名前になる。',
      },
      {
        en: 'Today carries <code>aria-current="date"</code>, and the selected day carries <code>aria-selected</code>.',
        ja: '今日には <code>aria-current="date"</code>、選択中の日には <code>aria-selected</code> を付ける。',
      },
      {
        en: 'The month heading is a live region, so a screen reader announces the new month when it changes.',
        ja: '月の見出しはライブリージョンなので、月が変わるとスクリーンリーダーが新しい月を読み上げる。',
      },
      {
        en: 'Days marked by <code>isDateDisabled</code> stay focusable so keyboard users can pass through them, but cannot be selected.',
        ja: '<code>isDateDisabled</code> で選べなくした日も、キーボードで通過できるようフォーカスは受け取る。選択はできない。',
      },
      {
        en: 'The <code>description</code> from <code>getDayInfo</code> is read after the date. <code>content</code> under the number is hidden from assistive technology.',
        ja: '<code>getDayInfo</code> の <code>description</code> は、日付に続けて読み上げられる。数字の下の <code>content</code> は、支援技術から隠している。',
      },
    ],
    yourJob: [
      {
        en: 'Name the calendar: place it in a Field with a <code>label</code>, or pass <code>aria-label</code>.',
        ja: 'カレンダーに名前を付ける。<code>label</code> のある Field の中に置くか、<code>aria-label</code> を渡す。',
      },
      {
        en: 'When you set <code>locale</code>, pass <code>labels</code> in the same language. The button names are English by default.',
        ja: '<code>locale</code> を指定したら、<code>labels</code> も同じ言語で渡す。ボタンの名前は、標準では英語になる。',
      },
      {
        en: 'Put what <code>content</code> shows in <code>description</code> too, and mark colored days with something besides color.',
        ja: '<code>content</code> に表示する内容は <code>description</code> にも書く。色を付ける日は、色のほかの印でも示す。',
      },
    ],
    keys: [
      {
        key: 'Tab',
        action: {
          en: 'Moves focus between the month buttons and one day in the grid.',
          ja: '前月・翌月のボタンと、表の中の 1 つの日の間でフォーカスを移す。',
        },
      },
      {
        key: '← / →',
        action: { en: 'Moves to the previous or next day.', ja: '前日・翌日に移る。' },
      },
      {
        key: '↑ / ↓',
        action: {
          en: 'Moves to the same weekday in the previous or next week.',
          ja: '前の週・次の週の同じ曜日に移る。',
        },
      },
      {
        key: 'PageUp / PageDown',
        action: {
          en: 'Moves to the previous or next month. With Shift, moves by a year.',
          ja: '前月・翌月に移る。Shift を押しながらだと、1 年ずつ移る。',
        },
      },
      {
        key: 'Home / End',
        action: {
          en: 'Moves to the first or last day of the week.',
          ja: '週の最初・最後の日に移る。',
        },
      },
      {
        key: 'Enter / Space',
        action: { en: 'Selects the focused day.', ja: 'フォーカスのある日を選ぶ。' },
      },
    ],
    wcag: ['2.1.1', '4.1.2', '4.1.3'],
  },
  datepicker: {
    builtIn: [
      {
        en: 'Inside a Field, the Field label names the input. In DateRangePicker it names the <code>role="group"</code>, and the two inputs are named “Start date” and “End date” by default.',
        ja: 'Field の中では、Field のラベルが入力欄の名前になる。DateRangePicker では、Field のラベルが <code>role="group"</code> の名前になる。2 つの入力欄の名前は標準で「Start date」と「End date」になる。',
      },
      {
        en: 'The calendar button and the panel it opens are named “Choose date” by default.',
        ja: 'カレンダーのボタンと、それが開くパネルの名前は、標準で「Choose date」になる。',
      },
      {
        en: 'Opening with the button or Alt+↓ moves focus to the selected day. Esc returns focus to the input or button that opened the panel.',
        ja: 'ボタンか Alt + ↓ で開くと、選択中の日にフォーカスが移る。Esc で閉じると、開いたときの入力欄かボタンにフォーカスが戻る。',
      },
      {
        en: 'A typed date that is not valid sets <code>aria-invalid</code> on the input once focus leaves it.',
        ja: '無効な日付を入力すると、フォーカスが離れたあとで入力欄に <code>aria-invalid</code> を付ける。',
      },
    ],
    yourJob: [
      {
        en: 'Place the picker in a Field with a <code>label</code>. Outside a Field, pass <code>aria-label</code>.',
        ja: '<code>label</code> のある Field の中に置く。Field の外では <code>aria-label</code> を渡す。',
      },
      {
        en: 'With a non-English <code>locale</code>, pass <code>labels</code> in the same language. The button and input names are English by default.',
        ja: '英語以外の <code>locale</code> では、<code>labels</code> も同じ言語で渡す。ボタンや入力欄の名前は、標準では英語になる。',
      },
      {
        en: 'State the expected format, such as <code>YYYY-MM-DD</code>, in the Field <code>description</code>. The placeholder disappears once the user types.',
        ja: '<code>YYYY-MM-DD</code> などの入力形式は、Field の <code>description</code> に書く。プレースホルダーは入力すると消える。',
      },
      {
        en: 'With <code>getDayInfo</code>, put what <code>content</code> shows in <code>description</code> too, and mark colored days with something besides color.',
        ja: '<code>getDayInfo</code> を使うときは、<code>content</code> に表示する内容を <code>description</code> にも書き、色を付ける日は色のほかの印でも示す。',
      },
    ],
    keys: [
      {
        key: 'Alt + ↓',
        action: {
          en: 'In the input, opens the calendar and moves focus to the selected day.',
          ja: '入力欄で押すと、カレンダーを開き、選択中の日にフォーカスを移す。',
        },
      },
      {
        key: '← / → / ↑ / ↓',
        action: {
          en: 'In the calendar, moves by day or by week, as in DateCalendar.',
          ja: 'カレンダーの中で、DateCalendar と同じく日単位・週単位で移る。',
        },
      },
      {
        key: 'Enter / Space',
        action: { en: 'Picks the focused day.', ja: 'フォーカスのある日を選ぶ。' },
      },
      {
        key: 'Esc',
        action: {
          en: 'Closes the panel and returns focus to the input or button that opened it.',
          ja: 'パネルを閉じ、開いたときの入力欄かボタンにフォーカスを戻す。',
        },
      },
    ],
    wcag: ['2.1.1', '2.4.3', '3.3.1', '3.3.2', '4.1.2'],
  },
  dialog: {
    builtIn: [
      {
        en: '<code>title</code> becomes the dialog’s accessible name, and <code>description</code> its description.',
        ja: '<code>title</code> がダイアログのアクセシブルネームに、<code>description</code> が説明になる。',
      },
      {
        en: 'On open, focus moves to the first focusable element in the body, or else to the action button. While open, Tab stays inside the dialog.',
        ja: '開くと、本文の最初のフォーカス可能な要素にフォーカスが移る。本文になければ、実行ボタンに移る。開いている間、Tab での移動はダイアログの中にとどまる。',
      },
      {
        en: 'On close, focus returns to the element that was focused before the dialog opened, usually the button that opened it.',
        ja: '閉じると、開く前にフォーカスしていた要素（多くは開くボタン）にフォーカスが戻る。',
      },
      {
        en: 'While open, the rest of the page is hidden from assistive technology.',
        ja: '開いている間、ページのほかの部分は支援技術から隠れる。',
      },
      {
        en: 'While a footer button has <code>isLoading</code>, neither Esc, the overlay nor the close button dismisses the dialog.',
        ja: 'フッターのボタンが <code>isLoading</code> の間は、Esc・オーバーレイ・閉じるボタンのどれでも閉じない。',
      },
    ],
    yourJob: [
      {
        en: 'An element with <code>autoFocus</code> in the body keeps Dialog from recording what was focused before it opened. In that case, focus the element that opened the dialog yourself after it closes.',
        ja: '本文に <code>autoFocus</code> の要素があると、Dialog は開く前のフォーカスの位置を記録できない。その場合は、閉じたあと、ダイアログを開いた要素に自分でフォーカスを戻す。',
      },
      {
        en: 'Write the question or task in <code>title</code>, and name <code>actionButton</code> after the action, such as “Delete”.',
        ja: '<code>title</code> には問いや作業の内容を書く。<code>actionButton</code> には「削除」のように操作の名前を付ける。',
      },
    ],
    keys: [
      {
        key: 'Tab / Shift + Tab',
        action: {
          en: 'Moves focus between the elements in the dialog.',
          ja: 'ダイアログの中の要素の間でフォーカスを移す。',
        },
      },
      {
        key: 'Enter / Space',
        action: { en: 'Activates the focused button.', ja: 'フォーカスのあるボタンを押す。' },
      },
      {
        key: 'Esc',
        action: {
          en: 'Closes the dialog, unless a footer button is loading.',
          ja: 'ダイアログを閉じる。フッターのボタンが処理中のときは閉じない。',
        },
      },
    ],
    wcag: ['2.1.1', '2.1.2', '2.4.3', '4.1.2'],
  },
  dropdownmenu: {
    builtIn: [
      {
        en: 'Built on Radix DropdownMenu. The menu and its items carry the <code>menu</code>, <code>menuitem</code>, <code>menuitemcheckbox</code> and <code>menuitemradio</code> roles.',
        ja: 'Radix の DropdownMenu を使っている。メニューと項目には <code>menu</code> / <code>menuitem</code> / <code>menuitemcheckbox</code> / <code>menuitemradio</code> の role が付く。',
      },
      {
        en: 'By default, focus stays in the menu while it is open. Closing returns focus to the trigger.',
        ja: '標準では、開いている間フォーカスはメニューの中にとどまる。閉じるとトリガーにフォーカスが戻る。',
      },
      {
        en: 'Item icons are hidden from assistive technology.',
        ja: '項目のアイコンは支援技術からは隠れる。',
      },
    ],
    yourJob: [
      {
        en: 'For an icon-only trigger, give its Button an <code>aria-label</code>.',
        ja: 'アイコンだけのトリガーには、その Button に <code>aria-label</code> を付ける。',
      },
      {
        en: 'When an item’s children are not plain text, pass <code>textValue</code> so typeahead still matches.',
        ja: '項目の中身がプレーンテキストでないときは、文字入力で項目を探せるよう <code>textValue</code> を渡す。',
      },
      {
        en: '<code>DropdownMenuShortcut</code> only displays the keys. Implement the shortcut itself in your app.',
        ja: '<code>DropdownMenuShortcut</code> はキーを表示するだけで、ショートカットは登録しない。キー操作は利用側で実装する。',
      },
    ],
    keys: [
      {
        key: 'Enter / Space',
        action: {
          en: 'On the trigger, opens the menu and focuses the first item. On an item, activates it.',
          ja: 'トリガーではメニューを開き、最初の項目にフォーカスを移す。項目ではその項目を実行する。',
        },
      },
      {
        key: '↑ / ↓',
        action: {
          en: 'Moves to the previous or next item. ↓ on the trigger opens the menu.',
          ja: '前後の項目に移る。トリガーで ↓ を押すと、メニューを開く。',
        },
      },
      {
        key: '→ / ←',
        action: {
          en: 'On an item with a submenu, opens or closes the submenu.',
          ja: 'サブメニューを持つ項目で、サブメニューを開く・閉じる。',
        },
      },
      {
        key: 'Esc',
        action: {
          en: 'Closes the menu and returns focus to the trigger.',
          ja: 'メニューを閉じ、トリガーにフォーカスを戻す。',
        },
      },
      {
        key: 'A–Z',
        action: {
          en: 'Moves to the item whose text starts with the typed letter.',
          ja: '入力した文字で始まる項目に移る。',
        },
      },
    ],
    wcag: ['2.1.1', '2.4.3', '4.1.2'],
  },
  emptystate: {
    builtIn: [
      {
        en: '<code>title</code> renders as a heading element, <code>&lt;h2&gt;</code> by default.',
        ja: '<code>title</code> は見出し要素として描画する。標準は <code>&lt;h2&gt;</code>。',
      },
      {
        en: 'The icon is decorative and hidden from assistive technology.',
        ja: 'アイコンは飾りとして扱い、支援技術からは隠れる。',
      },
      {
        en: 'It has no role, so an empty state present from the start is read as ordinary content.',
        ja: 'role を持たないので、最初から表示されている EmptyState は通常の内容として読まれる。',
      },
    ],
    yourJob: [
      {
        en: 'Set <code>headingLevel</code> to fit the page outline.',
        ja: '<code>headingLevel</code> はページの見出し構造に合わせて指定する。',
      },
      {
        en: 'Say what is empty in <code>title</code>. The icon carries no meaning.',
        ja: '何がないのかは <code>title</code> に書く。アイコンは意味を伝えない。',
      },
      {
        en: 'When it appears at runtime, wrap it in a <code>role="status"</code> element that stays mounted.',
        ja: 'EmptyState が途中で現れるなら、表示したままの <code>role="status"</code> の要素で包む。',
      },
    ],
    wcag: ['1.1.1', '1.3.1', '4.1.3'],
  },
  field: {
    builtIn: [
      {
        en: '<code>label</code> renders a <code>&lt;label&gt;</code> tied to the control with <code>htmlFor</code>.',
        ja: '<code>label</code> は、<code>htmlFor</code> でコントロールと関連付いた <code>&lt;label&gt;</code> を描画する。',
      },
      {
        en: '<code>description</code> and <code>error</code> are linked to the control with <code>aria-describedby</code>.',
        ja: '<code>description</code> と <code>error</code> は、<code>aria-describedby</code> でコントロールに関連付く。',
      },
      {
        en: 'The error state sets <code>aria-invalid</code> on the control, and <code>required</code> sets <code>aria-required</code>.',
        ja: 'エラー状態ではコントロールに <code>aria-invalid</code> を付け、<code>required</code> では <code>aria-required</code> を付ける。',
      },
      {
        en: 'The <code>requiredLabel</code> and <code>optionalLabel</code> Badges are <code>aria-hidden</code> and sit outside the <code>&lt;label&gt;</code>, so they are not part of the control’s name.',
        ja: '<code>requiredLabel</code> と <code>optionalLabel</code> の Badge は <code>aria-hidden</code> で、<code>&lt;label&gt;</code> の外にある。コントロールの名前には含まれない。',
      },
    ],
    yourJob: [
      {
        en: 'Give every control a <code>label</code>. A placeholder disappears as soon as the user types, so it cannot replace one.',
        ja: 'すべてのコントロールに <code>label</code> を付ける。プレースホルダーは入力すると消えるので、ラベルの代わりにならない。',
      },
      {
        en: 'Write <code>error</code> so it says how to fix the value.',
        ja: '<code>error</code> には値の直し方が分かる文を書く。',
      },
      {
        en: 'The error text is not announced when it appears. After a failed submit, move focus to the first field in error.',
        ja: 'エラーの文は、表示されただけでは読み上げられない。送信に失敗したら、エラーのある最初のフィールドにフォーカスを移す。',
      },
      {
        en: 'The <code>tooltip</code> text is not linked to the control. Put anything needed to fill in the field in <code>description</code>.',
        ja: '<code>tooltip</code> の文はコントロールに関連付かない。入力に必要な情報は <code>description</code> に書く。',
      },
      {
        en: 'DateCalendar and DateRangeCalendar cannot take <code>aria-required</code>. With <code>requiredLabel</code>, pass the requirement as text through <code>aria-describedby</code>.',
        ja: 'DateCalendar と DateRangeCalendar には <code>aria-required</code> を付けられない。<code>requiredLabel</code> を使うときは、必須であることを <code>aria-describedby</code> の文で伝える。',
      },
    ],
    wcag: ['1.3.1', '3.3.1', '3.3.2', '3.3.3', '4.1.2'],
  },
  fieldset: {
    builtIn: [
      {
        en: 'Renders a native <code>&lt;fieldset&gt;</code>, so <code>legend</code> names the group for assistive technology.',
        ja: 'ネイティブの <code>&lt;fieldset&gt;</code> を描画する。<code>legend</code> がグループの名前として支援技術に伝わる。',
      },
      {
        en: '<code>description</code> and the group <code>error</code> are linked to the fieldset with <code>aria-describedby</code>.',
        ja: '<code>description</code> とグループの <code>error</code> は、<code>aria-describedby</code> で fieldset に関連付く。',
      },
      {
        en: '<code>disabled</code> uses the native attribute, which disables every control inside.',
        ja: '<code>disabled</code> はネイティブの属性を使うので、中のすべてのコントロールが無効になる。',
      },
    ],
    yourJob: [
      {
        en: 'Set <code>legend</code> when the fields form one question, such as an address.',
        ja: '住所のように、ひとつの設問を構成するフィールドには <code>legend</code> を付ける。',
      },
      {
        en: 'Still give each Field inside its own <code>label</code>. The legend names the group, not each control.',
        ja: '中の各 Field にも <code>label</code> を付ける。legend はグループの名前で、個々のコントロールの名前にはならない。',
      },
    ],
    wcag: ['1.3.1', '3.3.2'],
  },
  flex: {
    builtIn: [
      {
        en: 'It has no role, name or keyboard behaviour of its own. Those come from the element <code>as</code> renders.',
        ja: '自分の role・名前・キーボード操作は持たない。これらは <code>as</code> で描画した要素から得る。',
      },
      {
        en: 'It has no reverse direction, so the visual order always matches the DOM and focus order.',
        ja: '逆向きの方向はないので、見た目の順序は、DOM とフォーカスの順序と必ず一致する。',
      },
    ],
    yourJob: [
      {
        en: 'With <code>as="ul"</code> or <code>as="ol"</code>, pass <code>role="list"</code> yourself and make every child an <code>&lt;li&gt;</code>. Without it, Safari (VoiceOver) drops the list semantics.',
        ja: '<code>as="ul"</code> や <code>as="ol"</code> にするときは、<code>role="list"</code> を自分で渡し、子はすべて <code>&lt;li&gt;</code> にする。渡さないと、Safari（VoiceOver）では一覧の意味が消える。',
      },
      {
        en: 'Give <code>as="section"</code> an <code>aria-label</code> or <code>aria-labelledby</code>, or it is not a landmark. Give <code>as="nav"</code> an <code>aria-label</code> when the page has more than one navigation.',
        ja: '<code>as="section"</code> には <code>aria-label</code> か <code>aria-labelledby</code> を渡す。渡さないとランドマークにならない。ページにナビゲーションが複数あるときは、<code>as="nav"</code> に <code>aria-label</code> を渡す。',
      },
    ],
    wcag: ['1.3.1', '1.3.2', '2.4.3'],
  },
  grid: {
    builtIn: [
      {
        en: 'It has no role, name or keyboard behaviour of its own. Those come from the element <code>as</code> renders.',
        ja: '自分の role・名前・キーボード操作は持たない。これらは <code>as</code> で描画した要素から得る。',
      },
    ],
    yourJob: [
      {
        en: 'With <code>as="ul"</code> or <code>as="ol"</code>, pass <code>role="list"</code> yourself and make every child an <code>&lt;li&gt;</code>. Without it, Safari (VoiceOver) drops the list semantics.',
        ja: '<code>as="ul"</code> や <code>as="ol"</code> にするときは、<code>role="list"</code> を自分で渡し、子はすべて <code>&lt;li&gt;</code> にする。渡さないと、Safari（VoiceOver）では一覧の意味が消える。',
      },
      {
        en: 'Give <code>as="section"</code> an <code>aria-label</code> or <code>aria-labelledby</code>, or it is not a landmark. Give <code>as="nav"</code> an <code>aria-label</code> when the page has more than one navigation.',
        ja: '<code>as="section"</code> には <code>aria-label</code> か <code>aria-labelledby</code> を渡す。渡さないとランドマークにならない。ページにナビゲーションが複数あるときは、<code>as="nav"</code> に <code>aria-label</code> を渡す。',
      },
    ],
    wcag: ['1.3.1'],
  },
  icon: {
    builtIn: [
      {
        en: 'With no label, it is decorative and carries <code>aria-hidden="true"</code>.',
        ja: 'ラベルがなければ装飾として扱い、<code>aria-hidden="true"</code> を付ける。',
      },
      {
        en: 'With <code>aria-label</code> or <code>aria-labelledby</code>, it carries <code>role="img"</code> and is read by that name.',
        ja: '<code>aria-label</code> か <code>aria-labelledby</code> があれば <code>role="img"</code> を付け、その名前で読まれる。',
      },
      {
        en: 'An empty <code>aria-label</code> does not count as a label.',
        ja: '空の <code>aria-label</code> はラベルとして扱わない。',
      },
    ],
    yourJob: [
      {
        en: 'When the icon carries meaning on its own, give it an <code>aria-label</code>.',
        ja: 'アイコン単体で意味を伝えるときは、<code>aria-label</code> を付ける。',
      },
      {
        en: 'An Icon is not interactive. For a clickable icon, use <code>&lt;Button icon={…} /&gt;</code> with an <code>aria-label</code>.',
        ja: 'Icon は操作できない。クリックできるアイコンには、<code>aria-label</code> を付けた <code>&lt;Button icon={…} /&gt;</code> を使う。',
      },
    ],
    wcag: ['1.1.1'],
  },
  input: {
    builtIn: [
      {
        en: 'Renders a native <code>&lt;input&gt;</code>. Inside a Field, the Field label names it.',
        ja: 'ネイティブの <code>&lt;input&gt;</code> を描画する。Field の中では、Field のラベルが名前になる。',
      },
      {
        en: 'Inside a Field, it takes <code>aria-describedby</code>, <code>aria-invalid</code> and <code>aria-required</code> from the Field.',
        ja: 'Field の中では、<code>aria-describedby</code> / <code>aria-invalid</code> / <code>aria-required</code> を Field から受け取る。',
      },
      {
        en: 'The <code>iconLeft</code> and <code>iconRight</code> icons are hidden from assistive technology.',
        ja: '<code>iconLeft</code> と <code>iconRight</code> のアイコンは、支援技術からは隠れる。',
      },
    ],
    yourJob: [
      {
        en: 'Place Input inside a Field with a <code>label</code>, or pass <code>aria-label</code>.',
        ja: 'Input は <code>label</code> のある Field の中に置くか、<code>aria-label</code> を渡す。',
      },
      {
        en: 'The <code>textLeft</code> and <code>textRight</code> text is not part of the input’s name. When the unit matters, put it in the label too.',
        ja: '<code>textLeft</code> と <code>textRight</code> の文字は、入力欄の名前に含まれない。単位が重要なら、ラベルにも書く。',
      },
      {
        en: 'For the user’s own data, such as an email address, set <code>autoComplete</code> so the browser can fill it in.',
        ja: 'メールアドレスなど利用者自身の情報の欄には、<code>autoComplete</code> を指定する。ブラウザーが自動で入力できるようになる。',
      },
    ],
    wcag: ['1.3.1', '1.3.5', '3.3.2', '4.1.2'],
  },
  multiselect: {
    builtIn: [
      {
        en: 'The input in the field is <code>role="combobox"</code>. Focus stays there while the panel is open, and the highlighted option is exposed through <code>aria-activedescendant</code>. The list is <code>aria-multiselectable</code>.',
        ja: '入力欄の中の input は <code>role="combobox"</code>。パネルを開いてもフォーカスはそこに留まり、強調中の項目は <code>aria-activedescendant</code> で伝わる。一覧には <code>aria-multiselectable</code> が付く。',
      },
      {
        en: 'Inside a Field, the Field label names the input, the panel, the list and the chosen values.',
        ja: 'Field の中では、Field のラベルが入力欄・パネル・一覧・選んだ値の一覧の名前になる。',
      },
      {
        en: 'Selecting, removing and reaching <code>max</code> are announced through a <code>role="status"</code> region.',
        ja: '選択、削除、<code>max</code> への到達は、<code>role="status"</code> の領域で読み上げられる。',
      },
    ],
    yourJob: [
      {
        en: 'Put it in <code>&lt;Field label="…"&gt;</code> or pass <code>aria-label</code> to MultiSelectTrigger.',
        ja: '<code>&lt;Field label="…"&gt;</code> の中に置くか、MultiSelectTrigger に <code>aria-label</code> を渡す。',
      },
      {
        en: 'The announcements and button names are in English. On a page in another language, pass <code>labels</code> to MultiSelectTrigger.',
        ja: '読み上げの文言とボタンの名前は英語である。日本語のページでは、MultiSelectTrigger に <code>labels</code> を渡す。',
      },
      {
        en: 'When an item renders no text, such as an icon only, pass <code>textValue</code>.',
        ja: '項目の中身が文字を含まないとき（アイコンだけなど）は、<code>textValue</code> を渡す。',
      },
    ],
    keys: [
      {
        key: '↑ / ↓',
        action: {
          en: 'Opens the panel, then moves the highlight to the previous or next option.',
          ja: 'パネルを開く。開いているときは、強調を前後の項目に移す。',
        },
      },
      {
        key: 'Enter',
        action: {
          en: 'Selects or removes the highlighted option. Without <code>searchable</code>, it also opens the panel.',
          ja: '強調中の項目を選ぶ、または外す。<code>searchable</code> でないときは、パネルを開くこともできる。',
        },
      },
      {
        key: 'Space',
        action: {
          en: 'Without <code>searchable</code>, opens the panel, then selects or removes the highlighted option.',
          ja: '<code>searchable</code> でないときに、パネルを開く。開いているときは、強調中の項目を選ぶか外す。',
        },
      },
      {
        key: 'Backspace',
        action: {
          en: 'With nothing typed, removes the last value.',
          ja: '何も入力していないときに、最後の値を外す。',
        },
      },
      { key: 'Esc', action: { en: 'Closes the panel.', ja: 'パネルを閉じる。' } },
      {
        key: 'Tab',
        action: {
          en: 'Closes the panel and moves on. The × buttons of the tags are not in the Tab order.',
          ja: 'パネルを閉じて次の要素に移る。タグの × ボタンには Tab で移れない。',
        },
      },
    ],
    wcag: ['2.1.1', '3.3.2', '4.1.2', '4.1.3'],
  },
  pageheader: {
    builtIn: [
      {
        en: '<code>title</code> renders as a heading element, <code>&lt;h1&gt;</code> by default.',
        ja: '<code>title</code> は見出し要素として描画する。標準は <code>&lt;h1&gt;</code>。',
      },
      {
        en: 'The breadcrumb comes before the title in the DOM, so the reading order matches the visual order. On a narrow screen, the actions move below the title and keep their place in the order.',
        ja: 'パンくずリストは DOM でもタイトルの前に置かれるので、読み上げの順序と見た目の順序が一致する。幅が狭い画面でアクションがタイトルの下に移っても、順序は変わらない。',
      },
      {
        en: 'It has no role and renders no <code>&lt;header&gt;</code>, so it adds no landmark. The <code>Breadcrumb</code> brings its own <code>&lt;nav&gt;</code>.',
        ja: 'role を持たず、<code>&lt;header&gt;</code> も描画しないので、ランドマークは増えない。<code>Breadcrumb</code> は自前の <code>&lt;nav&gt;</code> を持つ。',
      },
    ],
    yourJob: [
      {
        en: 'Set <code>headingLevel</code> to fit the page outline. The page’s title is normally its one <code>h1</code>.',
        ja: '<code>headingLevel</code> はページの見出し構造に合わせて指定する。ページのタイトルは、ふつうそのページの唯一の <code>h1</code> にする。',
      },
      {
        en: 'Wrap it in <code>&lt;header&gt;</code> or <code>&lt;main&gt;</code> when it should be a landmark. A <code>&lt;header&gt;</code> is a banner only at the top level of the page.',
        ja: 'ランドマークにしたいときは、<code>&lt;header&gt;</code> か <code>&lt;main&gt;</code> で包む。<code>&lt;header&gt;</code> が banner になるのは、ページの最上位にあるときだけ。',
      },
      {
        en: 'Name the <code>Breadcrumb</code> with <code>aria-label</code> in the language of the page.',
        ja: '<code>Breadcrumb</code> には、ページの言語の文言で <code>aria-label</code> を渡す。',
      },
    ],
    wcag: ['1.3.1', '2.4.6'],
  },
  popover: {
    builtIn: [
      {
        en: 'Built on Radix Popover. The trigger carries <code>aria-expanded</code> and <code>aria-controls</code>, and the panel is <code>role="dialog"</code>.',
        ja: 'Radix の Popover を使っている。トリガーには <code>aria-expanded</code> と <code>aria-controls</code> が付き、パネルは <code>role="dialog"</code> になる。',
      },
      {
        en: 'Opening moves focus into the panel. Esc closes it and returns focus to the trigger.',
        ja: '開くとパネルにフォーカスが移る。Esc で閉じると、トリガーにフォーカスが戻る。',
      },
      {
        en: 'It is non-modal by default: Tab can leave the panel, and the page stays usable.',
        ja: '標準ではモーダルではない。Tab でパネルの外に出られ、ページも操作できる。',
      },
    ],
    yourJob: [
      {
        en: 'Name the panel with <code>aria-label</code> or <code>aria-labelledby</code> on <code>PopoverContent</code>. Popover has no title part.',
        ja: '<code>PopoverContent</code> に <code>aria-label</code> か <code>aria-labelledby</code> を渡し、パネルに名前を付ける。Popover にはタイトル用のコンポーネントがない。',
      },
      {
        en: 'For an icon-only trigger, give its Button an <code>aria-label</code>.',
        ja: 'アイコンだけのトリガーには、その Button に <code>aria-label</code> を付ける。',
      },
      {
        en: 'Set <code>modal</code> when focus must stay in the panel until it closes.',
        ja: '閉じるまでフォーカスをパネルの中にとどめたいときは、<code>modal</code> を指定する。',
      },
    ],
    keys: [
      {
        key: 'Enter / Space',
        action: {
          en: 'On the trigger, opens or closes the panel.',
          ja: 'トリガーで、パネルを開く・閉じる。',
        },
      },
      {
        key: 'Tab / Shift + Tab',
        action: {
          en: 'Moves focus between the elements in the panel. Unless <code>modal</code> is set, focus can leave it.',
          ja: 'パネルの中の要素の間でフォーカスを移す。<code>modal</code> でなければ、パネルの外にも移る。',
        },
      },
      {
        key: 'Esc',
        action: {
          en: 'Closes the panel and returns focus to the trigger.',
          ja: 'パネルを閉じ、トリガーにフォーカスを戻す。',
        },
      },
    ],
    wcag: ['2.1.1', '2.4.3', '4.1.2'],
  },
  progress: {
    builtIn: [
      {
        en: 'Built on the native <code>&lt;progress&gt;</code>. The browser supplies the <code>progressbar</code> role and the value.',
        ja: 'ブラウザ標準の <code>&lt;progress&gt;</code> を使っている。<code>progressbar</code> の role と値はブラウザが与える。',
      },
      {
        en: 'The default announcement is a percentage, “60%”.',
        ja: '読み上げは標準では「60%」のような割合になる。',
      },
      {
        en: 'In development, it warns once when no <code>aria-label</code>, <code>aria-labelledby</code> or <code>&lt;label&gt;</code> names it.',
        ja: '開発時に <code>aria-label</code>・<code>aria-labelledby</code>・<code>&lt;label&gt;</code> のどれにも名前がないと、一度だけ警告を出す。',
      },
      {
        en: 'Under <code>prefers-reduced-motion: reduce</code>, the indeterminate bar pulses in place instead of sliding.',
        ja: '<code>prefers-reduced-motion: reduce</code> の環境では、不確定のバーは流れずその場で明滅する。',
      },
    ],
    yourJob: [
      {
        en: 'Name it with <code>aria-label</code>, <code>aria-labelledby</code> or a <code>&lt;label htmlFor&gt;</code>. axe does not report a native <code>&lt;progress&gt;</code> with no name.',
        ja: '<code>aria-label</code>・<code>aria-labelledby</code>・<code>&lt;label htmlFor&gt;</code> のどれかで名前を付ける。名前のない <code>&lt;progress&gt;</code> を axe は報告しない。',
      },
      {
        en: 'To read steps, pass <code>aria-valuetext</code>, such as “3 of 5 steps”.',
        ja: '段階として読ませるときは、<code>aria-valuetext</code>（「5 段階のうち 3」など）を渡す。',
      },
      {
        en: 'Progress does not announce changes. For a completion message, keep a <code>role="status"</code> region mounted.',
        ja: 'Progress は値の変化を通知しない。完了を知らせるときは、<code>role="status"</code> の領域を残したまま表示を書き換える。',
      },
    ],
    wcag: ['1.3.1', '4.1.2', '4.1.3'],
  },
  radio: {
    builtIn: [
      {
        en: 'Built on Radix RadioGroup. The group is <code>role="radiogroup"</code>, and only one radio in it is in the Tab order.',
        ja: 'Radix の RadioGroup を使っている。グループは <code>role="radiogroup"</code> で、Tab キーで止まるラジオボタンは 1 つだけになる。',
      },
      {
        en: 'Inside a Field, the Field label names the group through <code>aria-labelledby</code>.',
        ja: 'Field の中では、<code>aria-labelledby</code> で Field のラベルがグループの名前になる。',
      },
      {
        en: 'Each Radio’s <code>label</code> is tied to it with <code>htmlFor</code>.',
        ja: '各 Radio の <code>label</code> は、<code>htmlFor</code> でそのラジオボタンと関連付く。',
      },
    ],
    yourJob: [
      {
        en: 'Name the group: place RadioGroup in a Field with a <code>label</code>, or pass <code>aria-label</code>.',
        ja: 'グループに名前を付ける。RadioGroup を <code>label</code> のある Field の中に置くか、<code>aria-label</code> を渡す。',
      },
      {
        en: 'Give every Radio a <code>label</code>.',
        ja: 'すべての Radio に <code>label</code> を付ける。',
      },
    ],
    keys: [
      {
        key: 'Tab',
        action: {
          en: 'Moves focus to the selected radio, or to the first one when none is selected.',
          ja: '選択中のラジオボタンにフォーカスを移す。選択がなければ、最初のものに移る。',
        },
      },
      {
        key: '↑ / ↓ / ← / →',
        action: {
          en: 'Moves to the previous or next radio and selects it.',
          ja: '前後のラジオボタンに移り、それを選ぶ。',
        },
      },
      {
        key: 'Space',
        action: {
          en: 'Selects the focused radio.',
          ja: 'フォーカスのあるラジオボタンを選ぶ。',
        },
      },
    ],
    wcag: ['1.3.1', '2.1.1', '4.1.2'],
  },
  select: {
    builtIn: [
      {
        en: 'Built on Radix Select. The trigger is <code>role="combobox"</code>, and focus returns to it when the list closes.',
        ja: 'Radix の Select を使っている。トリガーは <code>role="combobox"</code> で、一覧を閉じるとトリガーにフォーカスが戻る。',
      },
      {
        en: 'Inside a Field, the Field label names the trigger, which also takes <code>aria-describedby</code>, <code>aria-invalid</code> and <code>aria-required</code> from the Field.',
        ja: 'Field の中では、Field のラベルがトリガーの名前になる。<code>aria-describedby</code> / <code>aria-invalid</code> / <code>aria-required</code> も Field から受け取る。',
      },
    ],
    yourJob: [
      {
        en: 'Always put the trigger in <code>&lt;Field label="…"&gt;</code> or pass <code>aria-label</code>. The placeholder and the selected value never become its name.',
        ja: 'トリガーは必ず <code>&lt;Field label="…"&gt;</code> の中に置くか、<code>aria-label</code> を渡す。プレースホルダーや選択中の値は名前にならない。',
      },
      {
        en: 'When an item’s children are not plain text, pass <code>textValue</code> so typeahead still matches.',
        ja: '項目の中身がプレーンテキストでないときは、文字入力で項目を探せるよう <code>textValue</code> を渡す。',
      },
    ],
    keys: [
      {
        key: 'Enter / Space',
        action: {
          en: 'On the trigger, opens the list. On an item, selects it and closes the list.',
          ja: 'トリガーでは一覧を開く。項目ではその項目を選んで一覧を閉じる。',
        },
      },
      {
        key: '↑ / ↓',
        action: {
          en: 'On the trigger, opens the list. In the list, moves to the previous or next item.',
          ja: 'トリガーでは一覧を開く。一覧の中では前後の項目に移る。',
        },
      },
      {
        key: 'Esc',
        action: {
          en: 'Closes the list without changing the value, and returns focus to the trigger.',
          ja: '値を変えずに一覧を閉じ、トリガーにフォーカスを戻す。',
        },
      },
      {
        key: 'A–Z',
        action: {
          en: 'In the list, moves to the item whose text starts with the typed letter.',
          ja: '一覧の中で、入力した文字で始まる項目に移る。',
        },
      },
    ],
    wcag: ['2.1.1', '3.3.2', '4.1.2'],
  },
  separator: {
    builtIn: [
      {
        en: 'By default it is decorative and hidden from assistive technology.',
        ja: '標準では装飾として扱い、支援技術からは隠れる。',
      },
      {
        en: 'With <code>decorative={false}</code>, it is exposed as <code>role="separator"</code>.',
        ja: '<code>decorative={false}</code> では、<code>role="separator"</code> として公開する。',
      },
    ],
    yourJob: [
      {
        en: 'Set <code>decorative={false}</code> only when the line marks a real boundary between sections.',
        ja: '線が内容の区切りそのものを示すときだけ、<code>decorative={false}</code> にする。',
      },
      {
        en: 'Do not rely on the line alone to show structure. Mark sections with headings.',
        ja: '線だけで内容の構造を示さない。セクションの区切りは見出しで示す。',
      },
    ],
    wcag: ['1.3.1'],
  },
  sidebar: {
    builtIn: [
      {
        en: 'Renders a <code>&lt;nav&gt;</code> with one <code>&lt;ul&gt;</code> per group. The group’s <code>label</code> names its list.',
        ja: '<code>&lt;nav&gt;</code> の中に、グループごとの <code>&lt;ul&gt;</code> を描画する。グループの <code>label</code> がその一覧の名前になる。',
      },
      {
        en: 'The current page is marked by a bar and a heavier weight as well as a background, so it does not depend on color.',
        ja: '現在のページは背景のほかに左端の線と文字の太さでも示す。色だけに頼らない。',
      },
      {
        en: 'A count is read as part of the link’s name, as in “Inbox 12”. The icon is hidden from assistive technology.',
        ja: '件数は「受信箱 12」のように、リンクの名前の一部として読み上げられる。アイコンは支援技術からは隠れる。',
      },
      {
        en: 'With <code>formatCount</code>, the text it returns is both what is shown and part of the link’s name (“Inbox 99+”), so a voice-control user can say what they see (WCAG 2.5.3).',
        ja: '<code>formatCount</code> を使うと、返した文字列が見た目とリンクの名前（「受信箱 99+」）の両方になる。音声操作の利用者は、見えている文字をそのまま言える（WCAG 2.5.3）。',
      },
    ],
    yourJob: [
      {
        en: 'Name the Sidebar with <code>aria-label</code> or <code>aria-labelledby</code>. It has no default name, and a page often has more than one <code>&lt;nav&gt;</code>.',
        ja: 'Sidebar に <code>aria-label</code> か <code>aria-labelledby</code> で名前を付ける。既定の名前はなく、ページに <code>&lt;nav&gt;</code> が複数あることも多い。',
      },
      {
        en: 'Set <code>aria-current="page"</code> on the link to the current page.',
        ja: '現在のページへのリンクに <code>aria-current="page"</code> を付ける。',
      },
      {
        en: 'Write what the dot means in <code>dotLabel</code>, such as “Unread messages”. The dot itself has no text.',
        ja: 'ドットの意味を「未読のメッセージあり」のように <code>dotLabel</code> に書く。ドット自体にはテキストがない。',
      },
      {
        en: 'When <code>formatCount</code> caps the number, as in <code>99+</code>, put the real number in <code>countLabel</code> if it matters, such as “unread, over 99”.',
        ja: '<code>formatCount</code> で <code>99+</code> のように上限を付けて、実際の数が大事なときは、<code>countLabel</code> に「未読、99 件超」のように書く。',
      },
      {
        en: 'A group’s <code>label</code> is not a heading. For a group without a visible label, pass <code>aria-label</code> to <code>SidebarGroup</code>.',
        ja: 'グループの <code>label</code> は見出し要素にならない。ラベルを表示しないグループには、<code>SidebarGroup</code> に <code>aria-label</code> を渡す。',
      },
    ],
    keys: [
      { key: 'Tab', action: { en: 'Moves to the next link.', ja: '次のリンクに移る。' } },
      { key: 'Enter', action: { en: 'Follows the link.', ja: 'リンク先に移動する。' } },
    ],
    wcag: ['1.3.1', '1.4.1', '2.1.1', '2.4.7', '2.5.3', '4.1.2'],
  },
  skeleton: {
    builtIn: [
      {
        en: 'It carries <code>aria-hidden="true"</code> and has no role, so screen readers skip it.',
        ja: '<code>aria-hidden="true"</code> が付き、role を持たないので、スクリーンリーダーは読み飛ばす。',
      },
      {
        en: 'The shimmer animation stops under <code>prefers-reduced-motion: reduce</code>.',
        ja: '<code>prefers-reduced-motion: reduce</code> の環境では、光が流れるアニメーションを止める。',
      },
    ],
    yourJob: [
      {
        en: 'Announce loading on the container with <code>role="status"</code> and <code>aria-busy="true"</code>.',
        ja: '読み込み中であることは、親要素に <code>role="status"</code> と <code>aria-busy="true"</code> を付けて伝える。',
      },
      {
        en: 'Set <code>aria-busy</code> back to <code>false</code> when the content arrives.',
        ja: '内容が表示されたら、<code>aria-busy</code> を <code>false</code> に戻す。',
      },
    ],
    wcag: ['4.1.3'],
  },
  spinner: {
    builtIn: [
      {
        en: 'It renders <code>role="status"</code> with a visually hidden <code>label</code>, “Loading” by default.',
        ja: '<code>role="status"</code> を描画し、画面には表示しない <code>label</code> を持つ。標準値は「Loading」。',
      },
      {
        en: 'The animated graphic is hidden from assistive technology.',
        ja: 'アニメーションの図形は、支援技術からは隠れる。',
      },
      {
        en: 'Under <code>prefers-reduced-motion: reduce</code>, the rotation and scaling stop, and a slow opacity pulse shows that work is still running.',
        ja: '<code>prefers-reduced-motion: reduce</code> の環境では、回転と拡大縮小を止める。処理が続いていることは、不透明度のゆっくりした明滅で示す。',
      },
    ],
    yourJob: [
      {
        en: 'Set <code>label</code> to say what is loading, in the language of the page.',
        ja: '<code>label</code> には読み込んでいる対象をページの言語で書く。',
      },
      {
        en: 'For a Button, use its <code>isLoading</code> instead of placing a Spinner beside it.',
        ja: 'Button の処理中は、隣に Spinner を置かず <code>isLoading</code> を使う。',
      },
    ],
    wcag: ['4.1.3'],
  },
  switch: {
    builtIn: [
      {
        en: 'Built on Radix Switch. It is exposed as <code>role="switch"</code> together with its on or off state.',
        ja: 'Radix の Switch を使っている。<code>role="switch"</code> として、オン・オフの状態とともに公開する。',
      },
      {
        en: '<code>label</code> is tied to the control with <code>htmlFor</code>, so clicking the text toggles it too.',
        ja: '<code>label</code> は <code>htmlFor</code> でコントロールと関連付く。文字をクリックしても切り替わる。',
      },
      {
        en: 'Inside a Field, it takes the description, error, required and disabled states from the Field. Without its own <code>label</code>, the Field label names it.',
        ja: 'Field の中では、説明・エラー・必須・無効の状態を Field から受け取る。自身の <code>label</code> がなければ、Field のラベルが名前になる。',
      },
    ],
    yourJob: [
      {
        en: 'Name the setting in <code>label</code>, and keep the label the same in both states. The state is announced separately.',
        ja: '<code>label</code> には設定の名前を書き、オンでもオフでも文言を変えない。状態は別に読み上げられる。',
      },
      {
        en: 'Give every Switch a name: its own <code>label</code>, a Field label, or <code>aria-label</code>.',
        ja: 'すべての Switch に名前を付ける。自身の <code>label</code>、Field のラベル、<code>aria-label</code> のいずれかを使う。',
      },
    ],
    keys: [
      {
        key: 'Tab',
        action: { en: 'Moves focus to the Switch.', ja: 'Switch にフォーカスを移す。' },
      },
      {
        key: 'Space / Enter',
        action: { en: 'Turns the setting on or off.', ja: '設定をオン・オフする。' },
      },
    ],
    wcag: ['2.1.1', '3.3.2', '4.1.2'],
  },
  table: {
    builtIn: [
      {
        en: 'Renders native <code>&lt;table&gt;</code> elements, so rows, columns and header cells reach assistive technology.',
        ja: 'ネイティブの <code>&lt;table&gt;</code> 要素を描画する。行・列・見出しセルの構造が支援技術に伝わる。',
      },
      {
        en: '<code>TableCaption</code> renders a <code>&lt;caption&gt;</code>, which names the table.',
        ja: '<code>TableCaption</code> は <code>&lt;caption&gt;</code> を描画し、これがテーブルの名前になる。',
      },
      {
        en: 'Attributes such as <code>aria-sort</code> pass straight through to the element.',
        ja: '<code>aria-sort</code> などの属性は、そのまま要素に渡る。',
      },
    ],
    yourJob: [
      {
        en: 'Name the table with <code>TableCaption</code>.',
        ja: 'テーブルの名前は <code>TableCaption</code> で示す。',
      },
      {
        en: 'Pass <code>scope="col"</code> or <code>scope="row"</code> to <code>TableHead</code>. Table does not set it for you.',
        ja: '<code>TableHead</code> に <code>scope="col"</code> または <code>scope="row"</code> を渡す。Table は自動では設定しない。',
      },
      {
        en: '<code>hoverable</code> and <code>selected</code> change only the look, and <code>selected</code> does not set <code>aria-selected</code>. If a row is interactive, put a real button or link in it.',
        ja: '<code>hoverable</code> と <code>selected</code> は見た目だけを変え、<code>selected</code> は <code>aria-selected</code> を付けない。行を操作できるようにするなら、ボタンやリンクを置く。',
      },
      {
        en: 'When you add sorting, set <code>aria-sort</code> on the <code>TableHead</code> of the sorted column.',
        ja: '並べ替えを加えるときは、並べ替えた列の <code>TableHead</code> に <code>aria-sort</code> を付ける。',
      },
    ],
    wcag: ['1.3.1'],
  },
  tabs: {
    builtIn: [
      {
        en: 'Built on Radix Tabs. It carries the <code>tablist</code>, <code>tab</code> and <code>tabpanel</code> roles, and each panel is named by its tab.',
        ja: 'Radix の Tabs を使っている。<code>tablist</code> / <code>tab</code> / <code>tabpanel</code> の role が付き、各パネルの名前には対応するタブが使われる。',
      },
      {
        en: 'Only the active tab is in the Tab order. The arrow keys move between tabs.',
        ja: 'Tab キーで止まるのは選択中のタブだけで、タブの間は矢印キーで移る。',
      },
      {
        en: 'The sliding indicator and the tab icons are hidden from assistive technology.',
        ja: '選択中を示すバーとタブのアイコンは、支援技術からは隠れる。',
      },
    ],
    yourJob: [
      {
        en: 'Use <code>activationMode="manual"</code> when switching a panel is slow, so arrow keys do not load the panel of each tab they pass.',
        ja: 'パネルの切り替えに時間がかかるときは <code>activationMode="manual"</code> にする。矢印キーで通過するだけのタブのパネルを読み込まずに済む。',
      },
      {
        en: 'When the page has several sets of tabs, name each <code>TabsList</code> with <code>aria-label</code>.',
        ja: 'ページに複数の Tabs があるときは、それぞれの <code>TabsList</code> に <code>aria-label</code> で名前を付ける。',
      },
      {
        en: 'Do not use Tabs to move between pages. Use links for navigation.',
        ja: 'ページ間の移動に Tabs は使わない。移動にはリンクを使う。',
      },
    ],
    keys: [
      {
        key: 'Tab',
        action: {
          en: 'Moves focus to the active tab. The next Tab moves into its panel.',
          ja: '選択中のタブにフォーカスを移す。次の Tab でパネルに移る。',
        },
      },
      {
        key: '← / →',
        action: {
          en: 'Moves to the previous or next tab. In the default automatic mode, also shows its panel. Vertical tabs use ↑ / ↓.',
          ja: '前後のタブに移る。標準の automatic ではそのパネルも表示する。縦向きのタブでは ↑ / ↓ を使う。',
        },
      },
      {
        key: 'Home / End',
        action: { en: 'Moves to the first or last tab.', ja: '最初・最後のタブに移る。' },
      },
      {
        key: 'Enter / Space',
        action: {
          en: 'With <code>activationMode="manual"</code>, shows the panel of the focused tab.',
          ja: '<code>activationMode="manual"</code> では、フォーカスのあるタブのパネルを表示する。',
        },
      },
    ],
    wcag: ['2.1.1', '2.4.7', '4.1.2'],
  },
  tag: {
    builtIn: [
      {
        en: 'The remove button is a native <code>&lt;button&gt;</code> named “Remove” and the tag’s text, such as “Remove Apple”.',
        ja: '削除ボタンはブラウザ標準の <code>&lt;button&gt;</code> で、名前は「Remove Apple」のように「Remove」とタグの文字になる。',
      },
      {
        en: 'On the <code>sm</code> size, the button looks smaller than 24px, but its hit area is 24 × 24px.',
        ja: '<code>sm</code> の削除ボタンは 24px より小さく見えるが、押せる範囲は 24 × 24px ある。',
      },
      {
        en: 'The tag itself has no role, and the icon is hidden from assistive technology.',
        ja: 'タグ自体は role を持たない。アイコンは支援技術から隠れる。',
      },
    ],
    yourJob: [
      {
        en: 'Where several tags form a list, wrap them in <code>&lt;ul role="list"&gt;</code> with one <code>&lt;li&gt;</code> each.',
        ja: '複数のタグを一覧として示すときは、<code>&lt;ul role="list"&gt;</code> と <code>&lt;li&gt;</code> で囲む。',
      },
      {
        en: 'After a removal, move focus to another control. Tag does not move it.',
        ja: '削除のあとは、ほかの要素にフォーカスを移す。Tag は移さない。',
      },
      {
        en: 'On a page in another language, or when the content is not plain text, pass <code>removeLabel</code>.',
        ja: '日本語のページや、中身が文字だけでないときは、<code>removeLabel</code> を渡す。',
      },
    ],
    keys: [
      { key: 'Tab', action: { en: 'Moves to the remove button.', ja: '削除ボタンに移る。' } },
      {
        key: 'Enter / Space',
        action: { en: 'Presses the remove button.', ja: '削除ボタンを押す。' },
      },
    ],
    wcag: ['2.1.1', '2.4.3', '4.1.2'],
  },
  tagsinput: {
    builtIn: [
      {
        en: 'The input is a native text box. Inside a Field, the Field label names it and the list of tags, and the error and description are linked to it.',
        ja: '入力欄はブラウザ標準のテキスト入力。Field の中では、Field のラベルが入力欄とタグの一覧の名前になり、エラーと説明が入力欄に関連付けられる。',
      },
      {
        en: 'Adding, removing and refusing a tag are announced through a <code>role="status"</code> region. After a removal, focus returns to the input.',
        ja: 'タグの追加、削除、拒否は <code>role="status"</code> の領域で読み上げられる。削除のあと、フォーカスは入力欄に戻る。',
      },
      {
        en: 'Enter and delimiters do nothing while an IME is converting, so Japanese input is not cut off.',
        ja: 'IME で変換している間は、Enter も区切り文字も働かない。日本語の入力が途中で区切られない。',
      },
    ],
    yourJob: [
      {
        en: 'Name it with <code>&lt;Field label="…"&gt;</code> or <code>aria-label</code>.',
        ja: '<code>&lt;Field label="…"&gt;</code> か <code>aria-label</code> で名前を付ける。',
      },
      {
        en: 'The announcements and button names are in English. On a page in another language, pass <code>labels</code>.',
        ja: '読み上げの文言とボタンの名前は英語である。日本語のページでは <code>labels</code> を渡す。',
      },
      {
        en: 'A refused word is announced and stays in the input, but nothing on screen says why. Show the reason with <code>onReject</code>.',
        ja: '追加できなかった言葉は、読み上げられ、入力欄に残る。しかし理由は画面に出ないので、<code>onReject</code> を使って表示する。',
      },
    ],
    keys: [
      {
        key: 'Enter',
        action: {
          en: 'Adds the typed text as a tag. With nothing typed, submits the surrounding form.',
          ja: '入力中の文字をタグにする。何も入力していないときは、フォームを送信する。',
        },
      },
      {
        key: ',',
        action: {
          en: 'Adds the typed text as a tag. Other characters can be set with <code>delimiters</code>.',
          ja: '入力中の文字をタグにする。ほかの文字は <code>delimiters</code> で指定する。',
        },
      },
      {
        key: 'Backspace',
        action: {
          en: 'With nothing typed, removes the last tag.',
          ja: '何も入力していないときに、最後のタグを削除する。',
        },
      },
      {
        key: 'Tab',
        action: {
          en: 'Moves through the remove buttons of the tags and the input.',
          ja: 'タグの削除ボタンと入力欄を順に移る。',
        },
      },
    ],
    wcag: ['2.1.1', '3.3.1', '3.3.2', '4.1.2', '4.1.3'],
  },
  text: {
    builtIn: [
      {
        en: '<code>as</code> sets the real element, so a heading rendered as <code>&lt;h1&gt;</code>–<code>&lt;h6&gt;</code> can be navigated as a heading.',
        ja: '<code>as</code> で実際の要素が決まる。<code>&lt;h1&gt;</code>〜<code>&lt;h6&gt;</code> にした見出しは、支援技術で見出しとして移動できる。',
      },
      {
        en: 'The look (<code>variant</code>, <code>size</code>) is set apart from the element, so the outline need not follow the font size.',
        ja: '見た目（<code>variant</code> と <code>size</code>）は要素と別に決まる。文書構造を文字の大きさに合わせる必要はない。',
      },
    ],
    yourJob: [
      {
        en: 'Choose <code>as</code> from the document outline, and do not skip heading levels.',
        ja: '<code>as</code> は文書構造で選び、見出しのレベルを飛ばさない。',
      },
      {
        en: '<code>variant="label"</code> renders a <code>&lt;label&gt;</code> by default. When the text does not label a control, pass <code>as="span"</code>.',
        ja: '<code>variant="label"</code> は標準で <code>&lt;label&gt;</code> を描画する。コントロールのラベルでないときは <code>as="span"</code> を渡す。',
      },
      {
        en: '<code>truncate</code> cuts the text off on screen. Make the full text readable somewhere else as well.',
        ja: '<code>truncate</code> で省略した部分は、画面には表示されない。全文をほかの場所でも読めるようにする。',
      },
    ],
    wcag: ['1.3.1', '2.4.6'],
  },
  textarea: {
    builtIn: [
      {
        en: 'Renders a native <code>&lt;textarea&gt;</code>. Inside a Field, the Field label names it.',
        ja: 'ネイティブの <code>&lt;textarea&gt;</code> を描画する。Field の中では、Field のラベルが名前になる。',
      },
      {
        en: 'Inside a Field, it takes <code>aria-describedby</code>, <code>aria-invalid</code> and <code>aria-required</code> from the Field.',
        ja: 'Field の中では、<code>aria-describedby</code> / <code>aria-invalid</code> / <code>aria-required</code> を Field から受け取る。',
      },
    ],
    yourJob: [
      {
        en: 'Place Textarea inside a Field with a <code>label</code>, or pass <code>aria-label</code>.',
        ja: 'Textarea は <code>label</code> のある Field の中に置くか、<code>aria-label</code> を渡す。',
      },
      {
        en: 'Put limits such as the maximum length in the Field <code>description</code>, which is linked to the Textarea.',
        ja: '文字数の上限などの案内は、Field の <code>description</code> に書く。この文は Textarea に関連付く。',
      },
    ],
    wcag: ['1.3.1', '3.3.2', '4.1.2'],
  },
  toast: {
    builtIn: [
      {
        en: 'Toasts appear in a polite live region, so a screen reader announces them without cutting off what it is reading.',
        ja: 'Toast は polite のライブリージョンに表示する。スクリーンリーダーは読み上げ中の内容を遮らずに読み上げる。',
      },
      {
        en: 'The timer that closes a toast pauses while the pointer is over the toasts, while focus is inside them, and while the browser tab is hidden.',
        ja: 'ポインターが Toast の上にある間、Toast の中にフォーカスがある間、ブラウザーのタブが隠れている間は、自動で閉じるまでの時間が止まる。',
      },
      {
        en: 'The bar that shows the time left is hidden from assistive technology. Under <code>prefers-reduced-motion</code>, it shrinks in four steps instead of continuously.',
        ja: '残り時間を示すバーは支援技術からは隠れる。<code>prefers-reduced-motion</code> が有効なときは、なめらかに縮まず、4段階で短くなる。',
      },
      {
        en: 'The variant icon is hidden from assistive technology. The close button is named “Close” unless <code>closeLabel</code> is passed.',
        ja: 'variant のアイコンは支援技術からは隠れる。閉じるボタンの名前は、<code>closeLabel</code> を渡さなければ「Close」になる。',
      },
    ],
    yourJob: [
      {
        en: 'Do not make a toast the only way to reach an action. It closes after 5 seconds by default.',
        ja: '操作の手段を Toast だけにしない。Toast は標準で 5 秒後に閉じる。',
      },
      {
        en: 'Pass <code>closeLabel</code> in the language of the page, such as “閉じる” on a Japanese page.',
        ja: '<code>closeLabel</code> には、「閉じる」のようにページの言語の文言を渡す。',
      },
      {
        en: 'Give <code>toast.loading</code> a <code>title</code>. Without it, a screen reader has nothing to announce.',
        ja: '<code>toast.loading</code> には <code>title</code> を渡す。渡さないと、スクリーンリーダーが読み上げる内容がない。',
      },
      {
        en: 'When an action’s <code>label</code> is not a string, pass <code>altText</code>. It becomes the button’s accessible name.',
        ja: 'アクションの <code>label</code> が文字列でないときは <code>altText</code> を渡す。これがボタンのアクセシブルネームになる。',
      },
    ],
    keys: [
      {
        key: 'Alt + T',
        action: {
          en: 'Moves focus to the list of toasts.',
          ja: 'Toast の一覧にフォーカスを移す。',
        },
      },
      {
        key: 'Tab',
        action: {
          en: 'Moves between the action and close buttons in the toasts.',
          ja: 'Toast の中のアクションボタンと閉じるボタンの間でフォーカスを移す。',
        },
      },
    ],
    wcag: ['2.1.1', '2.2.1', '4.1.3'],
  },
  tooltip: {
    builtIn: [
      {
        en: 'Built on Radix Tooltip. It opens after a delay on hover, and at once on keyboard focus.',
        ja: 'Radix の Tooltip を使っている。ホバーでは少し待ってから開き、キーボードでフォーカスしたときはすぐに開く。',
      },
      {
        en: 'While it is open, the trigger carries <code>aria-describedby</code>, so the text is read as the trigger’s description.',
        ja: '開いている間はトリガーに <code>aria-describedby</code> が付き、テキストはトリガーの説明として読まれる。',
      },
      {
        en: 'Esc closes it, and the pointer can move onto the tooltip without closing it.',
        ja: 'Esc で閉じられる。ポインターをツールチップの上に動かしても閉じない。',
      },
    ],
    yourJob: [
      {
        en: 'The tooltip is a description, not a name. Give an icon-only trigger an <code>aria-label</code>.',
        ja: 'ツールチップは説明で、名前にはならない。アイコンだけのトリガーには <code>aria-label</code> を付ける。',
      },
      {
        en: 'Put a focusable element, such as a Button, in <code>TooltipTrigger</code>, so keyboard users can open the tooltip.',
        ja: '<code>TooltipTrigger</code> には Button などフォーカスできる要素を入れる。キーボードでも開けるようになる。',
      },
      {
        en: 'Do not put required information in a Tooltip. On a touch screen there is no hover to reveal it.',
        ja: 'タッチ操作の画面ではホバーできず表示されないので、必須の情報は Tooltip に入れない。',
      },
    ],
    keys: [
      {
        key: 'Tab',
        action: {
          en: 'Focusing the trigger opens the tooltip. Moving focus away closes it.',
          ja: 'トリガーにフォーカスすると開き、フォーカスが離れると閉じる。',
        },
      },
      {
        key: 'Esc',
        action: { en: 'Closes the tooltip.', ja: 'ツールチップを閉じる。' },
      },
    ],
    wcag: ['1.4.13', '2.1.1', '4.1.2'],
  },
}
