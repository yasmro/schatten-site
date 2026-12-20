// The sortable table on the Data table guide. It follows
// src/samples/sortable-table.tsx.txt, the code printed below it.
//
// Copy arrives as props from the Astro side so the island stays i18n-agnostic.
import {
  Button,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@yasmro/schatten'
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'
import { useState } from 'react'

type Sort = { key: 'customer' | 'amount'; direction: 'ascending' | 'descending' }

export interface SortDemoProps {
  /** BCP 47 tag that names are compared in. */
  locale: string
  caption: string
  labels: Record<Sort['key'], string>
  invoices: readonly { customer: string; amount: number }[]
}

const columns = [
  { key: 'customer', align: 'start' },
  { key: 'amount', align: 'end' },
] as const

export default function SortDemo({ locale, caption, labels, invoices }: SortDemoProps) {
  const [sort, setSort] = useState<Sort>({ key: 'customer', direction: 'ascending' })
  const sign = sort.direction === 'ascending' ? 1 : -1
  const rows = [...invoices].sort((a, b) =>
    sort.key === 'amount'
      ? sign * (a.amount - b.amount)
      : sign * a.customer.localeCompare(b.customer, locale),
  )

  return (
    <Table>
      <TableCaption>{caption}</TableCaption>
      <TableHeader>
        <TableRow>
          {columns.map(({ key, align }) => {
            const direction = sort.key === key ? sort.direction : undefined
            const next = direction === 'ascending' ? 'descending' : 'ascending'
            return (
              <TableHead key={key} scope="col" align={align} aria-sort={direction}>
                <Button
                  variant="tertiary"
                  size="sm"
                  iconPosition="end"
                  icon={!direction ? ArrowUpDown : direction === 'ascending' ? ArrowUp : ArrowDown}
                  onClick={() => setSort({ key, direction: next })}
                >
                  {labels[key]}
                </Button>
              </TableHead>
            )
          })}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map(({ customer, amount }) => (
          <TableRow key={customer}>
            <TableCell>{customer}</TableCell>
            <TableCell align="end">{amount.toLocaleString(locale)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
