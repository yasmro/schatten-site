// One side of a guide's Do / Don't panel (DoDont.astro), built from the real
// components and rendered statically by Astro. Panels whose component needs a browser to show
// the point do not belong here; the guide text carries those rules. An overlay's
// open state is a mock (`.mock__*`, styled in [slug].astro), as in the parts diagrams.
//
// Left out on purpose: Separator (its rule is about what assistive technology
// hears; both sides look the same), Popover (its rule contrasts it with
// Tooltip, and the two mocks would look the same) and Toast (its rule is that
// it closes on its own, which a still picture cannot show).
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Avatar,
  Badge,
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
  Code,
  Combobox,
  ComboboxTrigger,
  ComboboxValue,
  DateCalendar,
  DatePicker,
  EmptyState,
  Field,
  FieldSet,
  Icon,
  Input,
  Radio,
  RadioGroup,
  Select,
  SelectTrigger,
  SelectValue,
  Sidebar,
  SidebarGroup,
  SidebarItem,
  SidebarLink,
  Skeleton,
  Spinner,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tag,
  Text,
  Textarea,
} from '@yasmro/schatten'
import { CircleAlert, Copy, Inbox, Pencil, Trash2 } from 'lucide-react'
import type { ReactNode } from 'react'
import type { ExampleId } from '../i18n/guides'
import type { DemoCopy } from '../i18n/ui'
import { BackdropStill, BackdropText } from './BackdropExamples'
import { withCode } from './CodeExamples'

type Side = 'do' | 'dont'

function amounts(copy: DemoCopy, align: 'start' | 'end') {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">{copy.tableItem}</TableHead>
          <TableHead scope="col" align={align}>
            {copy.tableAmount}
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>INV-001</TableCell>
          <TableCell align={align}>¥12,000</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>INV-002</TableCell>
          <TableCell align={align}>¥980</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}

const DEMO_DATE = '2026-11-14'

/** Weekday names in the demo locale, Monday first: a list too long for radios. */
function weekdays(locale: string) {
  const format = new Intl.DateTimeFormat(locale, { weekday: 'long', timeZone: 'UTC' })
  // 2026-11-16 is a Monday.
  return Array.from({ length: 7 }, (_, i) => format.format(Date.UTC(2026, 10, 16 + i)))
}

function settingsMenu(copy: DemoCopy, marksCurrent: boolean) {
  return (
    <Sidebar aria-label={copy.sidebarName} className="mock__narrow">
      <SidebarGroup label={copy.settings}>
        <SidebarItem>
          <SidebarLink label={copy.tabA} aria-current={marksCurrent ? 'page' : undefined} />
        </SidebarItem>
        <SidebarItem>
          <SidebarLink label={copy.tabB} />
        </SidebarItem>
        <SidebarItem>
          <SidebarLink label={copy.notifications} />
        </SidebarItem>
      </SidebarGroup>
    </Sidebar>
  )
}

function deleteDialog(copy: DemoCopy, action: string) {
  return (
    <Card className="mock__dialog mock__wide">
      <div className="mock__stack">
        <Text as="span" variant="heading" size="md">
          {copy.dialogTitle}
        </Text>
        <Text as="span" size="sm" color="muted">
          {copy.dialogBody}
        </Text>
      </div>
      <div className="mock__dialog-foot">
        <span className="mock__push">
          <Button size="sm" variant="secondary">
            {copy.cancel}
          </Button>
        </span>
        <Button size="sm" variant="destructive">
          {action}
        </Button>
      </div>
    </Card>
  )
}

function menu(copy: DemoCopy, destructive: boolean) {
  return (
    <Card className="mock__menu">
      <span className="mock__menu-item">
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
      <span className="mock__menu-item">
        <Icon icon={Trash2} size="sm" color={destructive ? 'error' : 'muted'} />
        <Text as="span" size="sm" color={destructive ? 'error' : 'default'}>
          {copy.delete}
        </Text>
      </span>
    </Card>
  )
}

function usageCard(copy: DemoCopy, body: ReactNode) {
  return (
    <Card className="mock__narrow">
      <CardHeader>
        <CardTitle>{copy.cardTitle}</CardTitle>
      </CardHeader>
      <CardContent>{body}</CardContent>
    </Card>
  )
}

function fileList(copy: DemoCopy, parent: boolean | 'indeterminate') {
  return (
    <div className="mock__stack">
      <Checkbox checked={parent} label={copy.selectAll} />
      <div className="guide__indent mock__stack">
        <Checkbox checked label="invoice.pdf" />
        <Checkbox checked={false} label="receipt.pdf" />
      </div>
    </div>
  )
}

