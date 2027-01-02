// The "Variants" section of /components/[slug]: each axis a component exposes
// (variant, appearance, size, state), drawn from the real component with every
// value side by side. Hydrated on the page (client:visible) so the controls in
// the grid respond to clicks like the real thing; each cell starts in the state
// its column names. Hover and focus are pointer / keyboard states with no prop,
// so they are left to the live demo and Storybook.
//
// Components whose look has no prop-driven axis (Dialog, Popover, Tooltip, …)
// have no entry, and the page leaves the section out.
import {
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Callout,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Combobox,
  ComboboxTrigger,
  ComboboxValue,
  DatePicker,
  EmptyState,
  Field,
  Icon,
  Input,
  MultiSelect,
  MultiSelectTrigger,
  Progress,
  Radio,
  RadioGroup,
  Select,
  SelectTrigger,
  SelectValue,
  Spinner,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tag,
  TagsInput,
  Text,
  Textarea,
} from '@yasmro/schatten'
import { ArrowRight, Inbox, Plus, Search, Trash2 } from 'lucide-react'
import type { ReactNode } from 'react'
import type { DemoCopy } from '../i18n/ui'
import { BackdropStill } from './BackdropExamples'
import { Counts, InCard, Preferences, Stacked, WithBadge } from './CellGroupExamples'
import { withCode } from './CodeExamples'
import {
  HolidayCalendar,
  HolidayPicker,
  PriceRangeCalendar,
  PriceRangePicker,
} from './DateExamples'
import { multiSelectLabels, removeName, tagsInputLabels } from './tagLabels'

/** One axis-by-axis grid. `columns` labels the cells of every row. */
export interface VariantPanel {
  title: string
  /** Fixed props shared by every cell, e.g. `size = md`. */
  note?: string
  /** One example per row under its label, at the panel's full width. */
  stacked?: boolean
  columns?: readonly string[]
  rows: readonly { label: string; cells: readonly ReactNode[] }[]
}

export interface VariantLabels {
  state: string
  default: string
  disabled: string
  error: string
  loading: string
  readOnly: string
  checked: string
  unchecked: string
  indeterminate: string
  withIcon: string
  iconOnly: string
}

type Builder = (copy: DemoCopy, l: VariantLabels) => readonly VariantPanel[]

const sizes = ['sm', 'md', 'lg'] as const
const tones = ['neutral', 'success', 'info', 'warning', 'error'] as const

/** Prop-driven states of the form controls, keyed for React lists. */
const inputStates = [
  { key: 'default' },
  { key: 'disabled', disabled: true },
  { key: 'readOnly', readOnly: true },
  { key: 'error', isError: true },
] as const
const choiceStates = [
  { key: 'default' },
  { key: 'disabled', disabled: true },
  { key: 'error', isError: true },
] as const

