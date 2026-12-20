// The thumbnail on each card of the /components index: a small, static picture
// of the component, rendered by Astro at build time. The index page marks it
// `inert` and `aria-hidden`, so the controls inside are neither focusable nor
// announced — the card's link is the only thing to operate.
//
// Overlays (Dialog, DropdownMenu, Popover, Tooltip, Toast) render their content
// into a portal only after they open in the browser, so their thumbnails are
// built from Card / Text / Button / Badge to show the open state.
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
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  DateCalendar,
  DatePicker,
  EmptyState,
  Field,
  FieldSet,
  Icon,
  Input,
  PageHeader,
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
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsList,
  TabsTrigger,
  Text,
  Textarea,
} from '@yasmro/schatten'
import { Bell, Check, Copy, Inbox, Pencil, Search, Trash2 } from 'lucide-react'
import type { ReactNode } from 'react'
import type { DemoCopy } from '../i18n/ui'

const DEMO_DATE = '2026-11-14'

/** A menu-like list built from Text and Icon, for the overlay thumbnails. */
function MenuMock({
  items,
}: {
  items: readonly { icon: typeof Pencil; label: string; danger?: boolean }[]
}) {
  return (
    <Card className="preview__menu">
      {items.map(({ icon, label, danger }) => (
        <span key={label} className="preview__menu-item">
          <Icon icon={icon} size="sm" color={danger ? 'error' : 'muted'} />
          <Text as="span" size="sm" color={danger ? 'error' : 'default'}>
            {label}
          </Text>
        </span>
      ))}
    </Card>
  )
}

