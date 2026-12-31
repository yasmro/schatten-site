// Per-component anatomy: the parts a component is made of, in the order of the
// numbered markers on the diagram (ComponentAnatomy.tsx). `api` names what sets
// the part — a prop, or the sub-component that renders it. `desc` strings may carry
// inline <code> and are injected with `set:html` — authored constants only.
//
// /components/[slug] fails the build when a component has no entry here, or when
// a part has no target on the diagram.
import type { Localized } from './guides'

export interface AnatomyPart {
  id: string
  name: Localized
  /** The prop or sub-component that renders the part; omitted when nothing sets it. */
  api?: string
  desc: Localized
}

export const anatomy: Record<string, readonly AnatomyPart[]> = {
  accordion: [
    {
      id: 'item',
      name: { en: 'Item', ja: '項目' },
      api: '<AccordionItem value>',
      desc: {
        en: 'One section: a trigger and its panel. <code>value</code> identifies it.',
        ja: '1つのセクション。トリガーとパネルからなり、<code>value</code> で識別する。',
      },
    },
    {
      id: 'trigger',
      name: { en: 'Trigger', ja: 'トリガー' },
      api: '<AccordionTrigger headingLevel>',
      desc: {
        en: 'The button that opens and closes the section, inside a heading of level <code>headingLevel</code>.',
        ja: 'セクションを開閉するボタン。<code>headingLevel</code> で決めたレベルの見出しの中に置かれる。',
      },
    },
    {
      id: 'chevron',
      name: { en: 'Chevron', ja: '矢印' },
      desc: {
        en: 'Points up while the section is open, and down while it is closed.',
        ja: 'セクションが開いている間は上を、閉じている間は下を向く。',
      },
    },
    {
      id: 'content',
      name: { en: 'Panel', ja: 'パネル' },
      api: '<AccordionContent>',
      desc: {
        en: 'The content of an open section.',
        ja: '開いたセクションの内容。',
      },
    },
  ],
  avatar: [
    {
      id: 'frame',
      name: { en: 'Frame', ja: '枠' },
      api: 'size',
      desc: {
        en: 'The round frame. <code>size</code> sets its diameter.',
        ja: '円形の枠。<code>size</code> で直径を決める。',
      },
    },
    {
      id: 'fallback',
      name: { en: 'Fallback', ja: 'フォールバック' },
      api: 'fallback',
      desc: {
        en: 'Initials shown until the <code>src</code> image loads, or when it fails. A loaded image takes this place.',
        ja: '<code>src</code> の画像が読み込まれるまでと、読み込めなかったときに表示するイニシャル。画像が読み込まれると、イニシャルに代わって画像を表示する。',
      },
    },
    {
      id: 'status',
      name: { en: 'Status dot', ja: '状態の点' },
      api: 'status / statusLabel',
      desc: {
        en: 'Optional. A dot at the bottom-end corner, with a shape for each of <code>online</code>, <code>away</code>, <code>busy</code> and <code>offline</code>. <code>statusLabel</code> says what it means.',
        ja: '省略できる。右下に重ねる点で、<code>online</code>・<code>away</code>・<code>busy</code>・<code>offline</code> ごとに形が違う。<code>statusLabel</code> で意味を伝える。',
      },
    },
  ],
  avatargroup: [
    {
      id: 'avatar',
      name: { en: 'Avatar', ja: 'アバター' },
      api: 'items',
      desc: {
        en: 'One Avatar for each item, overlapped. <code>name</code> is its accessible name, and <code>src</code> and <code>fallback</code> are the image and the initials.',
        ja: '<code>items</code> の 1 件ごとに 1 つの Avatar を重ねる。<code>name</code> がアクセシブルネームで、<code>src</code> は画像、<code>fallback</code> はイニシャル。',
      },
    },
    {
      id: 'overflow',
      name: { en: '“+N” chip', ja: '「+N」のチップ' },
      api: 'max / formatCount / overflowLabel',
      desc: {
        en: 'Stands for the members beyond <code>max</code>. <code>formatCount</code> sets its text and <code>overflowLabel</code> its accessible name.',
        ja: '<code>max</code> を超えたメンバーをまとめる。<code>formatCount</code> で表示する文字、<code>overflowLabel</code> でアクセシブルネームを決める。',
      },
    },
  ],
  backdrop: [
    {
      id: 'background',
      name: { en: 'Background', ja: '背景' },
      api: 'variant',
      desc: {
        en: 'The gradient in the colors of the season, <code>soft</code> or <code>vivid</code>.',
        ja: '季節の色のグラデーション。<code>soft</code> か <code>vivid</code> を選ぶ。',
      },
    },
    {
      id: 'content',
      name: { en: 'Content', ja: '内容' },
      api: 'children',
      desc: {
        en: 'What you put inside. On <code>soft</code>, keep text in the top 40%.',
        ja: '中に置く内容。<code>soft</code> では、文字を上から40%の範囲に置く。',
      },
    },
    {
      id: 'pause',
      name: { en: 'Pause button', ja: '停止ボタン' },
      api: 'labels / showPauseButton',
      desc: {
        en: 'Stops and starts the motion. It is shown while the background can move.',
        ja: '動きを止める・再開するボタン。背景が動ける環境でだけ表示される。',
      },
    },
  ],
  badge: [
    {
      id: 'container',
      name: { en: 'Container', ja: 'コンテナ' },
      api: 'variant / appearance',
      desc: {
        en: '<code>variant</code> sets the tone; <code>appearance</code> sets solid, subtle or outline.',
        ja: '<code>variant</code> で意味の色を、<code>appearance</code> で塗りか枠線かを決める。',
      },
    },
    {
      id: 'icon',
      name: { en: 'Icon', ja: 'アイコン' },
      api: 'icon',
      desc: {
        en: 'Optional. <code>iconPosition</code> puts it before or after the label.',
        ja: '省略できる。<code>iconPosition</code> でラベルの前か後ろに置く。',
      },
    },
    {
      id: 'label',
      name: { en: 'Label', ja: 'ラベル' },
      api: 'children',
      desc: {
        en: 'A word or two naming the status.',
        ja: '状態を表す短い語句。',
      },
    },
  ],
  box: [
    {
      id: 'container',
      name: { en: 'Container', ja: '入れ物' },
      api: 'padding / paddingX / paddingY / as',
      desc: {
        en: 'Sets padding from the spacing scale, on all sides or on one axis. <code>as</code> picks the element.',
        ja: '余白の尺度から padding を決める。4 辺をそろえることも、軸ごとに分けることもできる。<code>as</code> で要素を選ぶ。',
      },
    },
  ],
  breadcrumb: [
    {
      id: 'link',
      name: { en: 'Link', ja: 'リンク' },
      api: '<BreadcrumbLink href>',
      desc: {
        en: 'A link to a page above the current one.',
        ja: '現在のページより上の階層へのリンク。',
      },
    },
    {
      id: 'separator',
      name: { en: 'Separator', ja: '区切り' },
      desc: {
        en: 'A slanted line between the levels, drawn by CSS.',
        ja: '階層の間の斜めの線。CSS が描く。',
      },
    },
    {
      id: 'page',
      name: { en: 'Current page', ja: '現在のページ' },
      api: '<BreadcrumbPage>',
      desc: {
        en: 'The last level. It is text, not a link.',
        ja: '最後の階層。リンクではなくテキスト。',
      },
    },
  ],
  button: [
    {
      id: 'container',
      name: { en: 'Container', ja: 'コンテナ' },
      api: 'variant / size',
      desc: {
        en: 'The clickable area. <code>variant</code> sets the priority; <code>size</code> sets the height.',
        ja: '押せる範囲。<code>variant</code> で優先度を、<code>size</code> で高さを決める。',
      },
    },
    {
      id: 'icon',
      name: { en: 'Icon', ja: 'アイコン' },
      api: 'icon',
      desc: {
        en: 'Optional. <code>iconPosition</code> puts it before or after the label. While <code>isLoading</code>, a spinner covers the content.',
        ja: '省略できる。<code>iconPosition</code> でラベルの前か後ろに置く。<code>isLoading</code> の間は、中身の上にスピナーが重なる。',
      },
    },
    {
      id: 'label',
      name: { en: 'Label', ja: 'ラベル' },
      api: 'children',
      desc: {
        en: 'A verb naming what the button does.',
        ja: '押すと何が起きるかを表す動詞。',
      },
    },
  ],
  callout: [
    {
      id: 'container',
      name: { en: 'Container', ja: 'コンテナ' },
      api: 'variant / appearance',
      desc: {
        en: '<code>variant</code> sets the tone and the icon; <code>appearance</code> sets subtle or solid.',
        ja: '<code>variant</code> で意味の色とアイコンを、<code>appearance</code> で淡い塗りか濃い塗りかを決める。',
      },
    },
    {
      id: 'icon',
      name: { en: 'Icon', ja: 'アイコン' },
      desc: {
        en: 'Chosen by <code>variant</code>; it cannot be replaced.',
        ja: '<code>variant</code> に応じて決まる。差し替えはできない。',
      },
    },
    {
      id: 'title',
      name: { en: 'Title', ja: 'タイトル' },
      api: 'title',
      desc: {
        en: 'The point of the message in one line.',
        ja: '伝えたいことを1行で書く。',
      },
    },
    {
      id: 'description',
      name: { en: 'Description', ja: '説明' },
      api: 'description',
      desc: {
        en: 'Optional. Details or the reason behind the title.',
        ja: '省略できる。タイトルの詳細や理由を書く。',
      },
    },
    {
      id: 'action',
      name: { en: 'Action', ja: 'アクション' },
      api: 'action',
      desc: {
        en: 'Optional. A button or link for the next step.',
        ja: '省略できる。次の操作のためのボタンやリンクを置く。',
      },
    },
    {
      id: 'close',
      name: { en: 'Close button', ja: '閉じるボタン' },
      api: 'onClose',
      desc: {
        en: 'Shown only when <code>onClose</code> is passed.',
        ja: '<code>onClose</code> を渡したときだけ表示する。',
      },
    },
  ],
  card: [
    {
      id: 'card',
      name: { en: 'Card', ja: 'カード' },
      api: '<Card variant>',
      desc: {
        en: 'The surface. <code>variant</code> chooses <code>filled</code> (fill and shadow, the default) or <code>plain</code> (border only).',
        ja: 'カード全体。<code>variant</code> で <code>filled</code>（塗りと影。初期値）か <code>plain</code>（枠線だけ）を選ぶ。',
      },
    },
    {
      id: 'header',
      name: { en: 'Header', ja: 'ヘッダー' },
      api: '<CardHeader>',
      desc: {
        en: 'Holds the title and the description.',
        ja: 'タイトルと説明をまとめる。',
      },
    },
    {
      id: 'title',
      name: { en: 'Title', ja: 'タイトル' },
      api: '<CardTitle>',
      desc: {
        en: 'Names what the card is about.',
        ja: 'カードが何についてのものかを書く。',
      },
    },
    {
      id: 'description',
      name: { en: 'Description', ja: '説明' },
      api: '<CardDescription>',
      desc: {
        en: 'Optional. A supporting sentence under the title.',
        ja: '省略できる。タイトルを補う一文を書く。',
      },
    },
    {
      id: 'content',
      name: { en: 'Content', ja: 'コンテンツ' },
      api: '<CardContent>',
      desc: {
        en: 'The body of the card.',
        ja: 'カードの本文。',
      },
    },
    {
      id: 'footer',
      name: { en: 'Footer', ja: 'フッター' },
      api: '<CardFooter>',
      desc: {
        en: 'Optional. Actions for the card.',
        ja: '省略できる。カードに対する操作を置く。',
      },
    },
  ],
  cellgroup: [
    {
      id: 'frame',
      name: { en: 'Frame', ja: '枠' },
      api: 'direction / variant / as',
      desc: {
        en: 'Holds the cells and divides them with hairlines. <code>variant="unframed"</code> leaves only the dividers.',
        ja: '区画を囲み、仕切り線で区切る。<code>variant="unframed"</code> では仕切り線だけになる。',
      },
    },
    {
      id: 'item',
      name: { en: 'Cell', ja: '区画' },
      api: '<CellGroupItem>',
      desc: {
        en: 'One item. <code>children</code> take free content.',
        ja: '1つの項目。<code>children</code> に自由な内容を入れる。',
      },
    },
    {
      id: 'label',
      name: { en: 'Label', ja: 'ラベル' },
      api: 'label / labelPosition',
      desc: { en: 'What the value is.', ja: '値が何を示すか。' },
    },
    {
      id: 'value',
      name: { en: 'Value', ja: '値' },
      api: 'value',
      desc: {
        en: 'The emphasised value. <code>0</code> is shown.',
        ja: '強調して示す値。<code>0</code> も表示される。',
      },
    },
    {
      id: 'badge',
      name: { en: 'Badge', ja: '右上の印' },
      api: 'badge',
      desc: {
        en: 'Optional. A small mark at the top right.',
        ja: '省略できる。右上に置く小さな印。',
      },
    },
  ],
  checkbox: [
    {
      id: 'box',
      name: { en: 'Box', ja: 'ボックス' },
      api: 'checked / size',
      desc: {
        en: 'The square that shows the state: unchecked, checked or <code>"indeterminate"</code>.',
        ja: '状態を示す四角。未選択、選択、<code>"indeterminate"</code>（一部だけ選択）の3つを表す。',
      },
    },
    {
      id: 'label',
      name: { en: 'Label', ja: 'ラベル' },
      api: 'label',
      desc: {
        en: 'Names the option. Clicking it toggles the box too.',
        ja: '選択肢の名前。ラベルを押してもボックスが切り替わる。',
      },
    },
  ],
  code: [
    {
      id: 'code',
      name: { en: 'Code', ja: 'Code' },
      api: 'children / className',
      desc: {
        en: 'The word in a monospace face, on a faint fill with a border.',
        ja: '等幅の書体で示す語。薄い背景と枠が付く。',
      },
    },
    {
      id: 'text',
      name: { en: 'Surrounding text', ja: '周りの文章' },
      api: '<Text>',
      desc: {
        en: 'Sets the colour and the size of the Code inside it.',
        ja: '中に置いた Code の文字の色と大きさは、この文章で決まる。',
      },
    },
  ],
  combobox: [
    {
      id: 'trigger',
      name: { en: 'Trigger', ja: 'トリガー' },
      api: '<ComboboxTrigger>',
      desc: {
        en: 'The button that opens the panel. <code>size</code> and <code>isError</code> match Input.',
        ja: 'パネルを開くボタン。<code>size</code> と <code>isError</code> は Input と同じ。',
      },
    },
    {
      id: 'value',
      name: { en: 'Value', ja: '値' },
      api: '<ComboboxValue placeholder>',
      desc: {
        en: 'The selected item’s text, or <code>placeholder</code> when none is selected.',
        ja: '選択中の項目の文字。未選択のときは <code>placeholder</code> を表示する。',
      },
    },
    {
      id: 'icon',
      name: { en: 'Chevron', ja: '矢印' },
      desc: {
        en: 'Marks the trigger as a list.',
        ja: 'リストを開くボタンであることを示す。',
      },
    },
    {
      id: 'content',
      name: { en: 'Panel', ja: 'パネル' },
      api: '<ComboboxContent>',
      desc: {
        en: 'Opens under the trigger and holds the search field and the list.',
        ja: 'トリガーの下に開き、検索欄とリストを含む。',
      },
    },
    {
      id: 'input',
      name: { en: 'Search field', ja: '検索欄' },
      api: '<ComboboxInput placeholder>',
      desc: {
        en: 'Typing here narrows the list. Focus stays here while the panel is open.',
        ja: '入力した文字でリストを絞り込む。パネルを開いている間、フォーカスはここに留まる。',
      },
    },
    {
      id: 'item',
      name: { en: 'Item', ja: '項目' },
      api: '<ComboboxItem value>',
      desc: {
        en: 'One option. The selected one carries a check mark.',
        ja: '1つの選択肢。選択中の項目にはチェックの印が付く。',
      },
    },
  ],
  datecalendar: [
    {
      id: 'caption',
      name: { en: 'Month and year', ja: '年月' },
      api: 'locale',
      desc: {
        en: 'The month on show, formatted for <code>locale</code>.',
        ja: '表示中の年月。<code>locale</code> に合わせた書式で表示する。',
      },
    },
    {
      id: 'nav',
      name: { en: 'Month buttons', ja: '月送りボタン' },
      api: 'labels',
      desc: {
        en: 'Move to the previous or next month. <code>labels</code> names them for screen readers.',
        ja: '前の月と次の月に移る。<code>labels</code> でスクリーンリーダー向けの名前を付ける。',
      },
    },
    {
      id: 'weekday',
      name: { en: 'Weekdays', ja: '曜日' },
      api: 'weekStartsOn',
      desc: {
        en: 'The column headings. <code>weekStartsOn</code> sets the first day.',
        ja: '各列の見出し。<code>weekStartsOn</code> で週の始まりの曜日を決める。',
      },
    },
    {
      id: 'day',
      name: { en: 'Day', ja: '日付' },
      api: 'isDateDisabled',
      desc: {
        en: 'A selectable day. Days outside <code>min</code> / <code>max</code> or matched by <code>isDateDisabled</code> cannot be picked.',
        ja: '選べる日。<code>min</code>・<code>max</code> の範囲外と、<code>isDateDisabled</code> に当てはまる日は選べない。',
      },
    },
    {
      id: 'selected',
      name: { en: 'Selected day', ja: '選択中の日' },
      api: 'value',
      desc: {
        en: 'The day in <code>value</code>.',
        ja: '<code>value</code> に渡した日。',
      },
    },
  ],
  datepicker: [
    {
      id: 'input',
      name: { en: 'Date input', ja: '日付の入力欄' },
      api: 'value / placeholder',
      desc: {
        en: 'Takes a typed date. A date it cannot read shows <code>labels.invalidDate</code>.',
        ja: '日付を直接入力できる。読み取れない日付のときは <code>labels.invalidDate</code> の文を表示する。',
      },
    },
    {
      id: 'button',
      name: { en: 'Calendar button', ja: 'カレンダーボタン' },
      api: 'labels.openCalendar',
      desc: {
        en: 'Opens a DateCalendar in a popover. <code>labels.openCalendar</code> names it for screen readers.',
        ja: 'DateCalendar をポップオーバーで開く。<code>labels.openCalendar</code> でスクリーンリーダー向けの名前を付ける。',
      },
    },
  ],
  dialog: [
    {
      id: 'title',
      name: { en: 'Title', ja: 'タイトル' },
      api: 'title',
      desc: {
        en: 'Required. Becomes the dialog’s accessible name.',
        ja: '必須。ダイアログの名前として読み上げられる。',
      },
    },
    {
      id: 'description',
      name: { en: 'Description', ja: '説明' },
      api: 'description',
      desc: {
        en: 'Optional. Read out after the title when the dialog opens.',
        ja: '省略できる。開いたときに、タイトルに続けて読み上げられる。',
      },
    },
    {
      id: 'close',
      name: { en: 'Close button', ja: '閉じるボタン' },
      api: 'isCloseButtonVisible',
      desc: {
        en: 'Shown by default. Hidden with <code>isCloseButtonVisible={false}</code>.',
        ja: '初期状態で表示する。<code>isCloseButtonVisible={false}</code> で隠す。',
      },
    },
    {
      id: 'body',
      name: { en: 'Body', ja: '本文' },
      api: 'children',
      desc: {
        en: 'Optional. Scrolls when taller than the dialog.',
        ja: '省略できる。ダイアログに収まらないときはスクロールする。',
      },
    },
    {
      id: 'sub',
      name: { en: 'Sub action', ja: 'サブアクション' },
      api: 'subActionButton',
      desc: {
        en: 'Optional. A tertiary button set apart on the left.',
        ja: '省略できる。ほかのボタンから離して左端に置く、優先度の低いボタン。',
      },
    },
    {
      id: 'cancel',
      name: { en: 'Cancel button', ja: 'キャンセルボタン' },
      api: 'cancelButton',
      desc: {
        en: 'Optional. Closes the dialog.',
        ja: '省略できる。押すとダイアログを閉じる。',
      },
    },
    {
      id: 'action',
      name: { en: 'Action button', ja: 'アクションボタン' },
      api: 'actionButton',
      desc: {
        en: 'Required. The main action, on the right.',
        ja: '必須。右端に置く、主な操作のボタン。',
      },
    },
  ],
  dropdownmenu: [
    {
      id: 'trigger',
      name: { en: 'Trigger', ja: 'トリガー' },
      api: '<DropdownMenuTrigger>',
      desc: {
        en: 'The button that opens the menu.',
        ja: 'メニューを開くボタン。',
      },
    },
    {
      id: 'content',
      name: { en: 'Menu', ja: 'メニュー' },
      api: '<DropdownMenuContent>',
      desc: {
        en: 'The panel of items. <code>side</code> and <code>align</code> place it against the trigger.',
        ja: '項目を並べるパネル。<code>side</code> と <code>align</code> でトリガーに対する位置を決める。',
      },
    },
    {
      id: 'label',
      name: { en: 'Group label', ja: 'グループ名' },
      api: '<DropdownMenuLabel>',
      desc: {
        en: 'Optional. A heading for the items below it.',
        ja: '省略できる。下に続く項目の見出し。',
      },
    },
    {
      id: 'item',
      name: { en: 'Item', ja: '項目' },
      api: '<DropdownMenuItem>',
      desc: {
        en: 'One command. <code>icon</code> adds an icon; <code>DropdownMenuShortcut</code> shows a key hint on the right.',
        ja: '1つのコマンド。<code>icon</code> でアイコンを付ける。<code>DropdownMenuShortcut</code> で右端にショートカットキーを表示する。',
      },
    },
    {
      id: 'separator',
      name: { en: 'Separator', ja: '区切り線' },
      api: '<DropdownMenuSeparator>',
      desc: {
        en: 'Splits the items into groups.',
        ja: '項目をグループに分ける。',
      },
    },
    {
      id: 'destructive',
      name: { en: 'Destructive item', ja: '破壊的な項目' },
      api: 'variant="destructive"',
      desc: {
        en: 'An item that deletes or cannot be undone, in the error colour.',
        ja: '削除など取り消せない操作の項目。エラーの色で表示する。',
      },
    },
  ],
  emptystate: [
    {
      id: 'icon',
      name: { en: 'Icon', ja: 'アイコン' },
      api: 'icon',
      desc: {
        en: 'Optional. Hints at what would appear here.',
        ja: '省略できる。ここに何が表示されるはずかを示す。',
      },
    },
    {
      id: 'title',
      name: { en: 'Title', ja: 'タイトル' },
      api: 'title / headingLevel',
      desc: {
        en: 'Says what is missing. <code>headingLevel</code> sets the heading element.',
        ja: '何がないかを書く。<code>headingLevel</code> で見出しのレベルを決める。',
      },
    },
    {
      id: 'description',
      name: { en: 'Description', ja: '説明' },
      api: 'description',
      desc: {
        en: 'Optional. Why it is empty, or what to do.',
        ja: '省略できる。なぜ空なのか、何をすればよいかを書く。',
      },
    },
    {
      id: 'action',
      name: { en: 'Action', ja: 'アクション' },
      api: 'action',
      desc: {
        en: 'Optional. A button that fills the space.',
        ja: '省略できる。空の状態を解消するボタンを置く。',
      },
    },
  ],
  field: [
    {
      id: 'label',
      name: { en: 'Label', ja: 'ラベル' },
      api: 'label',
      desc: {
        en: 'Names the control and is linked to it.',
        ja: 'コントロールの名前。コントロールに関連付けられる。',
      },
    },
    {
      id: 'required',
      name: { en: 'Required marker', ja: '必須の印' },
      api: 'required',
      desc: {
        en: 'Shown with <code>required</code>, which also sets <code>aria-required</code> on the control. <code>requiredLabel</code> replaces it with a Badge.',
        ja: '<code>required</code> を付けると表示する。コントロールには <code>aria-required</code> が付く。<code>requiredLabel</code> を渡すと、Badge に替わる。',
      },
    },
    {
      id: 'info',
      name: { en: 'Info icon', ja: '補足のアイコン' },
      api: 'tooltip',
      desc: {
        en: 'Shows <code>tooltip</code> on hover. The text is not linked to the control.',
        ja: 'ホバーすると <code>tooltip</code> の文を表示する。この文はコントロールに関連付けられない。',
      },
    },
    {
      id: 'control',
      name: { en: 'Control', ja: 'コントロール' },
      api: 'children',
      desc: {
        en: 'One Input, Textarea, Select or similar.',
        ja: 'Input・Textarea・Select などを1つ置く。',
      },
    },
    {
      id: 'description',
      name: { en: 'Description', ja: '説明' },
      api: 'description',
      desc: {
        en: 'Optional. Format or constraints, linked to the control.',
        ja: '省略できる。書式や制約を書く。コントロールに関連付けられる。',
      },
    },
  ],
  fieldset: [
    {
      id: 'legend',
      name: { en: 'Legend', ja: 'レジェンド' },
      api: 'legend',
      desc: {
        en: 'Names the group. Screen readers read it with each control inside.',
        ja: 'グループの名前。中のコントロールを読み上げるときに、一緒に読み上げられる。',
      },
    },
    {
      id: 'description',
      name: { en: 'Description', ja: '説明' },
      api: 'description',
      desc: {
        en: 'Optional. A note for the whole group.',
        ja: '省略できる。グループ全体への補足を書く。',
      },
    },
    {
      id: 'children',
      name: { en: 'Fields', ja: 'フィールド' },
      api: 'children / direction',
      desc: {
        en: 'The fields in the group. <code>direction</code> lays them out in a row or a column.',
        ja: 'グループに入れるフィールド。<code>direction</code> で横に並べるか縦に並べるかを決める。',
      },
    },
    {
      id: 'error',
      name: { en: 'Error message', ja: 'エラーメッセージ' },
      api: 'error',
      desc: {
        en: 'Shown with <code>error</code>; it covers the whole group.',
        ja: '<code>error</code> を渡すと表示する。グループ全体に対するエラーを書く。',
      },
    },
  ],
  flex: [
    {
      id: 'container',
      name: { en: 'Container', ja: '入れ物' },
      api: 'direction / wrap / gap / align / justify',
      desc: {
        en: 'Lays its children out in a row or a column. <code>gap</code> sets the space between them, and <code>align</code> and <code>justify</code> place them.',
        ja: '子を横または縦に並べる。<code>gap</code> で子の間隔を決め、<code>align</code> と <code>justify</code> で位置を揃える。',
      },
    },
  ],
  grid: [
    {
      id: 'container',
      name: { en: 'Container', ja: '入れ物' },
      api: 'columns / autoFit / gap / align',
      desc: {
        en: 'Lays its children out in columns. <code>columns</code> fixes the number, and <code>autoFit</code> follows the width.',
        ja: '子を列に並べる。<code>columns</code> で列の数を固定し、<code>autoFit</code> で幅に合わせて列の数を変える。',
      },
    },
  ],
  icon: [
    {
      id: 'glyph',
      name: { en: 'Glyph', ja: 'グリフ' },
      api: 'icon / size / color',
      desc: {
        en: 'A lucide-react icon passed as <code>icon</code>. <code>size</code> and <code>color</code> take Schatten’s scale and semantic colours.',
        ja: '<code>icon</code> に渡した lucide-react のアイコン。<code>size</code> には Schatten のサイズの段階を、<code>color</code> には意味の色を指定する。',
      },
    },
  ],
  input: [
    {
      id: 'frame',
      name: { en: 'Frame', ja: '枠' },
      api: 'size / isError',
      desc: {
        en: 'Holds the field and its adornments. <code>isError</code> turns the border to the error colour.',
        ja: '入力欄とその左右の文字やアイコンをまとめる。<code>isError</code> で枠線がエラーの色になる。',
      },
    },
    {
      id: 'textLeft',
      name: { en: 'Leading text', ja: '前置きの文字' },
      api: 'textLeft',
      desc: {
        en: 'A unit or prefix. <code>iconLeft</code> puts an icon here instead. Not part of the input’s name.',
        ja: '単位や接頭辞。<code>iconLeft</code> でアイコンも置ける。入力欄の名前には含まれない。',
      },
    },
    {
      id: 'field',
      name: { en: 'Field', ja: '入力欄' },
      api: 'value / placeholder',
      desc: {
        en: 'The native <code>&lt;input&gt;</code>; other attributes go here.',
        ja: 'ネイティブの <code>&lt;input&gt;</code>。ほかの属性はこの要素に渡される。',
      },
    },
    {
      id: 'textRight',
      name: { en: 'Trailing text', ja: '後置きの文字' },
      api: 'textRight',
      desc: {
        en: 'A unit or suffix. <code>iconRight</code> puts an icon here instead. Not part of the input’s name.',
        ja: '単位や接尾辞。<code>iconRight</code> でアイコンも置ける。入力欄の名前には含まれない。',
      },
    },
  ],
  multiselect: [
    {
      id: 'trigger',
      name: { en: 'Field', ja: '入力欄' },
      api: '<MultiSelectTrigger>',
      desc: {
        en: 'Holds the chosen values and the input. <code>size</code> and <code>isError</code> match Input.',
        ja: '選んだ値と input を含む。<code>size</code> と <code>isError</code> は Input と同じ。',
      },
    },
    {
      id: 'tag',
      name: { en: 'Tag', ja: 'タグ' },
      desc: {
        en: 'One chosen value, with a button that removes it.',
        ja: '選んだ値の 1つ。外すボタンが付く。',
      },
    },
    {
      id: 'clear',
      name: { en: 'Clear button', ja: 'すべて外すボタン' },
      api: 'clearable',
      desc: { en: 'Removes every value.', ja: 'すべての値を外す。' },
    },
    {
      id: 'icon',
      name: { en: 'Chevron', ja: '矢印' },
      desc: { en: 'Marks the field as a list.', ja: '一覧が開く入力欄であることを示す。' },
    },
    {
      id: 'content',
      name: { en: 'Panel', ja: 'パネル' },
      api: '<MultiSelectContent>',
      desc: {
        en: 'Opens under the field and stays open while values are picked.',
        ja: '入力欄の下に開き、値を選んでいる間は開いたままになる。',
      },
    },
    {
      id: 'item',
      name: { en: 'Item', ja: '項目' },
      api: '<MultiSelectItem value>',
      desc: {
        en: 'One option. A chosen one carries a check mark.',
        ja: '1つの選択肢。選んだ項目にはチェックの印が付く。',
      },
    },
  ],
  pageheader: [
    {
      id: 'breadcrumb',
      name: { en: 'Breadcrumb', ja: 'パンくずリスト' },
      api: 'breadcrumb',
      desc: {
        en: 'Optional. Pass a <code>Breadcrumb</code>. It comes before the title.',
        ja: '省略できる。<code>Breadcrumb</code> を渡す。タイトルより前に置かれる。',
      },
    },
    {
      id: 'title',
      name: { en: 'Title', ja: 'タイトル' },
      api: 'title / headingLevel',
      desc: {
        en: 'Names the page. <code>headingLevel</code> sets the heading element, <code>h1</code> by default.',
        ja: 'ページの名前を書く。<code>headingLevel</code> で見出しのレベルを決める。標準は <code>h1</code>。',
      },
    },
    {
      id: 'description',
      name: { en: 'Description', ja: '説明' },
      api: 'description',
      desc: {
        en: 'Optional. Says what the page is for.',
        ja: '省略できる。このページで何ができるかを書く。',
      },
    },
    {
      id: 'actions',
      name: { en: 'Actions', ja: 'アクション' },
      api: 'actions',
      desc: {
        en: 'Optional. Buttons for the whole page, at the right of the title. They move below it on a narrow screen.',
        ja: '省略できる。ページ全体への操作のボタンを、タイトルの右側に置く。幅が狭い画面では下に移る。',
      },
    },
  ],
  popover: [
    {
      id: 'trigger',
      name: { en: 'Trigger', ja: 'トリガー' },
      api: '<PopoverTrigger>',
      desc: {
        en: 'The button that opens the panel.',
        ja: 'パネルを開くボタン。',
      },
    },
    {
      id: 'content',
      name: { en: 'Panel', ja: 'パネル' },
      api: '<PopoverContent>',
      desc: {
        en: 'Interactive content next to the trigger. <code>side</code> and <code>align</code> place it.',
        ja: 'トリガーの近くに出す、操作できる内容。<code>side</code> と <code>align</code> で位置を決める。',
      },
    },
    {
      id: 'close',
      name: { en: 'Close button', ja: '閉じるボタン' },
      api: '<PopoverClose>',
      desc: {
        en: 'Optional. Escape and a click outside also close the panel.',
        ja: '省略できる。Esc キーとパネルの外のクリックでも閉じる。',
      },
    },
  ],
  progress: [
    {
      id: 'bar',
      name: { en: 'Bar and track', ja: 'バーとトラック' },
      api: 'value / max / size',
      desc: {
        en: 'A native <code>&lt;progress&gt;</code>. The bar fills a faint track up to <code>value</code> out of <code>max</code>. <code>size</code> sets the thickness. Without <code>value</code>, the bar moves until the work finishes.',
        ja: 'ブラウザ標準の <code>&lt;progress&gt;</code>。薄いトラックを、<code>max</code> のうち <code>value</code> までバーが塗る。<code>size</code> で太さを決める。<code>value</code> を省くと、作業が終わるまでバーが動き続ける。',
      },
    },
  ],
  radio: [
    {
      id: 'group',
      name: { en: 'Group', ja: 'グループ' },
      api: '<RadioGroup>',
      desc: {
        en: 'Holds the value and the arrow-key movement. Name it with a legend or <code>aria-label</code>.',
        ja: '選択中の値と矢印キーでの移動を受け持つ。FieldSet のレジェンドか <code>aria-label</code> で名前を付ける。',
      },
    },
    {
      id: 'circle',
      name: { en: 'Circle', ja: '丸' },
      api: '<Radio value>',
      desc: {
        en: 'Filled when its <code>value</code> is the group’s value.',
        ja: '<code>value</code> がグループの値と一致すると塗られる。',
      },
    },
    {
      id: 'label',
      name: { en: 'Label', ja: 'ラベル' },
      api: 'label',
      desc: {
        en: 'Names the option. Clicking it selects the option too.',
        ja: '選択肢の名前。ラベルを押しても選択できる。',
      },
    },
  ],
  select: [
    {
      id: 'trigger',
      name: { en: 'Trigger', ja: 'トリガー' },
      api: '<SelectTrigger>',
      desc: {
        en: 'The button that opens the list. <code>size</code> and <code>isError</code> match Input.',
        ja: 'リストを開くボタン。<code>size</code> と <code>isError</code> は Input と同じ。',
      },
    },
    {
      id: 'value',
      name: { en: 'Value', ja: '値' },
      api: '<SelectValue placeholder>',
      desc: {
        en: 'The selected item’s text, or <code>placeholder</code> when none is selected.',
        ja: '選択中の項目の文字。未選択のときは <code>placeholder</code> を表示する。',
      },
    },
    {
      id: 'icon',
      name: { en: 'Chevron', ja: '矢印' },
      desc: {
        en: 'Marks the trigger as a list.',
        ja: 'リストを開くボタンであることを示す。',
      },
    },
    {
      id: 'content',
      name: { en: 'List', ja: 'リスト' },
      api: '<SelectContent>',
      desc: {
        en: 'The panel of items. It opens when the trigger is pressed.',
        ja: '項目を並べるパネル。トリガーを押すと開く。',
      },
    },
    {
      id: 'item',
      name: { en: 'Item', ja: '項目' },
      api: '<SelectItem value>',
      desc: {
        en: 'One option. The selected one carries a check mark.',
        ja: '1つの選択肢。選択中の項目にはチェックの印が付く。',
      },
    },
  ],
  separator: [
    {
      id: 'line',
      name: { en: 'Line', ja: '線' },
      api: 'orientation / decorative',
      desc: {
        en: 'A horizontal or vertical rule. With <code>decorative={false}</code> screen readers announce it as a separator.',
        ja: '水平か垂直の線。<code>decorative={false}</code> にすると、区切りとして読み上げられる。',
      },
    },
  ],
  sidebar: [
    {
      id: 'group',
      name: { en: 'Group', ja: 'グループ' },
      api: '<SidebarGroup>',
      desc: {
        en: 'One list of links.',
        ja: 'リンクの一覧1つ分。',
      },
    },
    {
      id: 'label',
      name: { en: 'Group label', ja: 'グループのラベル' },
      api: 'label',
      desc: {
        en: 'Optional. Names the list. It is not a heading element.',
        ja: '省略できる。一覧の名前になる。見出し要素にはならない。',
      },
    },
    {
      id: 'icon',
      name: { en: 'Icon', ja: 'アイコン' },
      api: 'icon',
      desc: {
        en: 'Optional. A Lucide icon before the label.',
        ja: '省略できる。ラベルの前に置く Lucide のアイコン。',
      },
    },
    {
      id: 'current',
      name: { en: 'Current page', ja: '現在のページ' },
      api: 'aria-current="page"',
      desc: {
        en: 'The link to the current page. The attribute adds the bar, the background and the heavier weight.',
        ja: '現在のページへのリンク。この属性で、左端の線・背景・太字が付く。',
      },
    },
    {
      id: 'count',
      name: { en: 'Count', ja: '件数' },
      api: 'notificationCount',
      desc: {
        en: 'Optional. A number on the right. Nothing is shown for <code>0</code>.',
        ja: '省略できる。右側に出す件数。<code>0</code> のときは何も表示しない。',
      },
    },
    {
      id: 'dot',
      name: { en: 'Dot', ja: 'ドット' },
      api: 'hasDot, dotLabel',
      desc: {
        en: 'Optional. Shows that something is new, without a number. <code>dotLabel</code> says what it means.',
        ja: '省略できる。新しいものがあることを、件数なしで示す。意味は <code>dotLabel</code> に書く。',
      },
    },
  ],
  skeleton: [
    {
      id: 'block',
      name: { en: 'Block', ja: 'ブロック' },
      api: 'className / style',
      desc: {
        en: 'An animated placeholder. Give it the width, height and radius of the content it stands for.',
        ja: 'アニメーションする仮の面。後から表示する内容と同じ幅・高さ・角丸を指定する。',
      },
    },
  ],
  spinner: [
    {
      id: 'graphic',
      name: { en: 'Graphic', ja: '図形' },
      api: 'type / size / variant',
      desc: {
        en: '<code>type</code> chooses the rotating arc or the ripple; <code>size</code> sets its size; <code>variant="inverted"</code> suits dark surfaces.',
        ja: '<code>type</code> で回転する弧か波紋かを選ぶ。<code>size</code> で大きさを決める。濃い色の面の上では <code>variant="inverted"</code> にする。',
      },
    },
  ],
  switch: [
    {
      id: 'track',
      name: { en: 'Track', ja: 'トラック' },
      api: 'checked / size',
      desc: {
        en: 'Filled when on.',
        ja: 'オンのときに塗られる。',
      },
    },
    {
      id: 'thumb',
      name: { en: 'Thumb', ja: 'つまみ' },
      desc: {
        en: 'Slides to the end when on, and shows a check mark.',
        ja: 'オンのときに端へ動き、チェックの印を表示する。',
      },
    },
    {
      id: 'label',
      name: { en: 'Label', ja: 'ラベル' },
      api: 'label',
      desc: {
        en: 'Names the setting. Clicking it toggles the switch too.',
        ja: '設定の名前。ラベルを押してもスイッチが切り替わる。',
      },
    },
  ],
  table: [
    {
      id: 'caption',
      name: { en: 'Caption', ja: 'キャプション' },
      api: '<TableCaption>',
      desc: {
        en: 'Names the table for screen readers.',
        ja: '表の名前。スクリーンリーダーで表の名前として読み上げられる。',
      },
    },
    {
      id: 'header',
      name: { en: 'Header row', ja: '見出し行' },
      api: '<TableHeader>',
      desc: {
        en: 'Wraps the row of column headings.',
        ja: '列見出しの行をまとめる。',
      },
    },
    {
      id: 'head',
      name: { en: 'Column heading', ja: '列見出し' },
      api: '<TableHead scope align>',
      desc: {
        en: 'Pass <code>scope="col"</code>. <code>align</code> must match the cells below.',
        ja: '<code>scope="col"</code> を指定する。<code>align</code> は下のセルとそろえる。',
      },
    },
    {
      id: 'row',
      name: { en: 'Row', ja: '行' },
      api: '<TableRow selected>',
      desc: {
        en: 'One record. <code>selected</code> highlights it.',
        ja: '1件分のデータ。<code>selected</code> で強調する。',
      },
    },
    {
      id: 'cell',
      name: { en: 'Cell', ja: 'セル' },
      api: '<TableCell align>',
      desc: {
        en: 'One value. Align numbers with <code>align="end"</code>.',
        ja: '1つの値。数値は <code>align="end"</code> で右にそろえる。',
      },
    },
  ],
  tabs: [
    {
      id: 'list',
      name: { en: 'Tab list', ja: 'タブの一覧' },
      api: '<TabsList>',
      desc: {
        en: 'The row of tabs. Arrow keys move between them.',
        ja: 'タブを並べる行。矢印キーでタブからタブへ移動する。',
      },
    },
    {
      id: 'trigger',
      name: { en: 'Tab', ja: 'タブ' },
      api: '<TabsTrigger value icon>',
      desc: {
        en: 'One tab. <code>icon</code> adds an icon before the label.',
        ja: '1つのタブ。<code>icon</code> でラベルの前にアイコンを付ける。',
      },
    },
    {
      id: 'active',
      name: { en: 'Active tab', ja: '選択中のタブ' },
      api: 'value / defaultValue',
      desc: {
        en: 'The selected tab. Its panel is the one on show.',
        ja: '選択されているタブ。対応するパネルを表示する。',
      },
    },
    {
      id: 'content',
      name: { en: 'Panel', ja: 'パネル' },
      api: '<TabsContent value>',
      desc: {
        en: 'The content of the active tab.',
        ja: '選択中のタブの内容。',
      },
    },
  ],
  tag: [
    {
      id: 'frame',
      name: { en: 'Frame', ja: '枠' },
      api: 'size / disabled',
      desc: { en: 'A square-cornered border with no fill.', ja: '角が直角の枠線で、塗りはない。' },
    },
    {
      id: 'icon',
      name: { en: 'Icon', ja: 'アイコン' },
      api: 'icon',
      desc: {
        en: 'Optional. A Lucide icon before the text.',
        ja: '省略できる。文字の前に置く Lucide のアイコン。',
      },
    },
    {
      id: 'label',
      name: { en: 'Text', ja: '文字' },
      api: 'children',
      desc: { en: 'The value the tag stands for.', ja: 'タグが示す値。' },
    },
    {
      id: 'remove',
      name: { en: 'Remove button', ja: '削除ボタン' },
      api: 'onRemove / removeLabel',
      desc: {
        en: 'Appears only with <code>onRemove</code>.',
        ja: '<code>onRemove</code> を渡したときだけ付く。',
      },
    },
  ],
  tagsinput: [
    {
      id: 'field',
      name: { en: 'Field', ja: '枠' },
      api: 'size / isError / className',
      desc: {
        en: 'The border around the tags and the input. It grows as the tags wrap.',
        ja: 'タグと入力欄を囲む枠。タグが折り返すと高くなる。',
      },
    },
    {
      id: 'tag',
      name: { en: 'Tag', ja: 'タグ' },
      api: 'value / defaultValue',
      desc: {
        en: 'One value, drawn with Tag: a faint fill and no border.',
        ja: '値の 1つ。枠線のない薄い塗りの Tag で描く。',
      },
    },
    {
      id: 'input',
      name: { en: 'Input', ja: '入力欄' },
      api: 'placeholder / delimiters',
      desc: { en: 'Where the next tag is typed.', ja: '次のタグを入力する欄。' },
    },
  ],
  text: [
    {
      id: 'heading',
      name: { en: 'Heading', ja: '見出し' },
      api: 'as / variant="heading" / size',
      desc: {
        en: '<code>as</code> sets the element; <code>variant</code> and <code>size</code> set the look, apart from the level.',
        ja: '<code>as</code> で要素を決める。見た目は見出しのレベルとは別に、<code>variant</code> と <code>size</code> で決める。',
      },
    },
    {
      id: 'body',
      name: { en: 'Body', ja: '本文' },
      api: 'size / color / leading',
      desc: {
        en: 'Running text. <code>color="muted"</code> for secondary text; <code>leading</code> sets the line height.',
        ja: '本文の文字。補足の文には <code>color="muted"</code> を使う。<code>leading</code> で行の高さを決める。',
      },
    },
  ],
  textarea: [
    {
      id: 'field',
      name: { en: 'Field', ja: '入力欄' },
      api: 'rows / size / isError',
      desc: {
        en: 'The native <code>&lt;textarea&gt;</code>. <code>rows</code> sets the starting height.',
        ja: 'ネイティブの <code>&lt;textarea&gt;</code>。<code>rows</code> で最初の高さを決める。',
      },
    },
  ],
  toast: [
    {
      id: 'icon',
      name: { en: 'Icon', ja: 'アイコン' },
      api: 'variant',
      desc: {
        en: 'Chosen by <code>variant</code>.',
        ja: '<code>variant</code> に応じて決まる。',
      },
    },
    {
      id: 'title',
      name: { en: 'Title', ja: 'タイトル' },
      api: 'title',
      desc: {
        en: 'What happened, in a few words.',
        ja: '何が起きたかを短く書く。',
      },
    },
    {
      id: 'description',
      name: { en: 'Description', ja: '説明' },
      api: 'description',
      desc: {
        en: 'Optional. Details of what happened.',
        ja: '省略できる。起きたことの詳細を書く。',
      },
    },
    {
      id: 'action',
      name: { en: 'Action', ja: 'アクション' },
      api: 'action',
      desc: {
        en: 'Optional. One button, such as Undo. Without an action, a close button takes this place.',
        ja: '省略できる。「元に戻す」などのボタンを1つ置く。アクションがないときは、ここに閉じるボタンが入る。',
      },
    },
    {
      id: 'timer',
      name: { en: 'Time left', ja: '残り時間' },
      api: '<Toaster showTimer>',
      desc: {
        en: 'Shrinks until the toast closes. Not shown on a toast that does not close on its own.',
        ja: 'Toast が閉じるまで縮んでいく。自動で閉じない Toast には表示しない。',
      },
    },
  ],
  tooltip: [
    {
      id: 'trigger',
      name: { en: 'Trigger', ja: 'トリガー' },
      api: '<TooltipTrigger>',
      desc: {
        en: 'A focusable element. The tooltip opens on hover and on keyboard focus.',
        ja: 'フォーカスできる要素。ホバーとキーボードのフォーカスでツールチップが開く。',
      },
    },
    {
      id: 'content',
      name: { en: 'Bubble', ja: '吹き出し' },
      api: '<TooltipContent side>',
      desc: {
        en: 'A short, non-interactive hint. <code>side</code> places it against the trigger.',
        ja: '操作できない短い補足。<code>side</code> でトリガーに対する位置を決める。',
      },
    },
  ],
}
