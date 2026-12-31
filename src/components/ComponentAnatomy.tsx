// The diagram of a component's parts on /components/[slug]: the component,
// rendered statically, with numbered markers pointing at each part. The markers
// are drawn in the browser by the page script, which measures each part found by
// `sel`; the numbered list under the diagram carries the same information without it.
//
// Overlays (Dialog, DropdownMenu, Popover, Tooltip, Toast, the Select list) render
// into a portal only after they open in the browser, so their diagrams are built
// from Card / Text / Button / Badge / Callout to show the open state, and say so.
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Avatar,
  AvatarGroup,
  Badge,
  Box,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  Button,
  Callout,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Combobox,
  ComboboxTrigger,
  ComboboxValue,
  DateCalendar,
  DatePicker,
  EmptyState,
  Field,
  FieldSet,
  Flex,
  Grid,
  Icon,
  Input,
  MultiSelect,
  MultiSelectTrigger,
  PageHeader,
  Progress,
  Radio,
  RadioGroup,
  Select,
  SelectTrigger,
  SelectValue,
  Separator,
  Sidebar,
  SidebarGroup,
  SidebarItem,
  SidebarLink,
  Skeleton,
  Spinner,
  Switch,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tag,
  TagsInput,
  Text,
  Textarea,
  TooltipProvider,
} from '@yasmro/schatten'
import { Backdrop } from '@yasmro/schatten/backdrop'
import {
  Bell,
  Check,
  Copy,
  Inbox,
  MoreHorizontal,
  Pause,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react'
import type { ReactNode } from 'react'
import type { AnatomyPart } from '../i18n/anatomy'
import type { DemoCopy } from '../i18n/ui'
import { BackdropText } from './BackdropExamples'
import { WithBadge } from './CellGroupExamples'
import { withCode } from './CodeExamples'
import { layoutFrame } from './layoutFrame'
import { removeName } from './tagLabels'

const DEMO_DATE = '2026-11-14'

/** Where a marker sits: in the row above, the gutter on the right, or the row below. */
type Side = 'top' | 'right' | 'bottom'

export interface AnatomyTarget {
  /** CSS selector, matched inside the diagram; the first match is the part. */
  sel: string
  side?: Side
  /** Position along the part's edge, 0–1 (default 0.5). */
  at?: number
  /**
   * Outline the part with a dashed frame. For regions whose edge the line
   * meets is shared with a neighbour (a card's content, a table row), where
   * the end point alone does not say which part is meant.
   */
  frame?: boolean
}

interface Stage {
  render: (copy: DemoCopy) => ReactNode
  targets: Record<string, AnatomyTarget>
  /** Built from other components to show an overlay's open state. */
  mock?: boolean
}

const part = (id: string) => `[data-part="${id}"]`

const stages: Record<string, Stage> = {
  accordion: {
    render: (copy) => (
      <div className="mock__wide">
        <Accordion type="single" defaultValue="q1">
          <AccordionItem value="q1">
            <AccordionTrigger>{copy.faqQ1}</AccordionTrigger>
            <AccordionContent>{copy.faqA1}</AccordionContent>
          </AccordionItem>
          <AccordionItem value="q2">
            <AccordionTrigger>{copy.faqQ2}</AccordionTrigger>
            <AccordionContent>{copy.faqA2}</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    ),
    targets: {
      item: { sel: '.st-accordion__item[data-state="closed"]', side: 'right', frame: true },
      trigger: { sel: '.st-accordion__trigger[data-state="open"]', at: 0.2 },
      chevron: { sel: '.st-accordion__trigger[data-state="open"] .st-accordion__chevron' },
      content: { sel: '.st-accordion__content[data-state="open"]', side: 'right', frame: true },
    },
  },
  avatar: {
    render: (copy) => (
      <Avatar size="lg" alt="" fallback="JD" status="online" statusLabel={copy.online} />
    ),
    targets: {
      frame: { sel: '.st-avatar', at: 0.1 },
      fallback: { sel: '.st-avatar__fallback', side: 'right' },
      status: { sel: '.st-avatar__status', side: 'right' },
    },
  },
  avatargroup: {
    render: (copy) => (
      <AvatarGroup
        aria-label={copy.projectMembers}
        size="lg"
        max={3}
        overflowLabel={(n) => copy.moreMembers.replace('{n}', String(n))}
        items={copy.memberNames.map((name, i) => ({
          id: name,
          name,
          fallback: copy.memberInitials[i],
        }))}
      />
    ),
    targets: {
      avatar: { sel: '.st-avatar-group > .st-avatar:first-child', side: 'right' },
      overflow: { sel: '.st-avatar-group > .st-avatar:last-child', side: 'right' },
    },
  },
  box: {
    render: (copy) => (
      <Box padding={4} paddingY={2} style={layoutFrame}>
        <Text>{copy.cardBody}</Text>
      </Box>
    ),
    targets: {
      container: { sel: '.st-box', side: 'right', frame: true },
    },
  },
  flex: {
    render: (copy) => (
      <Flex align="center" gap={2} style={layoutFrame}>
        <Button variant="secondary">{copy.cancel}</Button>
        <Button>{copy.save}</Button>
      </Flex>
    ),
    targets: {
      container: { sel: '.st-flex', side: 'right', frame: true },
    },
  },
  grid: {
    render: () => (
      <Grid columns={3} gap={2} style={layoutFrame}>
        {['A', 'B', 'C'].map((name) => (
          <Card key={name}>
            <CardHeader>
              <CardTitle>{name}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </Grid>
    ),
    targets: {
      container: { sel: '.st-grid', side: 'right', frame: true },
    },
  },
  progress: {
    render: (copy) => (
      <div className="mock__narrow">
        <Progress size="lg" aria-label={copy.uploadName} value={60} />
      </div>
    ),
    targets: {
      bar: { sel: '.st-progress', side: 'right' },
    },
  },
  badge: {
    render: (copy) => (
      <Badge variant="success" size="lg" icon={Check}>
        <span data-part="label">{copy.status}</span>
      </Badge>
    ),
    targets: {
      container: { sel: '.st-badge', side: 'right' },
      icon: { sel: '.st-badge svg' },
      label: { sel: part('label') },
    },
  },
  breadcrumb: {
    render: (copy) => (
      <Breadcrumb aria-label={copy.breadcrumbName}>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink>{copy.navHome}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbLink>{copy.projects}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbPage>{copy.settings}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    ),
    targets: {
      link: { sel: '.st-breadcrumb__link' },
      // The separator is the item's ::before, at its left end.
      separator: { sel: '.st-breadcrumb__item:nth-child(2)', side: 'bottom', at: 0.13 },
      page: { sel: '.st-breadcrumb__page' },
    },
  },
  button: {
    render: (copy) => (
      <Button icon={Plus}>
        <span data-part="label">{copy.newProject}</span>
      </Button>
    ),
    targets: {
      container: { sel: '.st-btn', side: 'right' },
      icon: { sel: '.st-btn__content svg' },
      label: { sel: part('label') },
    },
  },
  callout: {
    render: (copy) => (
      <div className="mock__wide">
        <Callout
          variant="info"
          title={copy.noticeTitle}
          description={copy.noticeBody}
          action={
            <Button size="sm" variant="secondary">
              {copy.open}
            </Button>
          }
          onClose={() => {}}
        />
      </div>
    ),
    targets: {
      container: { sel: '.st-callout', side: 'right', at: 0.85 },
      icon: { sel: '.st-callout__icon' },
      title: { sel: '.st-callout__title', at: 0.3 },
      description: { sel: '.st-callout__body', side: 'right', at: 0.5 },
      action: { sel: '.st-callout__action', side: 'bottom' },
      close: { sel: '.st-callout__close' },
    },
  },
  card: {
    render: (copy) => (
      <Card className="mock__wide">
        <CardHeader>
          <CardTitle>{copy.cardTitle}</CardTitle>
          <CardDescription>{copy.cardBody}</CardDescription>
        </CardHeader>
        <CardContent>
          <Text size="sm">{copy.tabBodyA}</Text>
        </CardContent>
        <CardFooter>
          <Button size="sm" variant="secondary">
            {copy.open}
          </Button>
        </CardFooter>
      </Card>
    ),
    targets: {
      card: { sel: '.st-card', at: 0.92 },
      header: { sel: '.st-card__header', side: 'right', at: 0.15, frame: true },
      title: { sel: '.st-card__title', side: 'right' },
      description: { sel: '.st-card__description', side: 'right' },
      content: { sel: '.st-card__content', side: 'right', frame: true },
      footer: { sel: '.st-card__footer', side: 'right', frame: true },
    },
  },
  cellgroup: {
    render: (copy) => (
      <div className="mock__wide">
        <WithBadge copy={copy} />
      </div>
    ),
    targets: {
      frame: { sel: '.st-cell-group', side: 'right', at: 0.85 },
      item: { sel: '.st-cell-group__item:last-child', at: 0.7, frame: true },
      label: { sel: '.st-cell-group__label', at: 0.1 },
      value: { sel: '.st-cell-group__value', side: 'bottom', at: 0.05 },
      badge: { sel: '.st-cell-group__badge', at: 0.5 },
    },
  },
  checkbox: {
    render: (copy) => <Checkbox size="lg" label={copy.terms} defaultChecked />,
    targets: {
      box: { sel: '.st-checkbox' },
      label: { sel: '.st-checkbox-wrapper__label' },
    },
  },
  code: {
    render: (copy) => (
      <div className="mock__narrow">
        <Text>{withCode(copy.codeShort)}</Text>
      </div>
    ),
    targets: {
      code: { sel: '.st-code' },
      text: { sel: '.st-text', side: 'right' },
    },
  },
  combobox: {
    mock: true,
    render: (copy) => (
      <div className="mock__stack mock__stack--start mock__narrow">
        <Combobox>
          <ComboboxTrigger aria-label={copy.country}>
            <ComboboxValue placeholder={copy.countries[0]} />
          </ComboboxTrigger>
        </Combobox>
        <Card className="mock__menu" data-part="content">
          <span data-part="input">
            <Input
              size="sm"
              iconLeft={Search}
              placeholder={copy.searchCountry}
              aria-label={copy.searchCountry}
            />
          </span>
          <span className="mock__menu-item mock__menu-item--between" data-part="item">
            <Text as="span" size="sm">
              {copy.countries[0]}
            </Text>
            <Icon icon={Check} size="sm" />
          </span>
          <span className="mock__menu-item">
            <Text as="span" size="sm">
              {copy.countries[1]}
            </Text>
          </span>
        </Card>
      </div>
    ),
    targets: {
      trigger: { sel: '.st-combobox__trigger', side: 'right', at: 0.5 },
      value: { sel: '.st-combobox__value', at: 0.2 },
      icon: { sel: '.st-combobox__icon' },
      content: { sel: part('content'), side: 'right', at: 0.9 },
      input: { sel: part('input'), side: 'right' },
      item: { sel: part('item'), side: 'right' },
    },
  },
  backdrop: {
    render: (copy) => (
      // The server renders the still background without the button, which
      // appears once the motion runs: a Button stands in for it here.
      <Backdrop className="mock__wide backdrop__stage">
        <span data-part="content">
          <BackdropText copy={copy} />
        </span>
        <span data-part="pause" className="backdrop__mock-button">
          <Button size="sm" variant="tertiary" icon={Pause} aria-label={copy.backdropPause} />
        </span>
      </Backdrop>
    ),
    targets: {
      background: { sel: '.st-backdrop', side: 'right', at: 0.3, frame: true },
      content: { sel: part('content') },
      pause: { sel: part('pause'), side: 'bottom' },
    },
  },
  datecalendar: {
    render: (copy) => (
      <DateCalendar
        locale={copy.calendarLocale}
        labels={{ previousMonth: copy.previousMonth, nextMonth: copy.nextMonth }}
        today={DEMO_DATE}
        defaultValue={DEMO_DATE}
      />
    ),
    targets: {
      caption: { sel: '.st-date-calendar__caption' },
      nav: { sel: '.st-date-calendar__nav--next' },
      weekday: { sel: '.st-date-calendar__grid thead tr', side: 'right', frame: true },
      // 14 and 21 November 2026 are Saturdays, so nothing sits between them and the gutter.
      day: { sel: '[data-date="2026-11-21"]', side: 'right' },
      selected: { sel: `[data-date="${DEMO_DATE}"]`, side: 'right' },
    },
  },
  datepicker: {
    render: (copy) => (
      <DatePicker
        aria-label={copy.dueDate}
        locale={copy.calendarLocale}
        labels={{ openCalendar: copy.openCalendar }}
        today={DEMO_DATE}
        defaultValue={DEMO_DATE}
      />
    ),
    targets: {
      input: { sel: '.st-input', at: 0.3 },
      button: { sel: '.st-date-picker .st-btn' },
    },
  },
  dialog: {
    mock: true,
    render: (copy) => (
      <Card className="mock__wide mock__dialog">
        <div className="mock__dialog-head">
          <div className="mock__stack">
            <span data-part="title">
              <Text as="span" variant="heading" size="lg">
                {copy.dialogTitle}
              </Text>
            </span>
            <span data-part="description">
              <Text as="span" size="sm" color="muted">
                {copy.dialogBody}
              </Text>
            </span>
          </div>
          <span data-part="close">
            <Button size="sm" variant="tertiary" icon={X} aria-label={copy.close} />
          </span>
        </div>
        <span data-part="body">
          <Text as="span" size="sm">
            {copy.tabBodyA}
          </Text>
        </span>
        <div className="mock__dialog-foot">
          <span data-part="sub">
            <Button size="sm" variant="tertiary">
              {copy.draft}
            </Button>
          </span>
          <span className="mock__push" data-part="cancel">
            <Button size="sm" variant="secondary">
              {copy.cancel}
            </Button>
          </span>
          <span data-part="action">
            <Button size="sm" variant="destructive">
              {copy.delete}
            </Button>
          </span>
        </div>
      </Card>
    ),
    targets: {
      title: { sel: part('title'), at: 0.3 },
      description: { sel: part('description'), side: 'right' },
      close: { sel: part('close') },
      body: { sel: part('body'), side: 'right', frame: true },
      sub: { sel: part('sub'), side: 'bottom' },
      cancel: { sel: part('cancel'), side: 'bottom' },
      action: { sel: part('action'), side: 'bottom' },
    },
  },
  dropdownmenu: {
    mock: true,
    render: (copy) => (
      <div className="mock__stack mock__stack--start">
        <span data-part="trigger">
          <Button size="sm" variant="secondary" icon={MoreHorizontal}>
            {copy.open}
          </Button>
        </span>
        <Card className="mock__menu" data-part="content">
          <span className="mock__menu-label" data-part="label">
            <Text as="span" size="xs" color="muted">
              {copy.name}
            </Text>
          </span>
          <span className="mock__menu-item" data-part="item">
            <Icon icon={Pencil} size="sm" color="muted" />
            <Text as="span" size="sm">
              {copy.menuRename}
            </Text>
          </span>
          <span className="mock__menu-item">
            <Icon icon={Copy} size="sm" color="muted" />
            <Text as="span" size="sm">
              {copy.menuDuplicate}
            </Text>
          </span>
          <span data-part="separator">
            <Separator />
          </span>
          <span className="mock__menu-item" data-part="destructive">
            <Icon icon={Trash2} size="sm" color="error" />
            <Text as="span" size="sm" color="error">
              {copy.delete}
            </Text>
          </span>
        </Card>
      </div>
    ),
    targets: {
      trigger: { sel: part('trigger') },
      content: { sel: part('content'), side: 'right', at: 0.1 },
      label: { sel: part('label'), side: 'right' },
      item: { sel: part('item'), side: 'right' },
      separator: { sel: part('separator'), side: 'right' },
      destructive: { sel: part('destructive'), side: 'right' },
    },
  },
  emptystate: {
    render: (copy) => (
      <EmptyState
        icon={Inbox}
        title={copy.emptyTitle}
        description={copy.emptyBody}
        headingLevel={3}
        action={<Button size="sm">{copy.newProject}</Button>}
      />
    ),
    targets: {
      icon: { sel: '.st-empty-state svg', side: 'right' },
      title: { sel: '.st-empty-state :is(h1, h2, h3, h4, h5, h6)', side: 'right' },
      description: { sel: '.st-empty-state p', side: 'right' },
      action: { sel: '.st-empty-state .st-btn', side: 'right' },
    },
  },
  field: {
    render: (copy) => (
      <TooltipProvider>
        <div className="mock__narrow">
          <Field label={copy.email} description={copy.hint} tooltip={copy.hint} required>
            <Input type="email" defaultValue="jane@example.com" />
          </Field>
        </div>
      </TooltipProvider>
    ),
    targets: {
      label: { sel: '.st-field__label', at: 0.2 },
      required: { sel: '.st-field__required-marker' },
      info: { sel: '.st-field__info' },
      control: { sel: '.st-input-wrapper', side: 'right' },
      description: { sel: '.st-field__description', side: 'right' },
    },
  },
  fieldset: {
    render: (copy) => (
      <div className="mock__wide">
        <FieldSet legend={copy.address} description={copy.hint} error={copy.errorMessage}>
          <Field label={copy.postalCode} flexGrow={1}>
            <Input />
          </Field>
          <Field label={copy.city} flexGrow={1}>
            <Input />
          </Field>
        </FieldSet>
      </div>
    ),
    targets: {
      legend: { sel: '.st-fieldset__legend', at: 0.2 },
      description: { sel: '.st-fieldset__description', side: 'right' },
      children: { sel: '.st-fieldset__children', side: 'right', frame: true },
      error: { sel: '.st-fieldset__error', side: 'right' },
    },
  },
  icon: {
    render: () => <Icon icon={Search} size="lg" />,
    targets: {
      glyph: { sel: 'svg' },
    },
  },
  input: {
    render: (copy) => (
      <div className="mock__narrow">
        <Input aria-label={copy.tableAmount} textLeft="¥" textRight="JPY" defaultValue="12,000" />
      </div>
    ),
    targets: {
      frame: { sel: '.st-input-wrapper', side: 'right' },
      textLeft: { sel: '.st-input__text-left' },
      field: { sel: '.st-input' },
      textRight: { sel: '.st-input__text-right' },
    },
  },
  multiselect: {
    mock: true,
    render: (copy) => (
      <div className="mock__stack mock__narrow">
        <MultiSelect defaultValue={[copy.countries[0]]}>
          <MultiSelectTrigger clearable aria-label={copy.country} />
        </MultiSelect>
        <Card className="mock__menu" data-part="content">
          <span className="mock__menu-item mock__menu-item--between" data-part="item">
            <Text as="span" size="sm">
              {copy.countries[0]}
            </Text>
            <Icon icon={Check} size="sm" />
          </span>
          <span className="mock__menu-item">
            <Text as="span" size="sm">
              {copy.countries[1]}
            </Text>
          </span>
        </Card>
      </div>
    ),
    targets: {
      trigger: { sel: '.st-multi-select__trigger', side: 'right', at: 0.8 },
      tag: { sel: '.st-multi-select__tag-item', at: 0.3 },
      clear: { sel: '.st-multi-select__clear' },
      icon: { sel: '.st-multi-select__icon' },
      content: { sel: part('content'), side: 'right', at: 0.9 },
      item: { sel: part('item'), side: 'right' },
    },
  },
  pageheader: {
    render: (copy) => (
      <PageHeader
        className="mock__header"
        title={copy.settings}
        description={copy.pageDescription}
        breadcrumb={
          <Breadcrumb aria-label={copy.breadcrumbName}>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink>{copy.navHome}</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbItem>
                <BreadcrumbLink>{copy.projects}</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbItem>
                <BreadcrumbPage>{copy.settings}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        }
        actions={<Button variant="primary">{copy.save}</Button>}
      />
    ),
    targets: {
      breadcrumb: { sel: '.st-breadcrumb__page', side: 'right' },
      title: { sel: '.st-page-header .st-text--heading', side: 'right' },
      description: { sel: '.st-page-header .st-text--body', side: 'right' },
      actions: { sel: '.st-page-header .st-btn', side: 'right' },
    },
  },
  popover: {
    mock: true,
    render: (copy) => (
      <div className="mock__stack mock__stack--start">
        <Card className="mock__bubble" data-part="content">
          <Text as="span" size="sm">
            {copy.hint}
          </Text>
          <span data-part="close">
            <Button size="sm" variant="tertiary" icon={X} aria-label={copy.close} />
          </span>
        </Card>
        <span data-part="trigger">
          <Button size="sm" variant="secondary">
            {copy.open}
          </Button>
        </span>
      </div>
    ),
    targets: {
      trigger: { sel: part('trigger'), side: 'right' },
      content: { sel: part('content'), at: 0.3 },
      close: { sel: part('close') },
    },
  },
  radio: {
    render: (copy) => (
      <RadioGroup size="lg" defaultValue="a" aria-label={copy.name}>
        <Radio value="a" label={copy.optionA} />
        <Radio value="b" label={copy.optionB} />
      </RadioGroup>
    ),
    targets: {
      group: { sel: '.st-radio-group', side: 'right', at: 0.5, frame: true },
      circle: { sel: '.st-radio' },
      label: { sel: '.st-radio-wrapper__label' },
    },
  },
  select: {
    mock: true,
    render: (copy) => (
      <div className="mock__stack mock__stack--start mock__narrow">
        <Select>
          <SelectTrigger aria-label={copy.name}>
            <SelectValue placeholder={copy.optionA} />
          </SelectTrigger>
        </Select>
        <Card className="mock__menu" data-part="content">
          <span className="mock__menu-item mock__menu-item--between" data-part="item">
            <Text as="span" size="sm">
              {copy.optionA}
            </Text>
            <Icon icon={Check} size="sm" />
          </span>
          <span className="mock__menu-item">
            <Text as="span" size="sm">
              {copy.optionB}
            </Text>
          </span>
        </Card>
      </div>
    ),
    targets: {
      trigger: { sel: '.st-select__trigger', side: 'right', at: 0.5 },
      value: { sel: '.st-select__trigger > span', at: 0.2 },
      icon: { sel: '.st-select__icon' },
      content: { sel: part('content'), side: 'right', at: 0.8 },
      item: { sel: part('item'), side: 'right' },
    },
  },
  separator: {
    render: (copy) => (
      <div className="mock__narrow mock__stack">
        <Text size="sm">{copy.tabA}</Text>
        <Separator />
        <Text size="sm">{copy.tabB}</Text>
      </div>
    ),
    targets: {
      line: { sel: '.st-separator', side: 'right' },
    },
  },
  sidebar: {
    render: (copy) => (
      <Sidebar aria-label={copy.sidebarName} className="mock__narrow">
        <SidebarGroup label={copy.workspace}>
          <SidebarItem>
            <SidebarLink icon={Inbox} label={copy.inbox} notificationCount={12} />
          </SidebarItem>
          <SidebarItem>
            <SidebarLink icon={Bell} label={copy.notifications} hasDot dotLabel={copy.unread} />
          </SidebarItem>
        </SidebarGroup>
        <SidebarGroup label={copy.settings}>
          <SidebarItem>
            <SidebarLink label={copy.tabA} aria-current="page" />
          </SidebarItem>
          <SidebarItem>
            <SidebarLink label={copy.tabB} />
          </SidebarItem>
        </SidebarGroup>
      </Sidebar>
    ),
    targets: {
      group: { sel: '.st-sidebar__group:last-child', side: 'bottom', frame: true },
      label: { sel: '.st-sidebar__group-label', at: 0.2 },
      icon: { sel: '.st-sidebar__link svg' },
      current: { sel: '.st-sidebar__link[aria-current="page"]', side: 'right' },
      count: { sel: '.st-sidebar__trailing', side: 'right' },
      dot: { sel: '.st-sidebar__dot', side: 'right' },
    },
  },
  skeleton: {
    render: () => (
      <div className="mock__narrow mock__stack">
        <Skeleton className="mock__bar mock__bar--short" />
        <Skeleton className="mock__bar" />
      </div>
    ),
    targets: {
      block: { sel: '.st-skeleton', side: 'right' },
    },
  },
  spinner: {
    render: () => <Spinner size="lg" />,
    targets: {
      graphic: { sel: '.st-spinner', side: 'right' },
    },
  },
  switch: {
    render: (copy) => <Switch size="lg" label={copy.notifications} defaultChecked />,
    targets: {
      track: { sel: '.st-switch', at: 0.2 },
      thumb: { sel: '.st-switch__thumb' },
      label: { sel: '.st-switch-wrapper__label' },
    },
  },
  table: {
    render: (copy) => (
      <div className="mock__wide">
        <Table>
          <TableCaption>{copy.tableCaption}</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead scope="col">{copy.tableItem}</TableHead>
              <TableHead scope="col" align="end">
                {copy.tableAmount}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>INV-001</TableCell>
              <TableCell align="end">¥12,000</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>INV-002</TableCell>
              <TableCell align="end">¥980</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    ),
    targets: {
      caption: { sel: '.st-table__caption', side: 'right' },
      header: { sel: 'thead', side: 'right', frame: true },
      head: { sel: 'thead th', at: 0.2 },
      row: { sel: 'tbody tr', side: 'right', frame: true },
      cell: { sel: 'tbody tr:last-child td:last-child', side: 'right', frame: true },
    },
  },
  tabs: {
    render: (copy) => (
      <div className="mock__wide">
        <Tabs defaultValue="a">
          <TabsList>
            <TabsTrigger value="a">{copy.tabA}</TabsTrigger>
            <TabsTrigger value="b">{copy.tabB}</TabsTrigger>
          </TabsList>
          <TabsContent value="a">
            <Text size="sm">{copy.tabBodyA}</Text>
          </TabsContent>
          <TabsContent value="b">
            <Text size="sm">{copy.tabBodyB}</Text>
          </TabsContent>
        </Tabs>
      </div>
    ),
    targets: {
      list: { sel: '.st-tabs__list', side: 'right', frame: true },
      trigger: { sel: '.st-tabs__trigger[data-state="inactive"]' },
      active: { sel: '.st-tabs__trigger[data-state="active"]' },
      content: { sel: '.st-tabs__content[data-state="active"]', side: 'right', frame: true },
    },
  },
  tag: {
    render: (copy) => (
      <Tag
        size="lg"
        icon={Search}
        removeLabel={removeName(copy)(copy.keywords)}
        onRemove={() => {}}
      >
        {copy.keywords}
      </Tag>
    ),
    targets: {
      frame: { sel: '.st-tag', side: 'right' },
      icon: { sel: '.st-tag > svg' },
      label: { sel: '.st-tag__label' },
      remove: { sel: '.st-tag__remove', side: 'bottom' },
    },
  },
  tagsinput: {
    render: (copy) => (
      <div className="mock__narrow">
        <TagsInput
          defaultValue={copy.keywordValues.slice(0, 2)}
          placeholder={copy.keywordPlaceholder}
          aria-label={copy.keywords}
        />
      </div>
    ),
    targets: {
      field: { sel: '.st-tags-input', side: 'right' },
      tag: { sel: '.st-tags-input__item', at: 0.3 },
      input: { sel: '.st-tags-input__input', side: 'bottom', at: 0.4 },
    },
  },
  text: {
    render: (copy) => (
      <div className="mock__narrow mock__stack">
        <Text as="span" variant="heading" size="xl">
          {copy.cardTitle}
        </Text>
        <Text as="span" size="md" leading="relaxed" color="muted">
          {copy.cardBody}
        </Text>
      </div>
    ),
    targets: {
      heading: { sel: '.st-text', side: 'right' },
      body: { sel: '.st-text:last-child', side: 'right' },
    },
  },
  textarea: {
    render: (copy) => (
      <div className="mock__narrow">
        <Textarea rows={3} aria-label={copy.message} placeholder={copy.message} />
      </div>
    ),
    targets: {
      field: { sel: '.st-textarea', side: 'right' },
    },
  },
  toast: {
    mock: true,
    render: (copy) => (
      <div className="mock__wide mock__timed">
        <Callout
          variant="success"
          appearance="solid"
          title={copy.toastTitle}
          description={copy.toastBody}
          action={
            <Button size="sm" variant="inverted">
              {copy.undo}
            </Button>
          }
        />
        <span className="mock__timer" data-part="timer" />
      </div>
    ),
    targets: {
      timer: { sel: part('timer'), side: 'bottom', at: 0.8 },
      icon: { sel: '.st-callout__icon' },
      title: { sel: '.st-callout__title', at: 0.3 },
      description: { sel: '.st-callout__body', side: 'right' },
      action: { sel: '.st-callout__action', side: 'bottom' },
    },
  },
  tooltip: {
    mock: true,
    render: (copy) => (
      <div className="mock__stack mock__stack--center">
        <span data-part="content">
          <Badge variant="neutral" appearance="solid" size="lg">
            {copy.hint}
          </Badge>
        </span>
        <span data-part="trigger">
          <Button size="sm" variant="secondary">
            {copy.open}
          </Button>
        </span>
      </div>
    ),
    targets: {
      trigger: { sel: part('trigger'), side: 'right' },
      content: { sel: part('content'), side: 'right' },
    },
  },
}

/** True when the diagram is built from other components, not the component itself. */
export function isAnatomyMock(slug: string) {
  return stages[slug]?.mock === true
}

export default function ComponentAnatomy({
  slug,
  copy,
  parts,
}: {
  slug: string
  copy: DemoCopy
  parts: readonly AnatomyPart[]
}) {
  const stage = stages[slug]
  if (!stage) {
    throw new Error(
      `no anatomy diagram for "${slug}" — add it to src/components/ComponentAnatomy.tsx`,
    )
  }
  const ids = parts.map((p) => p.id)
  const missing = ids.filter((id) => !stage.targets[id])
  const extra = Object.keys(stage.targets).filter((id) => !ids.includes(id))
  if (missing.length > 0 || extra.length > 0) {
    throw new Error(
      `anatomy of "${slug}": parts and targets differ (missing ${missing.join(', ') || '—'}; extra ${extra.join(', ') || '—'})`,
    )
  }
  const targets = parts.map((p) => stage.targets[p.id])
  return (
    <div className="anatomy__stage" data-targets={JSON.stringify(targets)}>
      <div className="anatomy__subject" inert aria-hidden="true">
        {stage.render(copy)}
      </div>
      <div className="anatomy__marks" aria-hidden="true" />
    </div>
  )
}
