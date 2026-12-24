// The CellGroup examples shared by the demo, the variants, the thumbnail and the
// parts diagram. In .tsx because CellGroupItem reads its element from the group's
// context, which does not cross the Astro boundary.
import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CellGroup,
  CellGroupItem,
  Text,
} from '@yasmro/schatten'
import type { DemoCopy } from '../i18n/ui'

const fill = { width: '100%' }

export function Counts({ copy }: { copy: DemoCopy }) {
  return (
    <CellGroup direction="row" as="dl" labelPosition="bottom" style={fill}>
      {copy.counts.map(({ value, label }) => (
        <CellGroupItem key={label} value={value} label={label} />
      ))}
    </CellGroup>
  )
}

export function Preferences({ copy }: { copy: DemoCopy }) {
  return (
    <CellGroup direction="row" as="dl" style={fill}>
      {copy.preferences.map(({ label, value }) => (
        <CellGroupItem key={label} label={label} value={value} />
      ))}
    </CellGroup>
  )
}

export function Stacked({ copy }: { copy: DemoCopy }) {
  return (
    <CellGroup style={fill}>
      <CellGroupItem>
        <Text variant="heading" size="md">
          {copy.cardTitle}
        </Text>
        <Text size="sm" color="muted">
          {copy.cardBody}
        </Text>
      </CellGroupItem>
      <CellGroupItem>
        <Text variant="heading" size="md">
          {copy.noticeTitle}
        </Text>
        <Text size="sm" color="muted">
          {copy.noticeBody}
        </Text>
      </CellGroupItem>
    </CellGroup>
  )
}

export function InCard({ copy }: { copy: DemoCopy }) {
  return (
    <Card style={fill}>
      <CardHeader>
        <CardTitle>{copy.cardTitle}</CardTitle>
      </CardHeader>
      <CardContent>
        <CellGroup direction="row" variant="unframed" as="dl" labelPosition="bottom">
          {copy.counts.map(({ value, label }) => (
            <CellGroupItem key={label} value={value} label={label} />
          ))}
        </CellGroup>
      </CardContent>
    </Card>
  )
}

export function WithBadge({ copy }: { copy: DemoCopy }) {
  return (
    <CellGroup direction="row" as="dl" style={fill}>
      <CellGroupItem
        label={copy.applications}
        value="12"
        badge={
          <Badge variant="success" size="sm">
            {copy.increased}
          </Badge>
        }
      >
        <Text size="sm" color="muted">
          {copy.applicationsNote}
        </Text>
      </CellGroupItem>
      <CellGroupItem label={copy.counts[1].label} value={copy.counts[1].value} />
    </CellGroup>
  )
}