const previews: Record<string, (copy: DemoCopy) => ReactNode> = {
  accordion: (copy) => (
    <Accordion type="single" defaultValue="q1" className="preview__fill">
      <AccordionItem value="q1">
        <AccordionTrigger>{copy.faqQ1}</AccordionTrigger>
        <AccordionContent>{copy.faqA1}</AccordionContent>
      </AccordionItem>
      <AccordionItem value="q2">
        <AccordionTrigger>{copy.faqQ2}</AccordionTrigger>
      </AccordionItem>
    </Accordion>
  ),
  avatar: () => (
    <>
      <Avatar size="sm" alt="" fallback="JD" />
      <Avatar size="md" alt="" fallback="AK" />
      <Avatar size="lg" alt="" fallback="YO" />
    </>
  ),
  badge: (copy) => (
    <>
      <Badge variant="success">{copy.status}</Badge>
      <Badge variant="neutral" appearance="outline">
        {copy.draft}
      </Badge>
      <Badge variant="error" appearance="solid">
        {copy.delete}
      </Badge>
    </>
  ),
  breadcrumb: (copy) => (
    <Breadcrumb aria-label={copy.breadcrumbName}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink>{copy.navHome}</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>{copy.settings}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
  button: (copy) => (
    <>
      <Button size="sm">{copy.save}</Button>
      <Button size="sm" variant="secondary">
        {copy.cancel}
      </Button>
    </>
  ),
  callout: (copy) => <Callout variant="info" title={copy.noticeTitle} />,
  card: (copy) => (
    <Card className="preview__fill">
      <CardHeader>
        <CardTitle>{copy.cardTitle}</CardTitle>
        <CardDescription>{copy.cardBody}</CardDescription>
      </CardHeader>
    </Card>
  ),
  checkbox: (copy) => (
    <div className="preview__stack">
      <Checkbox size="sm" label={copy.terms} defaultChecked />
      <Checkbox size="sm" label={copy.notifications} />
    </div>
  ),
  combobox: (copy) => (
    <Card className="preview__menu">
      <Input
        size="sm"
        iconLeft={Search}
        placeholder={copy.searchCountry}
        aria-label={copy.searchCountry}
      />
      {copy.countries.slice(0, 2).map((country) => (
        <span key={country} className="preview__menu-item">
          <Text as="span" size="sm">
            {country}
          </Text>
        </span>
      ))}
    </Card>
  ),
  datecalendar: (copy) => (
    <div className="preview__shrink">
      <DateCalendar locale={copy.calendarLocale} today={DEMO_DATE} defaultValue={DEMO_DATE} />
    </div>
  ),
  datepicker: (copy) => (
    <DatePicker
      size="sm"
      aria-label={copy.dueDate}
      locale={copy.calendarLocale}
      labels={{ openCalendar: copy.openCalendar }}
      today={DEMO_DATE}
      defaultValue={DEMO_DATE}
    />
  ),
  dialog: (copy) => (
    <Card className="preview__fill">
      <CardHeader>
        <CardTitle>{copy.dialogTitle}</CardTitle>
      </CardHeader>
      <div className="preview__actions">
        <Button size="sm" variant="secondary">
          {copy.cancel}
        </Button>
        <Button size="sm" variant="destructive">
          {copy.delete}
        </Button>
      </div>
    </Card>
  ),
  dropdownmenu: (copy) => (
    <MenuMock
      items={[
        { icon: Pencil, label: copy.menuRename },
        { icon: Copy, label: copy.menuDuplicate },
        { icon: Trash2, label: copy.delete, danger: true },
      ]}
    />
  ),
  emptystate: (copy) => (
    <EmptyState size="sm" icon={Inbox} title={copy.emptyTitle} headingLevel={3} />
  ),
  field: (copy) => (
    <Field label={copy.email} required>
      <Input size="sm" type="email" />
    </Field>
  ),
  fieldset: (copy) => (
    <FieldSet legend={copy.name}>
      <Field label={copy.name} flexGrow={1}>
        <Input size="sm" />
      </Field>
    </FieldSet>
  ),
  icon: () => (
    <>
      <Icon icon={Search} size="lg" />
      <Icon icon={Check} size="lg" color="success" />
      <Icon icon={Trash2} size="lg" color="error" />
    </>
  ),
  input: (copy) => <Input size="sm" iconLeft={Search} placeholder={copy.name} />,
  pageheader: (copy) => (
    <PageHeader
      className="preview__fill"
      size="sm"
      title={copy.settings}
      description={copy.pageDescription}
    />
  ),
  popover: (copy) => (
    <div className="preview__stack preview__stack--center">
      <Card className="preview__bubble">
        <Text as="span" size="sm">
          {copy.hint}
        </Text>
      </Card>
      <Button size="sm" variant="secondary">
        {copy.open}
      </Button>
    </div>
  ),
  radio: (copy) => (
    <RadioGroup size="sm" defaultValue="a" aria-label={copy.name}>
      <Radio value="a" label={copy.optionA} />
      <Radio value="b" label={copy.optionB} />
    </RadioGroup>
  ),
  select: (copy) => (
    <Select>
      <SelectTrigger size="sm" aria-label={copy.name}>
        <SelectValue placeholder={copy.optionA} />
      </SelectTrigger>
    </Select>
  ),
  separator: (copy) => (
    <div className="preview__fill">
      <Text size="sm">{copy.tabA}</Text>
      <Separator className="preview__rule" />
      <Text size="sm">{copy.tabB}</Text>
    </div>
  ),
  sidebar: (copy) => (
    <Sidebar aria-label={copy.sidebarName} className="preview__fill">
      <SidebarGroup aria-label={copy.workspace}>
        <SidebarItem>
          <SidebarLink icon={Inbox} label={copy.inbox} notificationCount={12} aria-current="page" />
        </SidebarItem>
        <SidebarItem>
          <SidebarLink icon={Bell} label={copy.notifications} />
        </SidebarItem>
      </SidebarGroup>
    </Sidebar>
  ),
  skeleton: () => (
    <div className="preview__fill preview__stack">
      <Skeleton className="preview__bar preview__bar--short" />
      <Skeleton className="preview__bar" />
      <Skeleton className="preview__bar" />
    </div>
  ),
  spinner: () => (
    <>
      <Spinner />
      <Spinner type="ripple" />
    </>
  ),
  switch: (copy) => (
    <div className="preview__stack">
      <Switch size="sm" label={copy.notifications} defaultChecked />
      <Switch size="sm" label={copy.draft} />
    </div>
  ),
  table: (copy) => (
    <Table size="sm" className="preview__fill">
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
  ),
  tabs: (copy) => (
    <Tabs defaultValue="a">
      <TabsList>
        <TabsTrigger value="a">{copy.tabA}</TabsTrigger>
        <TabsTrigger value="b">{copy.tabB}</TabsTrigger>
      </TabsList>
    </Tabs>
  ),
  text: () => (
    <div className="preview__stack">
      <Text as="span" variant="heading" size="xl" family="serif">
        Aa 紙と墨
      </Text>
      <Text as="span" size="sm" color="muted">
        Paper &amp; Ink
      </Text>
    </div>
  ),
  textarea: (copy) => <Textarea rows={2} placeholder={copy.message} aria-label={copy.message} />,
  toast: (copy) => <Callout variant="success" appearance="solid" title={copy.toastTitle} />,
  tooltip: (copy) => (
    <div className="preview__stack preview__stack--center">
      <Badge variant="neutral" appearance="solid">
        {copy.hint}
      </Badge>
      <Button size="sm" variant="secondary">
        {copy.open}
      </Button>
    </div>
  ),
}

export default function ComponentPreview({ slug, copy }: { slug: string; copy: DemoCopy }) {
  const preview = previews[slug]
  if (!preview) {
    throw new Error(`no preview for "${slug}" — add it to src/components/ComponentPreview.tsx`)
  }
  return <>{preview(copy)}</>
}
