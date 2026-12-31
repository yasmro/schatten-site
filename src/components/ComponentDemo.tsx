// The live example at the top of each /components/[slug] page. Every demo
// hydrates, so each one behaves as the React component it shows.
//
// Copy arrives as props from the Astro side so the island stays i18n-agnostic.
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
  CardHeader,
  CardTitle,
  Checkbox,
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
  DateCalendar,
  DatePicker,
  Dialog,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  EmptyState,
  Field,
  FieldSet,
  Flex,
  Grid,
  Icon,
  Input,
  MultiSelect,
  MultiSelectContent,
  MultiSelectEmpty,
  MultiSelectItem,
  MultiSelectList,
  MultiSelectTrigger,
  PageHeader,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Progress,
  Radio,
  RadioGroup,
  Select,
  SelectContent,
  SelectItem,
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
  Toaster,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  toast,
} from '@yasmro/schatten'
import { Bell, Inbox, Plus, Search } from 'lucide-react'
import { type MouseEvent, type ReactNode, useRef, useState } from 'react'
import type { DemoCopy } from '../i18n/ui'
import { BackdropDemo } from './BackdropExamples'
import { Counts, Preferences } from './CellGroupExamples'
import { InProse } from './CodeExamples'
import { layoutFrame } from './layoutFrame'
import { multiSelectLabels, removeName, tagsInputLabels } from './tagLabels'

function DialogDemo({ copy }: { copy: DemoCopy }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <>
      <Button variant="destructive" onClick={() => setIsOpen(true)}>
        {copy.delete}
      </Button>
      <Dialog
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        title={copy.dialogTitle}
        description={copy.dialogBody}
        actionButton={{ label: copy.delete, onClick: () => setIsOpen(false) }}
        cancelButton={{ label: copy.cancel }}
      />
    </>
  )
}

// The demo links have nowhere to go, so a click stays on the page.
const stay = (event: MouseEvent) => event.preventDefault()

function SidebarDemo({ copy }: { copy: DemoCopy }) {
  const [current, setCurrent] = useState('account')
  const link = (id: string) => ({
    href: `#${id}`,
    'aria-current': current === id ? ('page' as const) : undefined,
    onClick: (event: MouseEvent) => {
      event.preventDefault()
      setCurrent(id)
    },
  })
  return (
    <Sidebar aria-label={copy.sidebarName} style={{ width: '16rem' }}>
      <SidebarGroup label={copy.workspace}>
        <SidebarItem>
          <SidebarLink {...link('inbox')} icon={Inbox} label={copy.inbox} notificationCount={12} />
        </SidebarItem>
        <SidebarItem>
          <SidebarLink
            {...link('notifications')}
            icon={Bell}
            label={copy.notifications}
            hasDot
            dotLabel={copy.unread}
          />
        </SidebarItem>
      </SidebarGroup>
      <SidebarGroup label={copy.settings}>
        <SidebarItem>
          <SidebarLink {...link('account')} label={copy.tabA} />
        </SidebarItem>
        <SidebarItem>
          <SidebarLink {...link('billing')} label={copy.tabB} />
        </SidebarItem>
      </SidebarGroup>
    </Sidebar>
  )
}

// Tag holds no list and moves no focus, so the demo does both: after a removal
// the focus goes to the neighbouring remove button, or to the button that
// brings the tags back.
function TagDemo({ copy }: { copy: DemoCopy }) {
  const [tags, setTags] = useState(copy.keywordValues)
  const list = useRef<HTMLDivElement>(null)
  const remove = (index: number) => {
    setTags(tags.filter((_, i) => i !== index))
    requestAnimationFrame(() => {
      const buttons = list.current?.querySelectorAll('button')
      buttons?.[Math.min(index, buttons.length - 1)]?.focus()
    })
  }
  return (
    <div ref={list}>
      {tags.length > 0 ? (
        <Flex as="ul" role="list" wrap gap={2}>
          {tags.map((tag, index) => (
            <li key={tag}>
              <Tag removeLabel={removeName(copy)(tag)} onRemove={() => remove(index)}>
                {tag}
              </Tag>
            </li>
          ))}
        </Flex>
      ) : (
        <Button variant="secondary" onClick={() => setTags(copy.keywordValues)}>
          {copy.restoreTags}
        </Button>
      )}
    </div>
  )
}

