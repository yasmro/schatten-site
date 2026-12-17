// The landing's stage: Schatten components over `st-backdrop--vivid`, and the
// control that swaps the seasonal theme.
//
// The seasonal selectors are `:root[data-theme=…]`, so the control sets the
// attribute on <html> and the whole page changes, as it would in an app. The
// choice is kept for the tab (src/lib/season.ts), so the next page follows it.
//
// Copy arrives as props from the Astro side so the island stays i18n-agnostic.
import {
  Badge,
  Button,
  Callout,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
  DateCalendar,
  Field,
  Input,
  Radio,
  RadioGroup,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@yasmro/schatten'
import { useEffect, useState } from 'react'
import type { DemoCopy } from '../i18n/ui'
import { NO_SEASON, SEASON_KEY } from '../lib/season'

const DEMO_DATE = '2026-11-14'

export interface SeasonStageProps {
  copy: DemoCopy
  label: string
  noneLabel: string
  seasons: readonly { id: string; name: string }[]
}

export default function SeasonStage({ copy, label, noneLabel, seasons }: SeasonStageProps) {
  const [season, setSeason] = useState('')

  // The season is known only in the browser, so the server renders no option as
  // checked; the inline script in <head> has already applied it to the page.
  useEffect(() => {
    setSeason(document.documentElement.getAttribute('data-theme') ?? NO_SEASON)
  }, [])

  const choose = (value: string) => {
    setSeason(value)
    if (value === NO_SEASON) document.documentElement.removeAttribute('data-theme')
    else document.documentElement.setAttribute('data-theme', value)
    try {
      sessionStorage.setItem(SEASON_KEY, value)
    } catch {
      // Storage is blocked: the choice applies to this page only.
    }
  }

  return (
    <>
      <div className="landing__wrap">
        <RadioGroup
          size="sm"
          value={season}
          onValueChange={choose}
          aria-label={label}
          className="stage__seasons"
        >
          {seasons.map(({ id, name }) => (
            <Radio key={id} value={id} label={name} />
          ))}
          <Radio value={NO_SEASON} label={noneLabel} />
        </RadioGroup>
      </div>

      <div className="stage__field st-backdrop st-backdrop--vivid">
        <div className="landing__wrap stage__grid">
          <Card>
            <CardHeader>
              <CardTitle>{copy.newProject}</CardTitle>
            </CardHeader>
            <CardContent className="stage__form">
              <Field label={copy.name} required>
                <Input />
              </Field>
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
              <Switch label={copy.notifications} defaultChecked />
            </CardContent>
            <CardFooter className="stage__actions">
              <Button type="button">{copy.save}</Button>
              <Button type="button" variant="secondary">
                {copy.cancel}
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{copy.dueDate}</CardTitle>
            </CardHeader>
            <CardContent className="stage__calendar">
              <DateCalendar
                aria-label={copy.dueDate}
                locale={copy.calendarLocale}
                labels={{ previousMonth: copy.previousMonth, nextMonth: copy.nextMonth }}
                today={DEMO_DATE}
                defaultValue={DEMO_DATE}
              />
            </CardContent>
          </Card>

          <div className="stage__column">
            <Callout variant="info" title={copy.noticeTitle} description={copy.noticeBody} />
            <Card>
              <CardHeader>
                <CardTitle>{copy.tableCaption}</CardTitle>
              </CardHeader>
              <CardContent>
                <Table size="sm" aria-label={copy.tableCaption}>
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
                      <TableCell>
                        INV-001 <Badge size="sm">{copy.status}</Badge>
                      </TableCell>
                      <TableCell align="end">¥12,000</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>
                        INV-002{' '}
                        <Badge size="sm" variant="neutral" appearance="outline">
                          {copy.draft}
                        </Badge>
                      </TableCell>
                      <TableCell align="end">¥980</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  )
}
