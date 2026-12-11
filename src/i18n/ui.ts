import type { VariantLabels } from '../components/ComponentVariants'
import type { CategoryId } from './guides'

// Site copy, both locales. Strings that carry inline markup (<code>…</code>)
// are marked `Html` and injected with `set:html` — they are authored
// constants, never user input.
//
// Shape: `common` (shell chrome) + one group per page. A missing string in
// either locale is a type error, so the two editions cannot drift apart.
// Per-component guide copy is in ./guides.ts.

// `en` is the default locale: it renders at `/`, and `ja` at `/ja/`.
// The site's primary reader is an evaluator who may not read Japanese, so the
// bare URL serves English; the Japanese edition is one click away.
export const locales = ['en', 'ja'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'en'

type Html = string

interface Common {
  langSwitchLabel: string
  themeToggleLabel: string
  navBrand: string
  navComponents: string
  navFoundations: string
}

interface Landing {
  metaDescription: string
  heroTitle: string
  heroLead: Html
  ctaGetStarted: string
  ctaComponents: string
  proofTitle: string
  proofDesc: string
  proofRenderLabel: string
  proofRenderButton: string
  proofFooter: Html
  calloutNote: Html
}

interface Keyword {
  word: string
  /** The same word in the other language, shown small beside it. */
  gloss: string
  meaning: string
}

/** One chapter of part 2. `statement` says what the element is, for the reader; it is not the heading of the principle (brand-concept §2.4) it stands for. `source` and `reason` carry that. */
interface Chapter {
  label: string
  statement: string
  source: string
  reason: Html
  /** Link text to the foundations page that lists every value. */
  more: string
}

// The page follows brand-concept §6: part 1 the brand (statement, story,
// keywords), part 2 the elements (color, type), part 3 in use.
/** A sub-heading inside a chapter, with the sentences under it. */
interface Part {
  title: string
  lead: Html
}

interface Brand {
  metaDescription: string
  pageTitle: string
  thesis: Html
  gradationPaper: string
  gradationInk: string
  navLabel: string

  storyLabel: string
  /** What Schatten set out to express, where its way of seeing comes from, and the name. */
  story: readonly [Html, Html, Html]

  keywordsLabel: string
  keywordsLead: string
  /** 簡素 / 階調 / 移ろい / 手の跡 — brand-concept §2.5, in the order of the parts they point at. */
  keywords: readonly [Keyword, Keyword, Keyword, Keyword]

  sourceLabel: string
  /** Part 2 has two chapters, color and type. Shadow and the seasons are parts of color. */
  color: Chapter
  /** 朱 and 藍. */
  colorTheme: Part
  /** 墨 and 和紙, and shadow drawn in their tones. */
  colorBase: Part
  /** The eight seasonal themes. */
  colorSeasons: Part
  type: Chapter

  /** 朱 / 墨 / 和紙 / 藍 — name, romanised primitive, role. */
  colorSwatches: readonly [
    { name: string; token: string; role: string },
    { name: string; token: string; role: string },
    { name: string; token: string; role: string },
    { name: string; token: string; role: string },
  ]
  seasonNames: readonly [string, string, string, string, string, string, string, string]
  faceSansRole: string
  faceSerifRole: string
  faceSampleLatin: string
  faceSampleJa: string
  faceSansWhy: string
  faceSerifWhy: string

  actionLabel: string
  actionStatement: string
  actionLead: string
  actionMore: string
  sampleBadge: string
  sampleTitle: string
  sampleBody: string
  samplePrimary: string
  sampleSecondary: string
  sampleNoteTitle: string
  sampleNoteBody: string
}

interface ComponentsPage {
  metaDescription: string
  pageTitle: string
  title: string
  lead: Html
  liveTitle: string
  liveDesc: string
  saveLabel: string
  savingDoneLabel: string
  switchLabel: string
  errorToggleLabel: string
  inputPlaceholder: string
  listLead: Html
  categories: Record<CategoryId, string>
  storybookTitle: string
  storybookNote: Html
}

interface ComponentDetail {
  usageTitle: string
  guideTitle: string
  doLabel: string
  dontLabel: string
  storybookCta: string
  breadcrumbLabel: string
  tabs: { overview: string; guidelines: string; accessibility: string }
  anatomyTitle: string
  anatomyLead: string
  anatomyMockNote: string
  variantsTitle: string
  propsTitle: string
  propsLead: Html
  propsColumns: { name: string; type: string; default: string; description: string }
  propsRequired: string
  propsInheritsDom: string
  propsNone: string
  /** Lead-in for the parts listed together because they declare no props. */
  propsBare: string
  a11yBuiltInTitle: string
  a11yBuiltInLead: string
  a11yYourJobTitle: string
  a11yYourJobLead: string
  a11yKeysTitle: string
  a11yKeysColumns: { key: string; action: string }
  a11yWcagTitle: string
  variantLabels: VariantLabels
}

/** Labels inside the live examples on the component pages. */
export interface DemoCopy {
  save: string
  cancel: string
  delete: string
  draft: string
  status: string
  name: string
  email: string
  errorMessage: string
  notifications: string
  terms: string
  message: string
  open: string
  menuRename: string
  menuDuplicate: string
  dialogTitle: string
  dialogBody: string
  optionA: string
  optionB: string
  tabA: string
  tabB: string
  tabBodyA: string
  tabBodyB: string
  hint: string
  noticeTitle: string
  noticeBody: string
  tableCaption: string
  tableItem: string
  tableAmount: string
  toastTitle: string
  toastBody: string
  undo: string
  close: string
  cardTitle: string
  cardBody: string
  /** BCP 47 tag for the date demos; `labels` below are in the same language. */
  calendarLocale: string
  previousMonth: string
  nextMonth: string
  openCalendar: string
  invalidDate: string
  dueDate: string
  emptyTitle: string
  emptyBody: string
  newProject: string
  faqQ1: string
  faqA1: string
  faqQ2: string
  faqA2: string
  faqQ3: string
  faqA3: string
  country: string
  countries: readonly string[]
  searchCountry: string
  noMatch: string
  // Do / Don't panels (GuideExample.tsx)
  personName: string
  initials: string
  selectAll: string
  importData: string
  viewSamples: string
  address: string
  postalCode: string
  city: string
  amount: string
  currencyUnit: string
  deliveryDay: string
  chooseDay: string
  switchOn: string
  navHome: string
  navPricing: string
  navBlog: string
  updatedAt: string
  tooltipLong: string
  learnMore: string
}

interface Strings {
  common: Common
  landing: Landing
  brand: Brand
  components: ComponentsPage
  detail: ComponentDetail
  demo: DemoCopy
}

export const ui: Record<Locale, Strings> = {
  en: {
    common: {
      langSwitchLabel: '日本語',
      themeToggleLabel: 'Toggle light / dark mode',
      navBrand: 'Brand',
      navComponents: 'Components',
      navFoundations: 'Foundations',
    },
    landing: {
      metaDescription:
        'Schatten design system — React components and a framework-agnostic CSS class API on one token foundation.',
      heroTitle: 'Interfaces with shadow, shipped in two layers.',
      heroLead:
        'React components, and CSS classes you can use in plain HTML. Schatten ships both on one set of design tokens.<br>This page is built with the React components and rendered to static HTML at build time; what reaches your browser is that HTML and the single stylesheet we publish.',
      ctaGetStarted: 'Get started',
      ctaComponents: 'Browse components',
      proofTitle: 'One button, two ways to write it',
      proofDesc:
        'React or plain HTML — the same single stylesheet arrives, so the render is identical.',
      proofRenderLabel: 'Render (live on this page)',
      proofRenderButton: 'Save',
      proofFooter:
        'This sample is painted by the same <code>dist/schatten.css</code> as the page you are reading.',
      calloutNote:
        'Dark mode follows the OS setting (<code>prefers-color-scheme</code>). That switch is the token layer’s job too — zero page-side code.',
    },
    brand: {
      pageTitle: 'Brand Concept',
      metaDescription:
        'Schatten brand concept — shadow as the gradation between paper and ink: what it takes from calligraphy, wabi-sabi, and In Praise of Shadows.',
      thesis:
        'Shadow is not the absence of light.<br>It is the <em>gradation</em> that arises between paper and ink.',
      gradationPaper: 'paper · washi',
      gradationInk: 'ink · shadow',
      navLabel: 'On this page',

      storyLabel: 'Story',
      story: [
        'What Schatten set out to express is Japanese aesthetics, calligraphy first among them. It turns the depth of ink, the white of paper, and the vermillion of a seal into UI tokens.',
        'Its way of seeing comes from wabi-sabi and from <em>In Praise of Shadows</em> by Jun’ichirō Tanizaki. That essay sees shadow as gradation, not as the absence of light.',
        'The name follows from it: Schatten is German for “shadow.”',
      ],

      keywordsLabel: 'Keywords',
      keywordsLead:
        'Four words describe its character. Each one leads to a part of the page below.',
      keywords: [
        {
          word: 'Simplicity',
          gloss: '簡素',
          meaning: 'Few colors, and one meaning for each.',
        },
        {
          word: 'Gradation',
          gloss: '階調',
          meaning: 'Difference is drawn in the tones between white and black, not in the two ends.',
        },
        {
          word: 'Transience',
          gloss: '移ろい',
          meaning: 'Color changes with the season. Legibility does not.',
        },
        {
          word: 'Trace of the hand',
          gloss: '手の跡',
          meaning: 'Typefaces that keep a sense of handwork.',
        },
      ],

      sourceLabel: 'Source',
      color: {
        label: 'Color',
        statement: 'Calligraphy’s colors, chosen from Japan’s traditional colors.',
        source: 'The tools of calligraphy, and the shadow of In Praise of Shadows',
        reason:
          'There are four colors, all chosen from Japan’s traditional colors. The palette is kept small, and each color holds one meaning.',
        more: 'Every color, in Foundations',
      },
      colorTheme: {
        title: 'Theme colors',
        lead: 'Vermillion is calligraphy’s red (the seal paste under a signature, the ink of a teacher’s corrections) and also the red of shrine gates and lacquer. Indigo is the color of indigo dyeing, set on the everyday side against ceremonial vermillion. Vermillion is the brand color; danger is signalled by a separate red.',
      },
      colorBase: {
        title: 'Base colors',
        lead: 'Sumi and washi are the ink and paper of calligraphy: ink for text and foreground, paper for surfaces and ground. Shadow is drawn in their tones, not through the darkness of a <code>box-shadow</code>. The two match in lightness and chroma on all eleven steps; only the hue differs. Ink leans cool at hue 250, paper leans warm at hue 70.',
      },
      colorSeasons: {
        title: 'Seasonal color patterns',
        lead: 'Color changes with the time of year. The year is divided at eight of the twenty-four solar terms: the four beginnings (of spring, summer, autumn, and winter) and the two solstices and two equinoxes. A season changes hue and chroma only. Lightness does not change, so legibility is the same in every season.',
      },
      type: {
        label: 'Type',
        statement: 'Typefaces chosen to suit calligraphy.',
        source: 'Calligraphy',
        reason:
          'The serif role uses faces whose strokes vary in weight and keep a sense of handwork; EB Garamond is based on letterforms written with a pen. The sans role uses faces that are plain and restrained. In both roles a Latin face is paired with a Japanese face in one stack.',
        more: 'Sizes and leading, in Foundations',
      },

      colorSwatches: [
        {
          name: 'Vermillion',
          token: '朱 · vermillion',
          role: 'The brand color. Calligraphy’s red, and the red of shrine gates and lacquer.',
        },
        {
          name: 'Sumi ink',
          token: '墨 · sumi',
          role: 'Foreground and text. An achromatic that leans cool.',
        },
        {
          name: 'Washi paper',
          token: '和紙 · alabaster',
          role: 'Surfaces and ground. An achromatic that leans warm.',
        },
        {
          name: 'Indigo',
          token: '藍 · indigo',
          role: 'The second brand color. The color of indigo dyeing.',
        },
      ],
      seasonNames: [
        'Spring begins',
        'Spring equinox',
        'Summer begins',
        'Summer solstice',
        'Autumn begins',
        'Autumn equinox',
        'Winter begins',
        'Winter solstice',
      ],
      faceSansRole: 'sans — UI and body',
      faceSerifRole: 'serif — headings and long form',
      faceSampleLatin: 'Paper &amp; Ink',
      faceSampleJa: '紙と墨',
      faceSansWhy: 'Plain and restrained',
      faceSerifWhy: 'Strokes vary in weight; a sense of handwork',

      actionLabel: 'Schatten in Action',
      actionStatement: 'These colors and typefaces become components.',
      actionLead:
        'The sample below is made of the React components as shipped. No color or typeface was added for this page.',
      actionMore: 'See every component',
      sampleBadge: 'Draft',
      sampleTitle: 'Autumn exhibition',
      sampleBody: 'Twelve works on paper. Opens on the first day of autumn.',
      samplePrimary: 'Publish',
      sampleSecondary: 'Preview',
      sampleNoteTitle: 'Two works have no caption yet',
      sampleNoteBody: 'Add captions before you publish.',
    },
    components: {
      pageTitle: 'Components',
      metaDescription:
        'Every Schatten component, with a live React island — the second delivery layer, running on this page.',
      title: 'Components',
      lead: 'Every component, with a guide on when and how to use it.',
      liveTitle: 'Live — this corner is a React island',
      liveDesc:
        'The rest of this site uses the same React components, rendered to static HTML at build time with no JavaScript shipped. This card hydrates them for real — real state, real events, real ARIA wiring — through the same exports map a consumer uses.',
      saveLabel: 'Save',
      savingDoneLabel: 'Saved ✓',
      switchLabel: 'Notifications',
      errorToggleLabel: 'Show the error state',
      inputPlaceholder: 'Email address',
      listLead:
        'Generated at build time from the published <code>@yasmro/schatten</code> package: every component that ships a CSS subpath.',
      categories: {
        action: 'Action',
        form: 'Form',
        display: 'Data display',
        navigation: 'Navigation',
        feedback: 'Feedback',
        overlay: 'Overlay',
      },
      storybookTitle: 'Storybook',
      storybookNote:
        '<a href="%STORYBOOK%">Storybook</a> is where behavior is verified and tested. Each component page links to its own entry.',
    },
    detail: {
      usageTitle: 'Usage',
      guideTitle: 'Guidelines',
      doLabel: 'Do',
      dontLabel: 'Don’t',
      storybookCta: 'Open in Storybook',
      breadcrumbLabel: 'Breadcrumb',
      tabs: { overview: 'Overview', guidelines: 'Guidelines', accessibility: 'Accessibility' },
      anatomyTitle: 'Parts',
      anatomyLead:
        'The parts the component is made of, and the prop or sub-component that sets each one.',
      anatomyMockNote:
        'This component shows its content only once opened in the browser, so the diagram rebuilds the open state from Card, Button and similar components.',
      variantsTitle: 'Variants',
      propsTitle: 'Props',
      propsLead:
        'Generated at build time from the type declarations of the published package. Descriptions are the library’s TSDoc.',
      propsColumns: { name: 'Prop', type: 'Type', default: 'Default', description: 'Description' },
      propsRequired: 'required',
      propsInheritsDom: 'Also accepts the attributes of the underlying HTML element.',
      propsNone: 'No props of its own.',
      propsBare:
        'These parts declare no props of their own and accept the attributes of the underlying HTML element:',
      a11yBuiltInTitle: 'Built into the component',
      a11yBuiltInLead: 'Holds without extra work.',
      a11yYourJobTitle: 'Your part',
      a11yYourJobLead: 'What the page using the component must do.',
      a11yKeysTitle: 'Keyboard',
      a11yKeysColumns: { key: 'Key', action: 'Action' },
      a11yWcagTitle: 'Related WCAG 2.2 success criteria',
      variantLabels: {
        state: 'state',
        default: 'default',
        disabled: 'disabled',
        error: 'isError',
        loading: 'isLoading',
        readOnly: 'readOnly',
        checked: 'checked',
        unchecked: 'unchecked',
        indeterminate: 'indeterminate',
        withIcon: 'icon',
        iconOnly: 'icon only',
      },
    },
    demo: {
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      draft: 'Draft',
      status: 'Active',
      name: 'Name',
      email: 'Email address',
      errorMessage: 'Enter a full address, like name@example.com.',
      notifications: 'Notifications',
      terms: 'Accept the terms',
      message: 'Message',
      open: 'Open',
      menuRename: 'Rename',
      menuDuplicate: 'Duplicate',
      dialogTitle: 'Delete this project?',
      dialogBody: 'This cannot be undone.',
      optionA: 'Free',
      optionB: 'Pro',
      tabA: 'Account',
      tabB: 'Billing',
      tabBodyA: 'Account settings.',
      tabBodyB: 'Billing settings.',
      hint: 'A short hint',
      noticeTitle: 'Trial ends soon',
      noticeBody: 'Add a payment method to keep your data.',
      tableCaption: 'Invoices',
      tableItem: 'Item',
      tableAmount: 'Amount',
      toastTitle: 'Saved',
      toastBody: 'Your team can see the changes now.',
      undo: 'Undo',
      close: 'Close',
      cardTitle: 'Usage',
      cardBody: '12 of 20 seats in use.',
      calendarLocale: 'en-US',
      previousMonth: 'Previous month',
      nextMonth: 'Next month',
      openCalendar: 'Choose date',
      invalidDate: 'Enter a valid date.',
      dueDate: 'Due date',
      emptyTitle: 'No projects yet',
      emptyBody: 'Create a project to get started.',
      newProject: 'New project',
      faqQ1: 'Can I change my plan later?',
      faqA1: 'Yes. The new plan applies from the next billing period.',
      faqQ2: 'How do I cancel?',
      faqA2: 'Open Billing in the settings and choose Cancel plan.',
      faqQ3: 'Is there a student discount?',
      faqA3: 'Not at the moment.',
      country: 'Country',
      countries: ['Japan', 'France', 'Germany', 'Brazil', 'Canada', 'Kenya'],
      searchCountry: 'Search countries',
      noMatch: 'No matching country.',
      personName: 'Jane Doe',
      initials: 'JD',
      selectAll: 'Select all files',
      importData: 'Import',
      viewSamples: 'View samples',
      address: 'Address',
      postalCode: 'Postal code',
      city: 'City',
      amount: 'Amount',
      currencyUnit: 'USD',
      deliveryDay: 'Delivery day',
      chooseDay: 'Choose a day',
      switchOn: 'On',
      navHome: 'Home',
      navPricing: 'Pricing',
      navBlog: 'Blog',
      updatedAt: 'Updated Nov 14',
      tooltipLong:
        'Members can view and edit. Owners can also change billing and remove members. See the member settings for details.',
      learnMore: 'Learn more',
    },
  },
  ja: {
    common: {
      langSwitchLabel: 'English',
      themeToggleLabel: 'ライト / ダークを切り替え',
      navBrand: 'ブランド',
      navComponents: 'コンポーネント',
      navFoundations: 'ファンデーション',
    },
    landing: {
      metaDescription:
        'Schatten design system — React コンポーネントと、フレームワークに依存しない CSS クラス API を、共通のトークン基盤の上に。',
      heroTitle: '階調のあるインターフェースを、ふたつの配信層で。',
      heroLead:
        'React のコンポーネントと、素の HTML で使える CSS クラス。Schatten はこの両方を、共通のデザイントークンの上で提供しています。<br>このページ自体も React コンポーネントで組み、ビルド時に静的 HTML へ書き出しています。ブラウザに届くのは、その HTML と配布している CSS 1 枚です。',
      ctaGetStarted: 'Get started',
      ctaComponents: 'コンポーネントを見る',
      proofTitle: 'ひとつのボタン、ふたつの書き方',
      proofDesc: 'React でも、素の HTML でも、届く CSS は同じ 1 枚。だから描画も同じになります。',
      proofRenderLabel: 'Render(このページの実物)',
      proofRenderButton: '保存',
      proofFooter:
        'この見本を描画しているのも、いま読んでいるページ全体と同じ <code>dist/schatten.css</code> です。',
      calloutNote:
        'ダークモードは OS 設定に追従します(<code>prefers-color-scheme</code>)。この切り替えもトークン層の仕事で、ページ側のコードはゼロです。',
    },
    brand: {
      pageTitle: 'ブランドコンセプト',
      metaDescription:
        'Schatten のブランドコンセプト。紙と墨の階調。書道、わびさび、『陰翳礼讃』から取ってきたもの。',
      thesis: '影は、光の不在ではなく、<br>紙と墨のあいだの<em>階調</em>である。',
      gradationPaper: '紙 · 和紙',
      gradationInk: '墨 · 影',
      navLabel: 'このページの目次',

      storyLabel: 'ストーリー',
      story: [
        'Schatten が表したかったのは、書道をはじめとする日本の美。墨の濃淡と、紙の白と、落款の朱を、UI のトークンに置き換えた。',
        '考え方は、わびさびと『陰翳礼讃』(谷崎潤一郎)から取った。『陰翳礼讃』は、陰影を光の不在ではなく階調として見る。',
        '名前もここから付けた。Schatten は、ドイツ語で「影」。',
      ],

      keywordsLabel: 'キーワード',
      keywordsLead: 'Schatten の性格を表す言葉は 4 つ。それぞれが、下の節につながる。',
      keywords: [
        {
          word: '簡素',
          gloss: 'Simplicity',
          meaning: '色数を少なくし、一色に一つの意味を持たせる。',
        },
        {
          word: '階調',
          gloss: 'Gradation',
          meaning: '差を、白と黒ではなく、あいだの濃淡でつける。',
        },
        {
          word: '移ろい',
          gloss: 'Transience',
          meaning: '季節で色が変わっても、読みやすさは変わらない。',
        },
        {
          word: '手の跡',
          gloss: 'Trace of the hand',
          meaning: '手仕事の名残を感じさせる書体を選ぶ。',
        },
      ],

      sourceLabel: '由来',
      color: {
        label: '色',
        statement: '日本の伝統色から、書道の色を選んだ。',
        source: '書道の道具と、『陰翳礼讃』の陰影',
        reason:
          '色は四つ。どれも、日本の伝統色から選んだ。色数を少なくし、一色に一つの意味を持たせている。',
        more: 'すべての色は、ファンデーションへ',
      },
      colorTheme: {
        title: 'テーマカラー',
        lead: '朱は、書道の朱(落款の印泥、添削の朱墨)で、鳥居と漆の朱でもある。藍は藍染の色で、日常の側の色として、儀礼の側の朱と対にした。朱はブランドの色で、危険を示す色には別の紅を使う。',
      },
      colorBase: {
        title: 'ベースカラー',
        lead: '墨と和紙は、書の墨と紙。墨を文字と前景に、和紙を面と背景に使う。陰影は、<code>box-shadow</code> の濃さではなく、墨と和紙の濃淡で表す。墨と和紙は、11 段すべてで明度と彩度が同じで、色相だけが違う。墨は寒色の 250、和紙は暖色の 70。',
      },
      colorSeasons: {
        title: '季節をテーマとしたカラーパターン',
        lead: '時季に合わせて、色が変わる。区切りは、二十四節気のうちの八つで、四立(立春・立夏・立秋・立冬)と二至二分(春分・秋分・夏至・冬至)。季節は色相と彩度だけを変える。明度は変えないので、どの季節でも読みやすさは同じ。',
      },
      type: {
        label: '書体',
        statement: '書道の雰囲気に合う書体を選んだ。',
        source: '書道',
        reason:
          'serif には、線の太さに強弱があり、手仕事の名残を感じさせる書体を選んだ。EB Garamond は、ペンで書いた字形に基づく。sans には、装飾が少なく控えめな書体を選んだ。sans も serif も、欧文と和文を対にしてひとつのスタックにしている。',
        more: 'サイズと行送りは、ファンデーションへ',
      },

      colorSwatches: [
        {
          name: '朱',
          token: 'vermillion',
          role: 'ブランドの色。書道の朱で、鳥居と漆の朱でもある。',
        },
        {
          name: '墨',
          token: 'sumi',
          role: '文字と前景。寒色寄りの無彩色。',
        },
        {
          name: '和紙',
          token: 'alabaster',
          role: '面と背景。暖色寄りの無彩色。',
        },
        {
          name: '藍',
          token: 'indigo',
          role: '第二のブランドの色。藍染の色。',
        },
      ],
      seasonNames: ['立春', '春分', '立夏', '夏至', '立秋', '秋分', '立冬', '冬至'],
      faceSansRole: 'sans — UI・本文',
      faceSerifRole: 'serif — 見出し・長文',
      faceSampleLatin: 'Paper &amp; Ink',
      faceSampleJa: '紙と墨',
      faceSansWhy: '装飾が少なく、控えめ',
      faceSerifWhy: '線の太さに強弱があり、手仕事の名残がある',

      actionLabel: '使用例',
      actionStatement: 'この色と書体で、コンポーネントを組む。',
      actionLead:
        '下の見本は、配布している React コンポーネントをそのまま並べたもの。このページのための色や書体は足していない。',
      actionMore: 'すべてのコンポーネントを見る',
      sampleBadge: '下書き',
      sampleTitle: '秋の展示',
      sampleBody: '紙の作品 12 点。立秋に公開する。',
      samplePrimary: '公開する',
      sampleSecondary: 'プレビュー',
      sampleNoteTitle: '説明文のない作品が 2 点ある',
      sampleNoteBody: '公開する前に、説明文を足す。',
    },
    components: {
      pageTitle: 'コンポーネント',
      metaDescription:
        'Schatten の全コンポーネント一覧と、React island によるライブデモ — 第二の配信層がこのページで動いている。',
      title: 'コンポーネント',
      lead: '全コンポーネントの一覧。各ページに、使いどころと使い方のガイドがある。',
      liveTitle: 'Live — この一角だけ React island',
      liveDesc:
        'サイトの他の部分も同じ React コンポーネントで組んでいるが、ビルド時に静的 HTML へ書き出していて JavaScript は届かない。この一角だけは hydrate していて、state もイベントも ARIA 配線も実際に動く。利用者が使うのと同じ exports map を、そのまま経由している。',
      saveLabel: '保存',
      savingDoneLabel: '保存しました ✓',
      switchLabel: '通知',
      errorToggleLabel: 'エラー状態にする',
      inputPlaceholder: 'メールアドレス',
      listLead:
        'ビルド時に npm の <code>@yasmro/schatten</code> パッケージから生成している。CSS サブパスを持つコンポーネントがそのまま並ぶ。',
      categories: {
        action: 'アクション',
        form: 'フォーム',
        display: 'データ表示',
        navigation: 'ナビゲーション',
        feedback: 'フィードバック',
        overlay: 'オーバーレイ',
      },
      storybookTitle: 'Storybook',
      storybookNote:
        '動作検証とテストは <a href="%STORYBOOK%">Storybook</a> で行う。各コンポーネントのページから、該当する項目へ移動できる。',
    },
    detail: {
      usageTitle: '使い方',
      guideTitle: 'ガイドライン',
      doLabel: '良い例',
      dontLabel: '悪い例',
      storybookCta: 'Storybook で開く',
      breadcrumbLabel: 'パンくずリスト',
      tabs: { overview: '概要', guidelines: 'ガイドライン', accessibility: 'アクセシビリティ' },
      anatomyTitle: 'パーツ',
      anatomyLead:
        'コンポーネントを構成するパーツと、各パーツを指定する Props またはサブコンポーネントを示す。',
      anatomyMockNote:
        'このコンポーネントは、ブラウザで操作して開いたときにだけ中身を表示する。このため図は開いた状態を Card や Button などで再現している。',
      variantsTitle: 'バリエーション',
      propsTitle: 'Props',
      propsLead:
        'この表は、公開されたパッケージの型定義から、ビルド時に生成している。説明はライブラリの TSDoc をそのまま載せているので、英語で表示する。',
      propsColumns: { name: 'Prop', type: '型', default: '既定値', description: '説明' },
      propsRequired: '必須',
      propsInheritsDom: 'このほか、描画する HTML 要素の属性を受け取る。',
      propsNone: '独自の Props はない。',
      propsBare: '次のパーツは独自の Props を持たず、描画する HTML 要素の属性を受け取る。',
      a11yBuiltInTitle: 'コンポーネントが満たしていること',
      a11yBuiltInLead: '使う側で追加の実装は要らない。',
      a11yYourJobTitle: '使う側で対応すること',
      a11yYourJobLead: 'コンポーネントを使うページで実装する。',
      a11yKeysTitle: 'キーボード操作',
      a11yKeysColumns: { key: 'キー', action: '動作' },
      a11yWcagTitle: '関連する WCAG 2.2 の達成基準',
      variantLabels: {
        state: '状態',
        default: '標準',
        disabled: 'disabled',
        error: 'isError',
        loading: 'isLoading',
        readOnly: 'readOnly',
        checked: 'オン',
        unchecked: 'オフ',
        indeterminate: '中間',
        withIcon: 'アイコン付き',
        iconOnly: 'アイコンのみ',
      },
    },
    demo: {
      save: '保存',
      cancel: 'キャンセル',
      delete: '削除',
      draft: '下書き',
      status: '有効',
      name: '名前',
      email: 'メールアドレス',
      errorMessage: 'name@example.com の形式で入力してください。',
      notifications: '通知',
      terms: '利用規約に同意する',
      message: 'メッセージ',
      open: '開く',
      menuRename: '名前を変更',
      menuDuplicate: '複製',
      dialogTitle: 'このプロジェクトを削除しますか?',
      dialogBody: 'この操作は取り消せません。',
      optionA: '無料プラン',
      optionB: '有料プラン',
      tabA: 'アカウント',
      tabB: '請求',
      tabBodyA: 'アカウントの設定。',
      tabBodyB: '請求の設定。',
      hint: '短い補足',
      noticeTitle: 'トライアルがまもなく終了します',
      noticeBody: 'データを保持するには、支払い方法を追加してください。',
      tableCaption: '請求書',
      tableItem: '項目',
      tableAmount: '金額',
      toastTitle: '保存しました',
      toastBody: '変更がチームのメンバーにも表示されます。',
      undo: '元に戻す',
      close: '閉じる',
      cardTitle: '利用状況',
      cardBody: '20 席中 12 席を使用中。',
      calendarLocale: 'ja-JP',
      previousMonth: '前の月',
      nextMonth: '次の月',
      openCalendar: '日付を選ぶ',
      invalidDate: '正しい日付を入力してください。',
      dueDate: '期日',
      emptyTitle: 'プロジェクトはまだありません',
      emptyBody: 'プロジェクトを作成して始めましょう。',
      newProject: '新しいプロジェクト',
      faqQ1: 'あとからプランを変更できますか?',
      faqA1: 'できます。新しいプランは次の請求期間から適用されます。',
      faqQ2: '解約するにはどうすればよいですか?',
      faqA2: '設定の「請求」を開き、「プランを解約」を選んでください。',
      faqQ3: '学生向けの割引はありますか?',
      faqA3: '現在はありません。',
      country: '国',
      countries: ['日本', 'フランス', 'ドイツ', 'ブラジル', 'カナダ', 'ケニア'],
      searchCountry: '国を検索',
      noMatch: '一致する国はありません。',
      personName: '山田 花子',
      initials: '山田',
      selectAll: 'すべてのファイル',
      importData: 'インポート',
      viewSamples: 'サンプルを見る',
      address: '住所',
      postalCode: '郵便番号',
      city: '市区町村',
      amount: '金額',
      currencyUnit: '円',
      deliveryDay: '配達の曜日',
      chooseDay: '曜日を選択',
      switchOn: 'オン',
      navHome: 'ホーム',
      navPricing: '料金',
      navBlog: 'ブログ',
      updatedAt: '11月14日に更新',
      tooltipLong:
        'メンバーは閲覧と編集ができます。オーナーは請求の変更とメンバーの削除もできます。詳しくはメンバーの設定を見てください。',
      learnMore: '詳しく見る',
    },
  },
}

// Deploy subpath (astro.config `base`, e.g. `/schatten/pr/494/site/` on the
// PR preview). '/' locally. Normalized to no trailing slash for concatenation.
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '')

/** Route prefix for a locale (base-aware: `${base}/` or `${base}/ja/`). */
export const localePath = (locale: Locale): string =>
  locale === defaultLocale ? `${BASE}/` : `${BASE}/${locale}/`
