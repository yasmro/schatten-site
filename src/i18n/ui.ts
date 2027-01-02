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
  headingTypeText: string
  headingTypeLabel: string
  navBrand: string
  navComponents: string
  navFoundations: string
  navGuides: string
}

interface Landing {
  metaDescription: string
  heroTitle: Html
  heroLead: string
  ctaGetStarted: string
  ctaComponents: string
  installCopy: string
  seasonTitle: string
  seasonLead: string
  seasonLabel: string
  seasonNone: string
  layersTitle: string
  layersLead: string
  layersReact: string
  layersHtml: string
  layersNote: Html
  sampleButton: string
  componentsTitle: string
  componentsLead: string
  componentsAll: string
  groundTitle: string
  foundationsTitle: string
  foundationsBody: string
  brandTitle: string
  brandBody: string
}

interface Brand {
  metaDescription: string
  pageTitle: string
  thesis: Html
  /** Plain-language origin statement: the German name, the source essay, the design intent. Deliberately unpoetic — sits under `thesis`, not instead of it. */
  origin: Html
  gradationPaper: string
  gradationInk: string

  colorLabel: string
  colorTitle: string
  colorLead: Html
  /** 朱 / 墨 / 和紙 / 藍 — name, romanised primitive, role. */
  colorSwatches: readonly [
    { name: string; token: string; role: string },
    { name: string; token: string; role: string },
    { name: string; token: string; role: string },
    { name: string; token: string; role: string },
  ]
  warmCoolTitle: string
  warmCoolLead: Html
  warmLabel: string
  coolLabel: string
  achromaticLabel: string
  chromaticLabel: string
  mirrorTitle: string
  mirrorLead: Html
  chromaticRampTitle: string
  oklchNote: Html

  seasonsLabel: string
  seasonsTitle: string
  seasonsLead: Html
  seasonNames: readonly [string, string, string, string, string, string, string, string]
  seasonsNote: string