// A fixed date, so the static HTML and the hydrated demo show the same month
// whatever day the site was built.
const DEMO_DATE = '2026-11-14'

const demos: Record<string, (copy: DemoCopy) => ReactNode> = {
  accordion: (copy) => (
    <Accordion type="single" collapsible defaultValue="q1" style={{ width: '100%' }}>
      {(
        [
          ['q1', copy.faqQ1, copy.faqA1],
          ['q2', copy.faqQ2, copy.faqA2],
          ['q3', copy.faqQ3, copy.faqA3],
        ] as const
      ).map(([value, question, answer]) => (
        <AccordionItem key={value} value={value}>
          {/* The demo sits right under the page's h1, so its triggers are h2s. */}
          <AccordionTrigger headingLevel={2}>{question}</AccordionTrigger>
          <AccordionContent>{answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  ),
  avatar: (copy) => (
    <>
      <Avatar size="sm" alt="Jane Doe" fallback="JD" />
      <Avatar size="md" alt="Jane Doe" fallback="JD" />
      <Avatar size="lg" alt="Jane Doe" fallback="JD" status="online" statusLabel={copy.online} />
    </>
  ),
  avatargroup: (copy) => (
    <AvatarGroup
      aria-label={copy.projectMembers}
      size="lg"
      max={4}
      overflowLabel={(n) => copy.moreMembers.replace('{n}', String(n))}
      items={copy.memberNames.map((name, i) => ({
        id: name,
        name,
        fallback: copy.memberInitials[i],
      }))}
    />
  ),
  badge: (copy) => (
    <>
      <Badge variant="neutral">{copy.draft}</Badge>
      <Badge variant="success">{copy.status}</Badge>
      <Badge variant="info" appearance="outline">
        {copy.draft}
      </Badge>
      <Badge variant="error" appearance="solid">
        {copy.delete}
      </Badge>
    </>
  ),
  box: (copy) => (
    <Box padding={4} paddingY={2} style={layoutFrame}>
      <Text>{copy.cardBody}</Text>
    </Box>
  ),
  breadcrumb: (copy) => (
    <Breadcrumb aria-label={copy.breadcrumbName}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#home" onClick={stay}>
            {copy.navHome}
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#projects" onClick={stay}>
            {copy.projects}
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>{copy.settings}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
  button: (copy) => (
    <>
      <Button variant="primary">{copy.save}</Button>
      <Button variant="secondary">{copy.cancel}</Button>
      <Button variant="tertiary" icon={Plus}>
        {copy.draft}
      </Button>
      <Button variant="destructive">{copy.delete}</Button>
    </>
  ),
  callout: (copy) => (
    <Callout variant="warning" title={copy.noticeTitle} description={copy.noticeBody} />
  ),
  card: (copy) => (
    <Card>
      <CardHeader>
        <CardTitle>{copy.cardTitle}</CardTitle>
        <CardDescription>{copy.cardBody}</CardDescription>
      </CardHeader>
      <CardContent>
        <Badge variant="success">{copy.status}</Badge>
      </CardContent>
    </Card>
  ),
  cellgroup: (copy) => (
    <Flex direction="column" gap={4} style={{ width: '100%' }}>
      <Counts copy={copy} />
      <Preferences copy={copy} />
    </Flex>
  ),
  checkbox: (copy) => <Checkbox label={copy.terms} defaultChecked />,
  backdrop: (copy) => <BackdropDemo copy={copy} />,
  code: (copy) => <InProse copy={copy} />,
  combobox: (copy) => (
    <Field label={copy.country}>
      <Combobox>
        <ComboboxTrigger>
          <ComboboxValue placeholder={copy.countries[0]} />
        </ComboboxTrigger>
        <ComboboxContent>
          <ComboboxInput placeholder={copy.searchCountry} />
          <ComboboxList>
            {copy.countries.map((country) => (
              <ComboboxItem key={country} value={country}>
                {country}
              </ComboboxItem>
            ))}
          </ComboboxList>
          <ComboboxEmpty>{copy.noMatch}</ComboboxEmpty>
        </ComboboxContent>
      </Combobox>
    </Field>
  ),
  datecalendar: (copy) => (
    <DateCalendar
      locale={copy.calendarLocale}
      labels={{ previousMonth: copy.previousMonth, nextMonth: copy.nextMonth }}
      today={DEMO_DATE}
      defaultValue={DEMO_DATE}
    />
  ),
  datepicker: (copy) => (
    <Field label={copy.dueDate}>
      <DatePicker
        locale={copy.calendarLocale}
        labels={{
          previousMonth: copy.previousMonth,
          nextMonth: copy.nextMonth,
          openCalendar: copy.openCalendar,
          invalidDate: copy.invalidDate,
        }}
        today={DEMO_DATE}
        defaultValue={DEMO_DATE}
      />
    </Field>
  ),
  dialog: (copy) => <DialogDemo copy={copy} />,
  dropdownmenu: (copy) => (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button variant="secondary">{copy.open}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>{copy.menuRename}</DropdownMenuItem>
        <DropdownMenuItem>{copy.menuDuplicate}</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">{copy.delete}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  emptystate: (copy) => (
    <EmptyState
      icon={Inbox}
      title={copy.emptyTitle}
      description={copy.emptyBody}
      headingLevel={3}
      action={
        <Button variant="primary" icon={Plus}>
          {copy.newProject}
        </Button>
      }
    />
  ),
  field: (copy) => (
    <Field label={copy.email} description={copy.hint} required>
      <Input type="email" />
    </Field>
  ),
  fieldset: (copy) => (
    <FieldSet legend={copy.name} direction="row" wrap>
      <Field label={copy.name} flexGrow={1}>
        <Input />
      </Field>
      <Field label={copy.email} flexGrow={1}>
        <Input type="email" />
      </Field>
    </FieldSet>
  ),
  flex: (copy) => (
    <Flex align="center" justify="between" gap={4} style={{ width: '100%' }}>
      <Text as="span" variant="heading" size="lg">
        {copy.projects}
      </Text>
      <Flex gap={2}>
        <Button variant="secondary">{copy.cancel}</Button>
        <Button>{copy.save}</Button>
      </Flex>
    </Flex>
  ),
  grid: () => (
    <Grid autoFit="sm" gap={4} style={{ width: '100%' }}>
      {['A', 'B', 'C', 'D'].map((name) => (
        <Card key={name}>
          <CardHeader>
            <CardTitle>{name}</CardTitle>
          </CardHeader>
        </Card>
      ))}
    </Grid>
  ),
  icon: () => (
    <>
      <Icon icon={Search} size="sm" />
      <Icon icon={Search} size="md" color="muted" />
      <Icon icon={Search} size="lg" color="info" />
    </>
  ),
  input: (copy) => (
    <Field label={copy.email}>
      <Input type="email" iconLeft={Search} />
    </Field>
  ),
  multiselect: (copy) => (
    <div style={{ width: '100%', maxWidth: '24rem' }}>
      <Field label={copy.country}>
        <MultiSelect defaultValue={[copy.countries[0]]}>
          <MultiSelectTrigger
            searchable
            clearable
            placeholder={copy.searchCountry}
            labels={multiSelectLabels(copy)}
          />
          <MultiSelectContent>
            <MultiSelectList>
              {copy.countries.map((country) => (
                <MultiSelectItem key={country} value={country}>
                  {country}
                </MultiSelectItem>
              ))}
            </MultiSelectList>
            <MultiSelectEmpty>{copy.noMatch}</MultiSelectEmpty>
          </MultiSelectContent>
        </MultiSelect>
      </Field>
    </div>
  ),
  pageheader: (copy) => (
    <PageHeader
      title={copy.settings}
      description={copy.pageDescription}
      breadcrumb={
        <Breadcrumb aria-label={copy.breadcrumbName}>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#home" onClick={stay}>
                {copy.navHome}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <BreadcrumbLink href="#projects" onClick={stay}>
                {copy.projects}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <BreadcrumbPage>{copy.settings}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      }
      actions={
        <>
          <Button variant="secondary">{copy.cancel}</Button>
          <Button variant="primary">{copy.save}</Button>
        </>
      }
    />
  ),
  popover: (copy) => (
    <Popover>
      <PopoverTrigger>
        <Button variant="secondary">{copy.open}</Button>
      </PopoverTrigger>
      <PopoverContent>
        <Text size="sm">{copy.hint}</Text>
      </PopoverContent>
    </Popover>
  ),
  progress: (copy) => (
    <Flex direction="column" gap={4} style={{ width: '100%' }}>
      <Progress aria-label={copy.uploadName} value={60} />
      <Progress aria-label={copy.uploadName} />
    </Flex>
  ),
  radio: (copy) => (
    <Field label={copy.name}>
      <RadioGroup defaultValue="a">
        <Radio value="a" label={copy.optionA} />
        <Radio value="b" label={copy.optionB} />
      </RadioGroup>
    </Field>
  ),
  select: (copy) => (
    <Field label={copy.name}>
      <Select defaultValue="a">
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="a">{copy.optionA}</SelectItem>
          <SelectItem value="b">{copy.optionB}</SelectItem>
        </SelectContent>
      </Select>
    </Field>
  ),
  separator: (copy) => (
    <div style={{ width: '100%' }}>
      <Text size="sm">{copy.tabA}</Text>
      <Separator style={{ margin: 'var(--spacing-3) 0' }} />
      <Text size="sm">{copy.tabB}</Text>
    </div>
  ),
  sidebar: (copy) => <SidebarDemo copy={copy} />,
  skeleton: () => (
    <div
      role="status"
      aria-busy="true"
      style={{ width: '100%', display: 'grid', gap: 'var(--spacing-2)' }}
    >
      <Skeleton style={{ height: 'var(--spacing-4)', width: '60%' }} />
      <Skeleton style={{ height: 'var(--spacing-4)', width: '90%' }} />
    </div>
  ),
  spinner: () => (
    <>
      <Spinner />
      <Spinner type="ripple" />
    </>
  ),
  switch: (copy) => <Switch label={copy.notifications} defaultChecked />,
  table: (copy) => (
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
  ),
  tabs: (copy) => (
    <Tabs defaultValue="a" style={{ width: '100%' }}>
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
  ),
  tag: (copy) => <TagDemo copy={copy} />,
  tagsinput: (copy) => (
    <div style={{ width: '100%', maxWidth: '24rem' }}>
      <Field label={copy.keywords}>
        <TagsInput
          defaultValue={[...copy.keywordValues]}
          placeholder={copy.keywordPlaceholder}
          labels={tagsInputLabels(copy)}
        />
      </Field>
    </div>
  ),
  text: (copy) => (
    <div>
      <Text as="h3" variant="heading" size="lg">
        {copy.noticeTitle}
      </Text>
      <Text color="muted">{copy.noticeBody}</Text>
    </div>
  ),
  textarea: (copy) => (
    <Field label={copy.message}>
      <Textarea rows={4} />
    </Field>
  ),
  toast: (copy) => (
    <>
      <Toaster />
      <Button onClick={() => toast({ variant: 'success', title: copy.toastTitle })}>
        {copy.save}
      </Button>
    </>
  ),
  tooltip: (copy) => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger>
          <Button variant="secondary">{copy.open}</Button>
        </TooltipTrigger>
        <TooltipContent>{copy.hint}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
}

export default function ComponentDemo({ slug, copy }: { slug: string; copy: DemoCopy }) {
  const demo = demos[slug]
  if (!demo) {
    throw new Error(`no demo for "${slug}" — add it to src/components/ComponentDemo.tsx`)
  }
  return <div className="detail__demo">{demo(copy)}</div>
}