function miniTable(copy: DemoCopy, props: Parameters<typeof Table>[0]) {
  return (
    <Table {...props}>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">{copy.tableItem}</TableHead>
          <TableHead scope="col" align="end">
            {copy.tableAmount}
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {['INV-001', 'INV-002', 'INV-003'].map((id, i) => (
          <TableRow key={id}>
            <TableCell>{id}</TableCell>
            <TableCell align="end">{['¥12,000', '¥980', '¥4,500'][i]}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

const builders: Record<string, Builder> = {
  avatar: () => [
    {
      title: 'size',
      columns: sizes,
      rows: [
        {
          label: 'fallback',
          cells: sizes.map((s) => <Avatar key={s} size={s} alt="Jane Doe" fallback="JD" />),
        },
      ],
    },
    {
      title: 'status',
      note: 'size = lg',
      columns: ['online', 'away', 'busy', 'offline'],
      rows: [
        {
          label: 'dot',
          cells: (['online', 'away', 'busy', 'offline'] as const).map((status) => (
            <Avatar
              key={status}
              size="lg"
              alt="Jane Doe"
              fallback="JD"
              status={status}
              statusLabel={status}
            />
          )),
        },
      ],
    },
  ],
  avatargroup: (copy) => [
    {
      title: 'size',
      columns: sizes,
      rows: [
        {
          label: 'max = 3',
          cells: sizes.map((s) => (
            <AvatarGroup
              key={s}
              size={s}
              max={3}
              aria-label={copy.projectMembers}
              overflowLabel={(n) => copy.moreMembers.replace('{n}', String(n))}
              items={copy.memberNames.slice(0, 5).map((name, i) => ({
                id: name,
                name,
                fallback: copy.memberInitials[i],
              }))}
            />
          )),
        },
      ],
    },
  ],
  multiselect: (copy, l) => [
    {
      // One size per row: side by side the fields are too narrow for a tag.
      title: `size × ${l.state}`,
      stacked: true,
      rows: sizes.flatMap((s) =>
        choiceStates.map(({ key, ...state }) => ({
          label: `${s} / ${{ default: l.default, disabled: l.disabled, error: l.error }[key]}`,
          cells: [
            <div key={key} className="variants__field">
              <MultiSelect disabled={'disabled' in state} defaultValue={[copy.countries[0]]}>
                <MultiSelectTrigger
                  size={s}
                  isError={'isError' in state}
                  clearable
                  aria-label={`${copy.country} ${s} ${key}`}
                  labels={multiSelectLabels(copy)}
                />
              </MultiSelect>
            </div>,
          ],
        })),
      ),
    },
  ],
  progress: (copy) => [
    {
      title: 'size',
      columns: sizes,
      rows: [
        {
          label: 'value = 60',
          cells: sizes.map((s) => (
            <Progress key={s} size={s} value={60} aria-label={`${copy.uploadName} ${s}`} />
          )),
        },
        {
          label: 'indeterminate',
          cells: sizes.map((s) => (
            <Progress key={s} size={s} aria-label={`${copy.uploadName} ${s}`} />
          )),
        },
      ],
    },
  ],
  badge: (copy) => [
    {
      title: 'variant × appearance',
      note: 'size = md',
      columns: ['subtle', 'outline', 'solid'],
      rows: tones.map((tone) => ({
        label: tone,
        cells: (['subtle', 'outline', 'solid'] as const).map((a) => (
          <Badge key={a} variant={tone} appearance={a}>
            {copy.status}
          </Badge>
        )),
      })),
    },
    {
      title: 'size',
      columns: sizes,
      rows: [
        {
          label: 'neutral',
          cells: sizes.map((s) => (
            <Badge key={s} size={s}>
              {copy.draft}
            </Badge>
          )),
        },
      ],
    },
  ],
  button: (copy, l) => {
    const variants = ['primary', 'secondary', 'tertiary', 'destructive', 'link'] as const
    return [
      {
        title: 'variant × size',
        columns: sizes,
        rows: variants.map((v) => ({
          label: v,
          cells: sizes.map((s) => (
            <Button key={s} variant={v} size={s}>
              {v === 'destructive' ? copy.delete : copy.save}
            </Button>
          )),
        })),
      },
      {
        title: l.state,
        note: 'variant = primary / secondary · size = md',
        columns: [l.default, l.withIcon, l.loading, l.disabled, l.iconOnly],
        rows: (['primary', 'secondary'] as const).map((v) => ({
          label: v,
          cells: [
            <Button key="d" variant={v}>
              {copy.save}
            </Button>,
            <Button key="i" variant={v} icon={Plus}>
              {copy.draft}
            </Button>,
            <Button key="l" variant={v} isLoading>
              {copy.save}
            </Button>,
            <Button key="x" variant={v} disabled>
              {copy.save}
            </Button>,
            <Button key="o" variant={v} icon={Trash2} aria-label={copy.delete} />,
          ],
        })),
      },
    ]
  },
  callout: (copy) => [
    {
      title: 'variant × appearance',
      columns: ['subtle', 'solid'],
      rows: tones.map((tone) => ({
        label: tone,
        cells: (['subtle', 'solid'] as const).map((a) => (
          <Callout key={a} variant={tone} appearance={a} title={copy.noticeTitle} />
        )),
      })),
    },
  ],
  card: (copy) => [
    {
      title: 'variant',
      columns: ['default', 'filled', 'plain'],
      rows: [
        {
          label: 'Card',
          cells: ([undefined, 'filled', 'plain'] as const).map((v) => (
            <Card key={v ?? 'default'} variant={v}>
              <CardHeader>
                <CardTitle>{copy.cardTitle}</CardTitle>
                <CardDescription>{copy.cardBody}</CardDescription>
              </CardHeader>
            </Card>
          )),
        },
      ],
    },
  ],
  cellgroup: (copy) => [
    {
      title: 'layout',
      stacked: true,
      rows: [
        { label: 'row, labelPosition="bottom"', cells: [<Counts key="c" copy={copy} />] },
        { label: 'row, labelPosition="top"', cells: [<Preferences key="p" copy={copy} />] },
        { label: 'column, children', cells: [<Stacked key="s" copy={copy} />] },
        { label: 'variant="unframed" in a Card', cells: [<InCard key="u" copy={copy} />] },
        { label: 'badge', cells: [<WithBadge key="b" copy={copy} />] },
      ],
    },
  ],
  checkbox: (copy, l) => [
    {
      title: `size × ${l.state}`,
      columns: [l.unchecked, l.checked, l.indeterminate, l.disabled, l.error],
      rows: sizes.map((s) => ({
        label: s,
        cells: [
          <Checkbox key="u" size={s} aria-label={copy.terms} />,
          <Checkbox key="c" size={s} defaultChecked aria-label={copy.terms} />,
          <Checkbox key="i" size={s} defaultChecked="indeterminate" aria-label={copy.terms} />,
          <Checkbox key="d" size={s} disabled defaultChecked aria-label={copy.terms} />,
          <Checkbox key="e" size={s} isError aria-label={copy.terms} />,
        ],
      })),
    },
  ],
  code: (copy) => [
    {
      // Code has no props of its own: what changes it is the text around it.
      title: 'surrounding text',
      stacked: true,
      rows: [
        ...(['default', 'muted', 'error'] as const).map((color) => ({
          label: `Text color="${color}"`,
          cells: [
            <Text key={color} color={color}>
              {withCode(copy.codeShort)}
            </Text>,
          ],
        })),
        {
          label: 'Text variant="heading" size="lg"',
          cells: [
            <Text key="h" as="span" variant="heading" size="lg">
              {withCode(copy.codeHeading)}
            </Text>,
          ],
        },
        {
          label: 'link',
          cells: [
            <Text key="a">
              <a href="#code" style={{ textDecoration: 'underline' }}>
                {withCode(copy.codeLink)}
              </a>
            </Text>,
          ],
        },
      ],
    },
  ],
  combobox: (copy, l) => [
    {
      title: `size × ${l.state}`,
      columns: [l.default, l.disabled, l.error],
      rows: sizes.map((s) => ({
        label: s,
        cells: choiceStates.map(({ key, ...state }) => (
          <Combobox key={key} disabled={'disabled' in state}>
            <ComboboxTrigger size={s} isError={'isError' in state} aria-label={copy.country}>
              <ComboboxValue placeholder={copy.countries[0]} />
            </ComboboxTrigger>
          </Combobox>
        )),
      })),
    },
  ],
  backdrop: (copy) => [
    {
      title: 'variant',
      stacked: true,
      rows: (['soft', 'vivid'] as const).map((variant) => ({
        label: { soft: copy.backdropSoft, vivid: copy.backdropVivid }[variant],
        cells: [
          <BackdropStill key={variant} copy={copy} variant={variant} />,
          <Text key="class" as="p" size="xs" color="muted">
            <code>{`class="st-backdrop st-backdrop--${variant}"`}</code>
          </Text>,
        ],
      })),
    },
  ],
  datecalendar: (copy) => [
    {
      title: 'getDayInfo',
      note: 'DateCalendar / DateRangeCalendar',
      stacked: true,
      rows: [
        { label: copy.holidays, cells: [<HolidayCalendar key="holidays" copy={copy} />] },
        { label: copy.prices, cells: [<PriceRangeCalendar key="prices" copy={copy} />] },
      ],
    },
  ],
  datepicker: (copy, l) => [
    {
      // One state per row: four pickers side by side leave each one too
      // narrow to show the whole date.
      title: l.state,
      note: 'size = md',
      rows: inputStates.map(({ key, ...state }) => ({
        label: { default: l.default, disabled: l.disabled, readOnly: l.readOnly, error: l.error }[
          key
        ],
        cells: [
          <div key={key} className="variants__field">
            <DatePicker
              {...state}
              aria-label={copy.dueDate}
              locale={copy.calendarLocale}
              labels={{ openCalendar: copy.openCalendar }}
              today="2026-11-14"
              defaultValue="2026-11-14"
            />
          </div>,
        ],
      })),
    },
    {
      title: 'getDayInfo',
      note: 'DatePicker / DateRangePicker',
      stacked: true,
      rows: [
        { label: copy.holidays, cells: [<HolidayPicker key="holidays" copy={copy} />] },
        { label: copy.prices, cells: [<PriceRangePicker key="prices" copy={copy} />] },
      ],
    },
  ],
  emptystate: (copy) => [
    {
      title: 'size',
      columns: sizes,
      rows: [
        {
          label: 'EmptyState',
          cells: sizes.map((s) => (
            <EmptyState key={s} size={s} icon={Inbox} title={copy.emptyTitle} headingLevel={4} />
          )),
        },
      ],
    },
  ],
  field: (copy, l) => [
    {
      title: 'requiredLabel / optionalLabel',
      columns: ['required', 'required + requiredLabel', 'optionalLabel'],
      rows: [
        {
          label: 'Field',
          cells: [
            <Field key="m" label={copy.email} required>
              <Input type="email" />
            </Field>,
            <Field key="r" label={copy.email} required requiredLabel={copy.requiredBadge}>
              <Input type="email" />
            </Field>,
            <Field key="o" label={copy.name} optionalLabel={copy.optionalBadge}>
              <Input />
            </Field>,
          ],
        },
      ],
    },
    {
      title: l.state,
      columns: ['description', 'required', l.error, l.disabled],
      rows: [
        {
          label: 'Field',
          cells: [
            <Field key="d" label={copy.email} description={copy.hint}>
              <Input type="email" />
            </Field>,
            <Field key="r" label={copy.email} required>
              <Input type="email" />
            </Field>,
            <Field key="e" label={copy.email} error={copy.errorMessage}>
              <Input type="email" defaultValue="jane@" />
            </Field>,
            <Field key="x" label={copy.email} disabled>
              <Input type="email" />
            </Field>,
          ],
        },
      ],
    },
  ],
  icon: () => {
    const colors = [
      'default',
      'muted',
      'subtle',
      'success',
      'info',
      'warning',
      'error',
      'vermillion',
      'indigo',
    ] as const
    return [
      {
        title: 'size',
        columns: sizes,
        rows: [
          { label: 'Search', cells: sizes.map((s) => <Icon key={s} icon={Search} size={s} />) },
        ],
      },
      {
        title: 'color',
        note: 'size = md',
        columns: colors,
        rows: [
          { label: 'Search', cells: colors.map((c) => <Icon key={c} icon={Search} color={c} />) },
        ],
      },
    ]
  },
  input: (copy, l) => [
    {
      title: `size × ${l.state}`,
      columns: [l.default, l.disabled, l.readOnly, l.error],
      rows: sizes.map((s) => ({
        label: s,
        cells: inputStates.map(({ key, ...state }) => (
          <Input key={key} size={s} {...state} aria-label={copy.name} defaultValue="Jane" />
        )),
      })),
    },
    {
      title: 'icon / text',
      columns: ['iconLeft', 'iconRight', 'textLeft', 'textRight'],
      rows: [
        {
          label: 'md',
          cells: [
            <Input key="il" iconLeft={Search} aria-label={copy.name} />,
            <Input key="ir" iconRight={ArrowRight} aria-label={copy.name} />,
            <Input key="tl" textLeft="https://" aria-label={copy.name} />,
            <Input key="tr" textRight="円" aria-label={copy.tableAmount} />,
          ],
        },
      ],
    },
  ],
  radio: (copy, l) => [
    {
      title: `size × ${l.state}`,
      columns: [l.default, l.disabled, l.error],
      rows: sizes.map((s) => ({
        label: s,
        cells: choiceStates.map(({ key, ...state }) => (
          <RadioGroup key={key} size={s} defaultValue="a" aria-label={copy.name} {...state}>
            <Radio value="a" label={copy.optionA} />
            <Radio value="b" label={copy.optionB} />
          </RadioGroup>
        )),
      })),
    },
  ],
  select: (copy, l) => [
    {
      title: `size × ${l.state}`,
      columns: [l.default, l.disabled, l.error],
      rows: sizes.map((s) => ({
        label: s,
        cells: choiceStates.map(({ key, ...state }) => (
          <Select key={key} disabled={'disabled' in state}>
            <SelectTrigger size={s} isError={'isError' in state} aria-label={copy.name}>
              <SelectValue placeholder={copy.optionA} />
            </SelectTrigger>
          </Select>
        )),
      })),
    },
  ],
  spinner: () => [
    {
      title: 'type × size',
      columns: sizes,
      rows: (['default', 'ripple'] as const).map((type) => ({
        label: type,
        cells: sizes.map((s) => <Spinner key={s} type={type} size={s} />),
      })),
    },
  ],
  switch: (copy, l) => [
    {
      title: `size × ${l.state}`,
      columns: [l.unchecked, l.checked, l.disabled, l.error],
      rows: sizes.map((s) => ({
        label: s,
        cells: [
          <Switch key="u" size={s} aria-label={copy.notifications} />,
          <Switch key="c" size={s} defaultChecked aria-label={copy.notifications} />,
          <Switch key="d" size={s} disabled defaultChecked aria-label={copy.notifications} />,
          <Switch key="e" size={s} isError aria-label={copy.notifications} />,
        ],
      })),
    },
  ],
  table: (copy) => [
    {
      title: 'striped / bordered',
      columns: ['default', 'striped', 'bordered'],
      rows: [
        {
          label: 'Table',
          cells: [
            <div key="d">{miniTable(copy, {})}</div>,
            <div key="s">{miniTable(copy, { striped: true })}</div>,
            <div key="b">{miniTable(copy, { bordered: true })}</div>,
          ],
        },
      ],
    },
  ],
  text: () => {
    const body = ['xs', 'sm', 'md', 'lg'] as const
    const heading = ['md', 'lg', 'xl', '2xl'] as const
    return [
      {
        title: 'variant × size',
        rows: [
          ...body.map((s) => ({
            label: `body / ${s}`,
            cells: [
              <Text key={s} size={s}>
                Paper &amp; Ink 紙と墨
              </Text>,
            ],
          })),
          ...heading.map((s) => ({
            label: `heading / ${s}`,
            cells: [
              <Text key={s} as="span" variant="heading" size={s}>
                Paper &amp; Ink 紙と墨
              </Text>,
            ],
          })),
          ...(['sans', 'serif'] as const).map((f) => ({
            label: `heading / xl / ${f}`,
            cells: [
              <Text key={f} as="span" variant="heading" size="xl" family={f}>
                Paper &amp; Ink 紙と墨
              </Text>,
            ],
          })),
          {
            label: 'label / sm',
            cells: [
              <Text key="l" as="span" variant="label" size="sm">
                Paper &amp; Ink 紙と墨
              </Text>,
            ],
          },
        ],
      },
    ]
  },
  tag: (copy) => [
    {
      title: 'size',
      columns: sizes,
      rows: [
        {
          label: 'Tag',
          cells: sizes.map((s) => (
            <Tag key={s} size={s}>
              {copy.keywordValues[0]}
            </Tag>
          )),
        },
        ...[false, true].map((disabled) => ({
          label: disabled ? 'disabled' : 'onRemove',
          cells: sizes.map((s) => (
            <Tag
              key={s}
              size={s}
              disabled={disabled}
              removeLabel={removeName(copy)(copy.keywordValues[0])}
              onRemove={() => {}}
            >
              {copy.keywordValues[0]}
            </Tag>
          )),
        })),
      ],
    },
  ],
  tagsinput: (copy, l) => [
    {
      title: `size × ${l.state}`,
      stacked: true,
      rows: [
        ...sizes.map((s) => ({
          label: `${s} / ${l.default}`,
          cells: [
            <div key={s} className="variants__field">
              <TagsInput
                size={s}
                defaultValue={[copy.keywordValues[0]]}
                aria-label={`${copy.keywords} ${s}`}
                labels={tagsInputLabels(copy)}
              />
            </div>,
          ],
        })),
        ...inputStates.slice(1).map(({ key, ...state }) => ({
          label: `md / ${{ default: l.default, disabled: l.disabled, readOnly: l.readOnly, error: l.error }[key]}`,
          cells: [
            <div key={key} className="variants__field">
              <TagsInput
                {...state}
                defaultValue={[copy.keywordValues[0]]}
                aria-label={`${copy.keywords} ${key}`}
                labels={tagsInputLabels(copy)}
              />
            </div>,
          ],
        })),
      ],
    },
  ],
  textarea: (copy, l) => [
    {
      title: l.state,
      note: 'size = md',
      columns: [l.default, l.disabled, l.readOnly, l.error],
      rows: [
        {
          label: 'Textarea',
          cells: inputStates.map(({ key, ...state }) => (
            <Textarea
              key={key}
              rows={2}
              {...state}
              aria-label={copy.message}
              defaultValue={copy.hint}
            />
          )),
        },
      ],
    },
  ],
}

export function hasVariants(slug: string) {
  return slug in builders
}

export default function ComponentVariants({
  slug,
  copy,
  labels,
}: {
  slug: string
  copy: DemoCopy
  labels: VariantLabels
}) {
  const build = builders[slug]
  if (!build) return null
  return (
    <div className="variants">
      {build(copy, labels).map((panel) => (
        <Card key={panel.title} className="variants__panel">
          <div className="variants__head">
            <Text as="h3" variant="heading" size="md">
              {panel.title}
            </Text>
            {panel.note && (
              <Text as="span" size="sm" color="muted">
                {panel.note}
              </Text>
            )}
          </div>
          {panel.stacked ? (
            <div className="variants__stack">
              {panel.rows.map((row) => (
                <div key={row.label} className="variants__item">
                  <Text as="span" size="sm" color="muted">
                    {row.label}
                  </Text>
                  {row.cells}
                </div>
              ))}
            </div>
          ) : (
            <div className="variants__scroll">
              <table className="variants__grid">
                {panel.columns && (
                  <thead>
                    <tr>
                      <td />
                      {panel.columns.map((c) => (
                        <th key={c} scope="col">
                          <Text as="span" size="xs" color="muted">
                            {c}
                          </Text>
                        </th>
                      ))}
                    </tr>
                  </thead>
                )}
                <tbody>
                  {panel.rows.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">
                        <Text as="span" size="sm" color="muted">
                          {row.label}
                        </Text>
                      </th>
                      {row.cells.map((cell, i) => (
                        // biome-ignore lint/suspicious/noArrayIndexKey: cells are positional
                        <td key={i}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      ))}
    </div>
  )
}