  typeLabel: string
  typeTitle: string
  typeLead1: Html
  typeLead2: Html
  faceSansRole: string
  faceSerifRole: string
  faceSampleLatin: string
  faceSampleJa: string
  scaleTitle: string
  scaleLead: Html
  scaleSample: string
  roleNote: Html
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
  sourceCta: string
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
  requiredBadge: string
  optionalBadge: string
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
  // Day info on the date components (DateExamples.tsx)
  rangeStart: string
  rangeEnd: string
  startDate: string
  endDate: string
  stayDates: string
  holidays: string
  holidayCulture: string
  holidayLabor: string
  prices: string
  /** `%s` is the amount. */
  priceYen: string
  soldOut: string
  /** Under the day number, so a few characters only. */
  soldOutShort: string
  // Backdrop
  backdropHeading: string
  backdropBody: string
  backdropCard: string
  backdropSoft: string
  backdropVivid: string
  backdropPause: string
  backdropPlay: string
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
  // Breadcrumb and Sidebar
  breadcrumbName: string
  sidebarName: string
  workspace: string
  settings: string
  projects: string
  inbox: string
  unread: string
  learnMore: string
  pageDescription: string
  // AvatarGroup, Avatar status and Progress
  memberNames: readonly string[]
  memberInitials: readonly string[]
  projectMembers: string
  online: string
  uploadName: string
  /** Accessible name of the "+N" chip; `{n}` is replaced by the count. */
  moreMembers: string
  // Tag, TagsInput and MultiSelect. `{t}` is replaced by a value, `{n}` by a number.
  keywords: string
  keywordValues: readonly string[]
  keywordPlaceholder: string
  removeValue: string
  restoreTags: string
  valueAdded: string
  valuesAdded: string
  valueRemoved: string
  valueSelected: string
  valueDuplicate: string
  valueRefused: string
  maxSelected: string
  clearAll: string
  // CellGroup
  counts: readonly { value: string; label: string }[]
  preferences: readonly { label: string; value: string }[]
  applications: string
  applicationsNote: string
  increased: string
  // Code. A word between backticks is drawn with Code.
  codeText: string
  codeItems: readonly string[]
  codeShort: string
  codeHeading: string
  codeLink: string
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
      headingTypeText: 'Headings: fluid',
      headingTypeLabel: 'Headings: fluid size and tighter Japanese punctuation',
      navBrand: 'Brand',
      navComponents: 'Components',
      navFoundations: 'Foundations',
      navGuides: 'Guides',
    },
    landing: {
      metaDescription:
        'Schatten design system — React components and a framework-agnostic CSS class API on one token foundation.',
      heroTitle: 'One design system,<br>for React and plain HTML',
      heroLead:
        'Use Schatten as React components, or write its CSS classes straight into your markup. Both read the same design tokens, so a button looks the same either way.',
      ctaGetStarted: 'Get started',
      ctaComponents: 'Browse components',
      installCopy: 'Copy the install command',
      seasonTitle: 'Colors that follow the calendar',
      seasonLead:
        'This page opens in the season of today’s date. Pick another one and only the colors change. Every season has the same lightness, so text stays just as readable.',
      seasonLabel: 'Season',
      seasonNone: 'No season',
      layersTitle: 'Write it in React or in HTML',
      layersLead:
        'The button under each sample is live: one is the React component, the other is the HTML as written.',
      layersReact: 'React',
      layersHtml: 'HTML',
      layersNote:
        'For components that open, close or select, such as Dialog and Select, the CSS covers the look only. The behavior comes from the React component or your own JavaScript.',
      sampleButton: 'Save',
      componentsTitle: '{count} components, documented',
      componentsLead:
        'Each page has a live demo, usage guidelines, props, and accessibility notes.',
      componentsAll: 'See all components',
      groundTitle: 'What the look is built on',
      foundationsTitle: 'Foundations',
      foundationsBody:
        'Color, typography, spacing, motion and the other tokens, with their values and when to use them.',
      brandTitle: 'Brand concept',
      brandBody: 'Why a library named “shadow” is drawn as a gradation between paper and ink.',
    },
    brand: {
      pageTitle: 'Brand Concept',
      metaDescription:
        'Schatten brand concept — shadow as the gradation between paper and ink: sumi, washi, vermillion, indigo, and the eight seasonal markers.',
      thesis:
        'Shadow is not the absence of light.<br>It is the <em>gradation</em> that arises between paper and ink.',
      origin:
        'Schatten is German for “shadow.” It implements the portfolio site’s brand concept, <em>In Praise of Shadows</em> (Jun’ichirō Tanizaki), as component-level design tokens instead of page-level visuals.',
      gradationPaper: 'paper · washi',
      gradationInk: 'ink · shadow',

      colorLabel: 'Color',
      colorTitle: 'Four colors, named in Japanese',
      colorLead:
        'Schatten’s primitives carry Japanese names. The values below are the real v1.0.0 tokens (<a href="https://github.com/yasmro/schatten/blob/v1.0.0/src/core/tokens/primitives.css"><code>src/core/tokens/primitives.css</code></a> in <code>yasmro/schatten</code>).',
      colorSwatches: [
        {
          name: 'Vermillion',
          token: '朱 · vermillion',
          role: 'The brand’s heat. The vermillion of shrine gates, seals, and lacquer.',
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
          role: 'The second brand color. Ink that carries chroma.',
        },
      ],
      warmCoolTitle: 'Ink runs cool, paper runs warm — at identical chroma',
      warmCoolLead:
        '<code>sumi</code> and <code>alabaster</code> share the same lightness and the same chroma; <strong>only the hue differs, 250 against 70</strong>. Both read as near-neutral, yet ink tilts blue and paper tilts yellow.',
      warmLabel: 'warm',
      coolLabel: 'cool',
      achromaticLabel: 'achromatic',
      chromaticLabel: 'chromatic',
      mirrorTitle: 'All eleven steps are mirrored',
      mirrorLead:
        'This is not a fact about the <code>-500</code> rung alone. <strong>Every one of the eleven steps matches in lightness and chroma; only the hue parts.</strong> Ink and paper share one ladder.',
      chromaticRampTitle: 'The chromatic pair has the same eleven steps',
      oklchNote:
        'Everything is defined in OKLCH. The space is perceptually uniform, so “the same lightness” holds <strong>to the eye</strong>, not merely in the arithmetic.',

      seasonsLabel: 'Seasons',
      seasonsTitle: 'Eight seasons, one lightness',
      seasonsLead:
        'A season (a Special theme) swaps only the <code>--color-theme-*</code> ramp. Every 500 rung sits at L 64%, every 700 rung at L 46% — hue and chroma move, nothing else. The dates match the classical <strong>eight markers</strong>: the four beginnings and the two solstices and equinoxes.',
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
      seasonsNote:
        'Seasons turn; legibility does not. The eight markers carry color alone and never touch the lightness ladder.',

      typeLabel: 'Type',
      typeTitle: 'Speaking two languages at once',
      typeLead1:
        'The <strong>structure</strong> is Western engineering vocabulary — shadcn, Radix, OKLCH, BEM, CVA. The <strong>surface</strong> is Japanese aesthetic vocabulary — vermillion, ink, washi, indigo, the eight markers. Neither decorates the other.',
      typeLead2:
        'That duality is not confined to names and colors; it is implemented in the typesetting. Both the sans and the serif role <strong>pair a Latin face with a Japanese face</strong> into a single stack. Being bilingual is the default state.',
      faceSansRole: 'sans — UI and body',
      faceSerifRole: 'serif — headings and long form',
      faceSampleLatin: 'Paper &amp; Ink',
      faceSampleJa: '紙と墨',
      scaleTitle: 'Eight sizes, six leadings',
      scaleLead:
        'Sizes come from <code>--text-*</code>, leading from <code>--leading-*</code> — public tokens, all in <code>rem</code>.',
      scaleSample: 'Typography 文字組み',
      roleNote:
        'Note that <strong>body / label / heading are not CSS variables</strong>. Size, leading, and weight are three properties, and a single <code>var()</code> cannot carry three — so the roles bind to the <code>.st-text--*</code> class rules instead.',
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
        layout: 'Layout',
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
      sourceCta: 'View source on GitHub',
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
      requiredBadge: 'Required',
      optionalBadge: 'Optional',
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
      rangeStart: 'range start',
      rangeEnd: 'range end',
      startDate: 'Start date',
      endDate: 'End date',
      stayDates: 'Stay',
      holidays: 'Holidays: color and dot',
      holidayCulture: 'Culture Day',
      holidayLabor: 'Labor Thanksgiving Day',
      prices: 'Fetched prices',
      priceYen: '¥%s',
      soldOut: 'Sold out',
      soldOutShort: 'Full',
      backdropHeading: 'Write it down',
      backdropBody: 'A quiet place for notes.',
      backdropCard: 'Text on a Card',
      backdropSoft: 'Soft: page color at the top',
      backdropVivid: 'Vivid: color all over',
      backdropPause: 'Pause background animation',
      backdropPlay: 'Play background animation',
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
      breadcrumbName: 'Example breadcrumb',
      sidebarName: 'Example side menu',
      workspace: 'Workspace',
      settings: 'Settings',
      projects: 'Projects',
      inbox: 'Inbox',
      unread: 'Unread notifications',
      tooltipLong:
        'Members can view and edit. Owners can also change billing and remove members. See the member settings for details.',
      learnMore: 'Learn more',
      pageDescription: 'Manage the members and notifications of this project.',
      memberNames: [
        'Jane Doe',
        'Akira Kato',
        'Yuki Ono',
        'Mia Chen',
        'Sam Lee',
        'Ren Sato',
        'Ana Silva',
      ],
      memberInitials: ['JD', 'AK', 'YO', 'MC', 'SL', 'RS', 'AS'],
      projectMembers: 'Project members',
      online: 'Online',
      uploadName: 'Upload',
      moreMembers: '{n} more members',
      keywords: 'Keywords',
      keywordValues: ['Design', 'React', 'CSS'],
      keywordPlaceholder: 'Type and press Enter',
      removeValue: 'Remove {t}',
      restoreTags: 'Restore tags',
      valueAdded: '{t} added',
      valuesAdded: '{n} tags added',
      valueRemoved: '{t} removed',
      valueSelected: '{t} selected',
      valueDuplicate: '{t} is already added',
      valueRefused: '{t} was not added',
      maxSelected: 'Maximum of {n} selected',
      clearAll: 'Clear all',
      counts: [
        { value: '530', label: 'Visits' },
        { value: '159', label: 'Interested' },
        { value: '0', label: 'Comments' },
      ],
      preferences: [
        { label: 'Side work', value: 'Open to offers' },
        { label: 'Job change', value: 'Open to offers' },
      ],
      applications: 'Applications',
      applicationsNote: '3 more than last week',
      increased: 'Up',
      codeText:
        'Wrap the app in `ThemeProvider`. The theme is switched with the `data-theme` attribute, and `themes.css` overrides variables such as `--color-theme-500`.',
      codeItems: ['`name` is required.', 'Save the file as `config.yml`.'],
      codeShort: 'Set `aria-invalid` on the input.',
      codeHeading: 'Props of `Code`',
      codeLink: 'Read about `ThemeProvider`',
    },
  },
  ja: {
    common: {
      langSwitchLabel: 'English',
      themeToggleLabel: 'ライト / ダークを切り替え',
      headingTypeText: '見出し: 流動',
      headingTypeLabel: '見出し: 流動サイズと約物の詰め',
      navBrand: 'ブランド',
      navComponents: 'コンポーネント',
      navFoundations: 'ファンデーション',
      navGuides: 'ガイド',
    },
    landing: {
      metaDescription:
        'Schatten design system — React コンポーネントと、フレームワークに依存しない CSS クラス API を、共通のトークン基盤の上に。',
      heroTitle: 'React でも素の HTML でも、<br>同じ見た目をつくる',
      heroLead:
        'Schatten は、React のコンポーネントとしても、HTML に直接書く CSS クラスとしても使えるデザインシステムです。どちらも同じデザイントークンを参照するので、見た目がそろいます。',
      ctaGetStarted: '使い始める',
      ctaComponents: 'コンポーネントを見る',
      installCopy: 'インストールコマンドをコピー',
      seasonTitle: '暦に合わせて変わる色',
      seasonLead:
        'このページは、今日の日付の季節で開きます。ほかの季節を選ぶと、色だけが変わります。どの季節も明度は同じなので、文字の読みやすさは変わりません。',
      seasonLabel: '季節',
      seasonNone: '季節なし',
      layersTitle: 'React でも HTML でも書ける',
      layersLead:
        'コードの下のボタンは、どちらも実物です。React のほうはコンポーネント、HTML のほうはコードをそのまま書いたものです。',
      layersReact: 'React',
      layersHtml: 'HTML',
      layersNote:
        'Dialog や Select のように、開閉や選択の動きがあるコンポーネントでは、CSS が受け持つのは見た目だけです。動きには、React のコンポーネントか自前の JavaScript を使います。',
      sampleButton: '保存',
      componentsTitle: '{count} 個のコンポーネント',
      componentsLead:
        '各ページに、動くデモ、使い方の指針、Props、アクセシビリティの説明があります。',
      componentsAll: 'すべてのコンポーネントを見る',
      groundTitle: '見た目のもとになる考え方',
      foundationsTitle: 'ファンデーション',
      foundationsBody: '色、文字、余白、動きなどのトークンの値と、使い分けの決まり。',
      brandTitle: 'ブランドコンセプト',
      brandBody: '「影」を名前に持つライブラリを、紙と墨のあいだの階調で表した理由。',
    },
    brand: {
      pageTitle: 'ブランドコンセプト',
      metaDescription: 'Schatten のブランドコンセプト。紙と墨の階調、朱・墨・和紙・藍、八節。',
      thesis: '影は、光の不在ではなく、<br>紙と墨のあいだの<em>階調</em>である。',
      origin:
        'Schatten はドイツ語で「影」。ポートフォリオサイトのコンセプト『陰翳礼讃』(谷崎潤一郎)を、コンポーネント単位のデザイントークンとして実装した。',
      gradationPaper: '紙 · 和紙',
      gradationInk: '墨 · 影',

      colorLabel: '色',
      colorTitle: '和の名前を持つ四色',
      colorLead:
        '色名は和の語彙に由来する。数値は v1.0.0 のトークン(<code>yasmro/schatten</code> の <a href="https://github.com/yasmro/schatten/blob/v1.0.0/src/core/tokens/primitives.css"><code>src/core/tokens/primitives.css</code></a>)。',
      colorSwatches: [
        {
          name: '朱',
          token: 'vermillion',
          role: '第一のブランドカラー。鳥居・印章・漆の朱。',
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
          role: '第二のブランドカラー。墨に近い色相で彩度が高い。',
        },
      ],
      warmCoolTitle: '墨は寒色、紙は暖色',
      warmCoolLead:
        '<code>sumi</code> と <code>alabaster</code> は明度も彩度も同じで、<strong>色相だけが 250 と 70 で正反対</strong>。墨は青みに、紙は黄みに寄る。',
      warmLabel: '暖 · warm',
      coolLabel: '寒 · cool',
      achromaticLabel: '無彩 C≈0.01',
      chromaticLabel: '有彩',
      mirrorTitle: '全 11 段で明度と彩度が同じ',
      mirrorLead:
        '<code>-500</code> だけではない。違うのは<strong>色相だけ</strong>で、墨と和紙は同じ階調を持つ。',
      chromaticRampTitle: '有彩の二色も 11 段',
      oklchNote:
        'すべて OKLCH で定義している。数値の明度が同じなら、<strong>見た目の明るさも揃う</strong>。',

      seasonsLabel: '季節',
      seasonsTitle: '八つの季節は明度が同じ',
      seasonsLead:
        '季節テーマは <code>--color-theme-*</code> だけを替える。500 段は L 64%、700 段は L 46% で固定で、変わるのは色相と彩度だけ。区切りの日付は<strong>八節</strong>(四立と二至二分)と同じ。',
      seasonNames: ['立春', '春分', '立夏', '夏至', '立秋', '秋分', '立冬', '冬至'],
      seasonsNote: '明度を変えないので、どの季節でも読みやすさは同じ。',

      typeLabel: '書体',
      typeTitle: '構造は西洋の工学、表層は和の美学',
      typeLead1:
        '<strong>構造</strong>は西洋の工学語彙(shadcn / Radix / OKLCH / BEM / CVA)、<strong>表層</strong>は和の美学語彙(朱・墨・和紙・藍・八節)。どちらも他方の装飾ではない。',
      typeLead2:
        'sans も serif も、<strong>欧文と和文のフェイスを対にして</strong>ひとつのスタックにしている。',
      faceSansRole: 'sans — UI・本文',
      faceSerifRole: 'serif — 見出し・長文',
      faceSampleLatin: 'Paper &amp; Ink',
      faceSampleJa: '紙と墨',
      scaleTitle: 'サイズは 8 段、行送りは 6 段',
      scaleLead:
        'サイズは <code>--text-*</code>、行送りは <code>--leading-*</code>。いずれも <code>rem</code> 基準の公開トークン。',
      scaleSample: '文字組み Typography',
      roleNote:
        '<strong>body / label / heading は CSS 変数ではない</strong>。サイズ・行送り・ウェイトの 3 つを 1 つの <code>var()</code> で表せないので、<code>.st-text--*</code> のクラスにまとめている。',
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
        layout: 'レイアウト',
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
      sourceCta: 'GitHub でソースを見る',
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
      requiredBadge: '必須',
      optionalBadge: '任意',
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
      rangeStart: '開始日',
      rangeEnd: '終了日',
      startDate: '開始日',
      endDate: '終了日',
      stayDates: '宿泊日',
      holidays: '祝日: 色と点',
      holidayCulture: '文化の日',
      holidayLabor: '勤労感謝の日',
      prices: '取得した料金',
      priceYen: '%s円',
      soldOut: '満室',
      soldOutShort: '満室',
      backdropHeading: '書きとめる',
      backdropBody: '静かに書ける場所。',
      backdropCard: 'Card に載せた文字',
      backdropSoft: '上はページの色のまま（soft）',
      backdropVivid: '全体に色が付く（vivid）',
      backdropPause: '背景の動きを止める',
      backdropPlay: '背景を動かす',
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
      breadcrumbName: 'パンくずリストの例',
      sidebarName: 'サイドメニューの例',
      workspace: 'ワークスペース',
      settings: '設定',
      projects: 'プロジェクト',
      inbox: '受信箱',
      unread: '未読の通知あり',
      updatedAt: '11月14日に更新',
      tooltipLong:
        'メンバーは閲覧と編集ができます。オーナーは請求の変更とメンバーの削除もできます。詳しくはメンバーの設定を見てください。',
      learnMore: '詳しく見る',
      pageDescription: 'このプロジェクトのメンバーと通知を管理します。',
      memberNames: ['山田 花子', '加藤 明', '小野 雪', '陳 美亜', '李 三郎', '佐藤 蓮', '田中 愛'],
      memberInitials: ['山', '加', '小', '陳', '李', '佐', '田'],
      projectMembers: 'プロジェクトのメンバー',
      online: 'オンライン',
      uploadName: 'アップロード',
      moreMembers: '他 {n} 人',
      keywords: 'キーワード',
      keywordValues: ['デザイン', 'React', 'CSS'],
      keywordPlaceholder: '入力して Enter',
      removeValue: '{t}を削除',
      restoreTags: 'タグを元に戻す',
      valueAdded: '{t}を追加しました',
      valuesAdded: '{n}件のタグを追加しました',
      valueRemoved: '{t}を削除しました',
      valueSelected: '{t}を選びました',
      valueDuplicate: '{t}は追加済みです',
      valueRefused: '{t}は追加できませんでした',
      maxSelected: '選べるのは{n}件までです',
      clearAll: 'すべて外す',
      counts: [
        { value: '530', label: 'あしあと' },
        { value: '159', label: '気になる' },
        { value: '0', label: '紹介コメント' },
      ],
      preferences: [
        { label: '副業意欲', value: 'よい案件があれば' },
        { label: '転職意欲', value: 'よい案件があれば' },
      ],
      applications: '応募',
      applicationsNote: '先週より 3件多い',
      increased: '増加',
      codeText:
        'アプリケーションの最上位を `ThemeProvider` で囲む。テーマは `data-theme` 属性で切り替え、`themes.css` が `--color-theme-500` などの変数を上書きする。',
      codeItems: ['`name` は必須。', 'ファイルは `config.yml` の名前で保存する。'],
      codeShort: '入力欄に `aria-invalid` を付ける。',
      codeHeading: '`Code` の props',
      codeLink: '`ThemeProvider` の説明を読む',
    },
  },
}

// Deploy subpath (astro.config `base`, e.g. `/schatten/pr/494/site/` on the
// PR preview). '/' locally. Normalized to no trailing slash for concatenation.
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '')

/** Route prefix for a locale (base-aware: `${base}/` or `${base}/ja/`). */
export const localePath = (locale: Locale): string =>
  locale === defaultLocale ? `${BASE}/` : `${BASE}/${locale}/`
