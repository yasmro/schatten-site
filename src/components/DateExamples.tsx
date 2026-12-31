// The `getDayInfo` / `onVisibleMonthsChange` examples of the date components,
// shown in the variants of /components/datecalendar and /components/datepicker.
import {
  DateCalendar,
  type DateCalendarDayInfo,
  DatePicker,
  DateRangeCalendar,
  DateRangePicker,
  type DateValue,
  Field,
} from '@yasmro/schatten'
import { useCallback, useState } from 'react'
import type { DemoCopy } from '../i18n/ui'

const DEMO_DATE = '2026-11-14'

/**
 * A holiday is a color and a dot: color alone is lost in forced colors and to
 * many color-blind readers. The rules sit outside `@layer`, and leave selected,
 * unavailable and hovered days to their own colors. The dot is a border, so
 * forced colors keeps it.
 */
const holidayCss = `
.st-date-calendar__cell[data-holiday]:not([aria-selected="true"], [aria-disabled="true"], :hover) {
  color: var(--color-destructive-emphasis);
}
.st-date-calendar__cell[data-holiday] .st-date-calendar__day {
  position: relative;
}
.st-date-calendar__cell[data-holiday] .st-date-calendar__day::before {
  content: "";
  position: absolute;
  inset: auto auto 2px calc(50% - 2px);
  border: 2px solid currentColor;
  border-radius: 50%;
}
/* With content under the numbers there is no room below: the dot moves beside the number. */
.st-date-calendar:has(.st-date-calendar__content) .st-date-calendar__cell[data-holiday] .st-date-calendar__day::before {
  inset: calc(50% - 13px) auto auto calc(50% + 10px);
}
`

/** A longer price needs a larger cell. The picker's panel is under `body`, so it is named here. */
const priceCellCss = `
.examples__prices,
.st-date-picker-panel:has(.st-date-calendar__content) {
  --st-date-calendar-cell-size: 2.5rem;
}
`

function holidayInfo(copy: DemoCopy) {
  const names: Partial<Record<DateValue, string>> = {
    '2026-11-03': copy.holidayCulture,
    '2026-11-23': copy.holidayLabor,
  }
  return (date: DateValue): DateCalendarDayInfo | undefined => {
    const name = names[date]
    return name ? { description: name, attributes: { 'data-holiday': true } } : undefined
  }
}

/** `null` is a sold-out day. */
type Prices = Partial<Record<DateValue, number | null>>

/** Stands in for an API: the prices of one month. */
function fetchPrices(month: DateValue) {
  const prefix = month.slice(0, 8)
  const days: Prices = {}
  for (let day = 1; day <= 31; day++) {
    const date = `${prefix}${String(day).padStart(2, '0')}` as DateValue
    days[date] = day === 18 || day === 19 ? null : 8000 + (day % 7) * 500
  }
  return new Promise<Prices>((resolve) => setTimeout(resolve, 300, days))
}

/**
 * Keeps every month it has fetched: `isDateDisabled` answers from this data, and
 * completing a range needs the answer for the start after its month has left the
 * screen.
 */
function usePrices(copy: DemoCopy) {
  const [prices, setPrices] = useState<Prices>({})
  const onVisibleMonthsChange = useCallback(async (months: DateValue[]) => {
    for (const month of months) {
      const fetched = await fetchPrices(month)
      setPrices((known) => ({ ...known, ...fetched }))
    }
  }, [])
  const getDayInfo = (date: DateValue): DateCalendarDayInfo => {
    const price = prices[date]
    // '' keeps the line free, so the numbers do not move when the price arrives.
    if (price === undefined) return { description: '', content: '' }
    if (price === null) return { description: copy.soldOut, content: copy.soldOutShort }
    return {
      description: copy.priceYen.replace('%s', price.toLocaleString('en-US')),
      content: `${(price / 1000).toFixed(1)}k`,
    }
  }
  const isDateDisabled = (date: DateValue) => prices[date] === null
  return { onVisibleMonthsChange, getDayInfo, isDateDisabled }
}

function calendarLabels(copy: DemoCopy) {
  return {
    previousMonth: copy.previousMonth,
    nextMonth: copy.nextMonth,
    rangeStart: copy.rangeStart,
    rangeEnd: copy.rangeEnd,
  }
}

export function HolidayCalendar({ copy }: { copy: DemoCopy }) {
  return (
    <div>
      <style>{holidayCss}</style>
      <DateCalendar
        aria-label={copy.dueDate}
        locale={copy.calendarLocale}
        labels={calendarLabels(copy)}
        today={DEMO_DATE}
        getDayInfo={holidayInfo(copy)}
      />
    </div>
  )
}

export function PriceRangeCalendar({ copy }: { copy: DemoCopy }) {
  const prices = usePrices(copy)
  return (
    <div className="examples__prices">
      <style>{priceCellCss}</style>
      <DateRangeCalendar
        aria-label={copy.stayDates}
        locale={copy.calendarLocale}
        labels={calendarLabels(copy)}
        today={DEMO_DATE}
        {...prices}
      />
    </div>
  )
}

export function HolidayPicker({ copy }: { copy: DemoCopy }) {
  return (
    <div className="variants__field">
      <style>{holidayCss}</style>
      <Field label={copy.dueDate}>
        <DatePicker
          locale={copy.calendarLocale}
          labels={{
            ...calendarLabels(copy),
            openCalendar: copy.openCalendar,
            invalidDate: copy.invalidDate,
          }}
          today={DEMO_DATE}
          getDayInfo={holidayInfo(copy)}
        />
      </Field>
    </div>
  )
}

export function PriceRangePicker({ copy }: { copy: DemoCopy }) {
  const prices = usePrices(copy)
  return (
    <div style={{ maxWidth: '24rem' }}>
      <style>{priceCellCss}</style>
      <Field label={copy.stayDates}>
        <DateRangePicker
          locale={copy.calendarLocale}
          labels={{
            ...calendarLabels(copy),
            openCalendar: copy.openCalendar,
            invalidDate: copy.invalidDate,
            startDate: copy.startDate,
            endDate: copy.endDate,
          }}
          today={DEMO_DATE}
          {...prices}
        />
      </Field>
    </div>
  )
}