const examples: Record<ExampleId, Record<Side, (copy: DemoCopy) => ReactNode>> = {
  'breadcrumb-current': {
    do: (copy) => (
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
    dont: (copy) => (
      <Breadcrumb aria-label={copy.breadcrumbName}>
        <BreadcrumbList>
          {[copy.navHome, copy.projects, copy.settings].map((label) => (
            <BreadcrumbItem key={label}>
              <BreadcrumbLink>{label}</BreadcrumbLink>
            </BreadcrumbItem>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    ),
  },
  'button-priority': {
    do: (copy) => (
      <>
        <Button variant="primary">{copy.save}</Button>
        <Button variant="secondary">{copy.draft}</Button>
        <Button variant="tertiary">{copy.cancel}</Button>
      </>
    ),
    dont: (copy) => (
      <>
        <Button variant="primary">{copy.save}</Button>
        <Button variant="primary">{copy.draft}</Button>
        <Button variant="primary">{copy.cancel}</Button>
      </>
    ),
  },
  'button-destructive': {
    do: (copy) => (
      <>
        <Button variant="destructive">{copy.delete}</Button>
        <Button variant="secondary">{copy.cancel}</Button>
      </>
    ),
    dont: (copy) => (
      <>
        <Button variant="primary">{copy.delete}</Button>
        <Button variant="secondary">{copy.cancel}</Button>
      </>
    ),
  },
  'badge-tone': {
    do: (copy) => (
      <>
        <Badge variant="success">{copy.status}</Badge>
        <Badge variant="neutral">{copy.draft}</Badge>
      </>
    ),
    dont: (copy) => (
      <>
        <Badge variant="error">{copy.status}</Badge>
        <Badge variant="info">{copy.draft}</Badge>
      </>
    ),
  },
  'callout-tone': {
    do: (copy) => (
      <Callout variant="warning" title={copy.noticeTitle} description={copy.noticeBody} />
    ),
    dont: (copy) => (
      <Callout variant="success" title={copy.noticeTitle} description={copy.noticeBody} />
    ),
  },
  'field-label': {
    do: (copy) => (
      <Field label={copy.email}>
        <Input type="email" />
      </Field>
    ),
    dont: (copy) => <Input type="email" placeholder={copy.email} aria-label={copy.email} />,
  },
  'field-error': {
    do: (copy) => (
      <Field label={copy.email} error={copy.errorMessage}>
        <Input type="email" defaultValue="jane@" />
      </Field>
    ),
    dont: (copy) => (
      <Field label={copy.email} isError>
        <Input type="email" defaultValue="jane@" />
      </Field>
    ),
  },
  'accordion-content': {
    do: (copy) => (
      <Accordion type="single" defaultValue="q1" className="mock__wide">
        <AccordionItem value="q1">
          <AccordionTrigger>{copy.faqQ1}</AccordionTrigger>
          <AccordionContent>{copy.faqA1}</AccordionContent>
        </AccordionItem>
        <AccordionItem value="q2">
          <AccordionTrigger>{copy.faqQ2}</AccordionTrigger>
          <AccordionContent>{copy.faqA2}</AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
    dont: (copy) => (
      <Accordion type="single" className="mock__wide">
        {[copy.navHome, copy.navPricing, copy.navBlog].map((label) => (
          <AccordionItem key={label} value={label}>
            <AccordionTrigger>{label}</AccordionTrigger>
            <AccordionContent>{label}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    ),
  },
  'avatar-fallback': {
    do: (copy) => <Avatar size="lg" alt={copy.personName} fallback={copy.initials} />,
    dont: (copy) => <Avatar size="lg" alt={copy.personName} fallback={copy.personName} />,
  },
  'card-footer': {
    do: (copy) => (
      <Card className="mock__narrow">
        <CardHeader>
          <CardTitle>{copy.cardTitle}</CardTitle>
          <CardDescription>{copy.cardBody}</CardDescription>
        </CardHeader>
        <CardFooter>
          <Button size="sm" variant="secondary">
            {copy.open}
          </Button>
        </CardFooter>
      </Card>
    ),
    dont: (copy) => (
      <Card className="mock__narrow">
        <CardHeader>
          <span className="mock__stack mock__stack--start">
            <Button size="sm" variant="secondary">
              {copy.open}
            </Button>
            <CardTitle>{copy.cardTitle}</CardTitle>
          </span>
          <CardDescription>{copy.cardBody}</CardDescription>
        </CardHeader>
      </Card>
    ),
  },
  'checkbox-indeterminate': {
    do: (copy) => fileList(copy, 'indeterminate'),
    dont: (copy) => fileList(copy, true),
  },
  'combobox-label': {
    do: (copy) => (
      <Field label={copy.country}>
        <Combobox>
          <ComboboxTrigger>
            <ComboboxValue placeholder={copy.countries[0]} />
          </ComboboxTrigger>
        </Combobox>
      </Field>
    ),
    dont: (copy) => (
      <Combobox>
        <ComboboxTrigger>
          <ComboboxValue placeholder={copy.countries[0]} />
        </ComboboxTrigger>
      </Combobox>
    ),
  },
  'backdrop-text': {
    do: (copy) => <BackdropStill copy={copy} variant="soft" />,
    dont: (copy) => (
      <div className="st-backdrop st-backdrop--vivid backdrop__stage backdrop__stage--center">
        <BackdropText copy={copy} />
      </div>
    ),
  },
  'datecalendar-form': {
    do: (copy) => (
      <Field label={copy.dueDate}>
        <DatePicker
          locale={copy.calendarLocale}
          labels={{ openCalendar: copy.openCalendar }}
          today={DEMO_DATE}
          defaultValue={DEMO_DATE}
        />
      </Field>
    ),
    dont: (copy) => (
      <Field label={copy.dueDate}>
        <DateCalendar
          locale={copy.calendarLocale}
          labels={{ previousMonth: copy.previousMonth, nextMonth: copy.nextMonth }}
          today={DEMO_DATE}
          defaultValue={DEMO_DATE}
        />
      </Field>
    ),
  },
  'datepicker-label': {
    do: (copy) => (
      <Field label={copy.dueDate}>
        <DatePicker
          locale={copy.calendarLocale}
          labels={{ openCalendar: copy.openCalendar }}
          today={DEMO_DATE}
          defaultValue={DEMO_DATE}
        />
      </Field>
    ),
    dont: (copy) => (
      <DatePicker
        aria-label={copy.dueDate}
        locale={copy.calendarLocale}
        labels={{ openCalendar: copy.openCalendar }}
        today={DEMO_DATE}
        defaultValue={DEMO_DATE}
      />
    ),
  },
  'dialog-action': {
    do: (copy) => deleteDialog(copy, copy.delete),
    dont: (copy) => deleteDialog(copy, 'OK'),
  },
  'dropdownmenu-destructive': {
    do: (copy) => menu(copy, true),
    dont: (copy) => menu(copy, false),
  },
  'emptystate-action': {
    do: (copy) => (
      <EmptyState
        size="sm"
        icon={Inbox}
        title={copy.emptyTitle}
        description={copy.emptyBody}
        headingLevel={4}
        action={<Button size="sm">{copy.newProject}</Button>}
      />
    ),
    dont: (copy) => (
      <EmptyState
        size="sm"
        icon={Inbox}
        title={copy.emptyTitle}
        description={copy.emptyBody}
        headingLevel={4}
        action={
          <span className="mock__row">
            <Button size="sm">{copy.newProject}</Button>
            <Button size="sm">{copy.importData}</Button>
            <Button size="sm">{copy.viewSamples}</Button>
          </span>
        }
      />
    ),
  },
  'fieldset-legend': {
    do: (copy) => (
      <FieldSet legend={copy.address}>
        <Field label={copy.postalCode}>
          <Input />
        </Field>
        <Field label={copy.city}>
          <Input />
        </Field>
      </FieldSet>
    ),
    dont: (copy) => (
      <FieldSet>
        <Field label={copy.postalCode}>
          <Input />
        </Field>
        <Field label={copy.city}>
          <Input />
        </Field>
      </FieldSet>
    ),
  },
  'icon-color': {
    do: (copy) => (
      <span className="mock__inline">
        <Icon icon={CircleAlert} size="sm" color="error" />
        <Text as="span" size="sm" color="error">
          {copy.invalidDate}
        </Text>
      </span>
    ),
    dont: (copy) => (
      <span className="mock__inline">
        <Icon icon={CircleAlert} size="sm" color="muted" />
        <Text as="span" size="sm" color="error">
          {copy.invalidDate}
        </Text>
      </span>
    ),
  },
  'input-unit': {
    do: (copy) => (
      <Field label={copy.amount}>
        <Input inputMode="numeric" textRight={copy.currencyUnit} defaultValue="12,000" />
      </Field>
    ),
    dont: (copy) => (
      <Field label={copy.amount}>
        <Input defaultValue={`12,000 ${copy.currencyUnit}`} />
      </Field>
    ),
  },
  'radio-many': {
    do: (copy) => (
      <Field label={copy.deliveryDay}>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder={weekdays(copy.calendarLocale)[0]} />
          </SelectTrigger>
        </Select>
      </Field>
    ),
    dont: (copy) => (
      <RadioGroup defaultValue="0" aria-label={copy.deliveryDay}>
        {weekdays(copy.calendarLocale).map((day, i) => (
          <Radio key={day} value={String(i)} label={day} />
        ))}
      </RadioGroup>
    ),
  },
  'select-label': {
    do: (copy) => (
      <Field label={copy.deliveryDay}>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder={copy.chooseDay} />
          </SelectTrigger>
        </Select>
      </Field>
    ),
    dont: (copy) => (
      <Select>
        <SelectTrigger>
          <SelectValue placeholder={copy.chooseDay} />
        </SelectTrigger>
      </Select>
    ),
  },
  'sidebar-current': {
    do: (copy) => settingsMenu(copy, true),
    dont: (copy) => settingsMenu(copy, false),
  },
  'skeleton-shape': {
    do: (copy) =>
      usageCard(
        copy,
        <span className="mock__stack">
          <Skeleton className="mock__bar mock__bar--short" />
          <Skeleton className="mock__bar" />
        </span>,
      ),
    dont: (copy) => usageCard(copy, <Spinner size="sm" />),
  },
  'spinner-button': {
    do: (copy) => <Button isLoading>{copy.save}</Button>,
    dont: (copy) => (
      <span className="mock__row">
        <Button>{copy.save}</Button>
        <Spinner size="sm" />
      </span>
    ),
  },
  'switch-label': {
    do: (copy) => <Switch label={copy.notifications} checked />,
    dont: (copy) => <Switch label={copy.switchOn} checked />,
  },
  'tabs-navigation': {
    do: (copy) => (
      <Tabs defaultValue="a" className="mock__wide">
        <TabsList>
          <TabsTrigger value="a">{copy.tabA}</TabsTrigger>
          <TabsTrigger value="b">{copy.tabB}</TabsTrigger>
        </TabsList>
        <TabsContent value="a">
          <Text size="sm">{copy.tabBodyA}</Text>
        </TabsContent>
      </Tabs>
    ),
    dont: (copy) => (
      <Tabs defaultValue="a" className="mock__wide">
        <TabsList>
          <TabsTrigger value="a">{copy.navHome}</TabsTrigger>
          <TabsTrigger value="b">{copy.navPricing}</TabsTrigger>
          <TabsTrigger value="c">{copy.navBlog}</TabsTrigger>
        </TabsList>
      </Tabs>
    ),
  },
  'text-color': {
    do: (copy) => (
      <span className="mock__stack">
        <Text as="span" variant="heading" size="md">
          {copy.cardTitle}
        </Text>
        <Text as="span" size="sm" color="muted">
          {copy.cardBody}
        </Text>
        <Text as="span" size="xs" color="subtle">
          {copy.updatedAt}
        </Text>
      </span>
    ),
    dont: (copy) => (
      <span className="mock__stack">
        <Text as="span" variant="heading" size="md" color="subtle">
          {copy.cardTitle}
        </Text>
        <Text as="span" size="sm">
          {copy.cardBody}
        </Text>
        <Text as="span" size="xs">
          {copy.updatedAt}
        </Text>
      </span>
    ),
  },
  'textarea-rows': {
    do: (copy) => (
      <Field label={copy.message}>
        <Textarea rows={4} />
      </Field>
    ),
    dont: (copy) => (
      <Field label={copy.message}>
        <Textarea rows={1} />
      </Field>
    ),
  },
  'tooltip-short': {
    do: (copy) => (
      <Card className="mock__bubble">
        <Text as="span" size="sm">
          {copy.hint}
        </Text>
      </Card>
    ),
    dont: (copy) => (
      <Card className="mock__bubble mock__bubble--long">
        <Text as="span" size="sm">
          {copy.tooltipLong}
        </Text>
        <Button size="sm" variant="tertiary">
          {copy.learnMore}
        </Button>
      </Card>
    ),
  },
  'tag-or-badge': {
    do: (copy) => <Badge variant="success">{copy.status}</Badge>,
    dont: (copy) => <Tag onRemove={() => {}}>{copy.status}</Tag>,
  },
  'code-inline': {
    do: (copy) => <Text size="sm">{withCode(copy.codeShort)}</Text>,
    dont: () => (
      <Text size="sm" leading="relaxed" style={{ whiteSpace: 'pre-wrap' }}>
        <Code>{'pnpm add @yasmro/schatten\npnpm dev'}</Code>
      </Text>
    ),
  },
  'table-align': {
    do: (copy) => amounts(copy, 'end'),
    dont: (copy) => amounts(copy, 'start'),
  },
}

export default function GuideExample({
  id,
  side,
  copy,
}: {
  id: ExampleId
  side: Side
  copy: DemoCopy
}) {
  return examples[id][side](copy)
}
