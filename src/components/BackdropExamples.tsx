// The Backdrop examples. Only the live demo moves: it is the one place that
// hydrates a `Backdrop`, with one of each variant. The library expects one or
// two per page, so the variants, the thumbnail, the parts diagram and the
// Do / Don't panel show the still background.
import { Card, CardHeader, CardTitle, Text } from '@yasmro/schatten'
import { Backdrop } from '@yasmro/schatten/backdrop'
import type { DemoCopy } from '../i18n/ui'

/** Heading and body, kept in the top 40% of a `soft` backdrop. */
export function BackdropText({ copy }: { copy: DemoCopy }) {
  return (
    <div className="backdrop__text">
      <Text as="span" variant="heading" size="lg" family="serif">
        {copy.backdropHeading}
      </Text>
      <Text as="span" size="sm" color="muted">
        {copy.backdropBody}
      </Text>
    </div>
  )
}

export function BackdropPanel({ copy }: { copy: DemoCopy }) {
  return (
    <Card className="backdrop__panel">
      <CardHeader>
        <CardTitle>{copy.backdropCard}</CardTitle>
      </CardHeader>
    </Card>
  )
}

export function BackdropDemo({ copy }: { copy: DemoCopy }) {
  const labels = { pause: copy.backdropPause, play: copy.backdropPlay }
  return (
    <div className="backdrop__pair">
      <Backdrop className="backdrop__stage" labels={labels}>
        <BackdropText copy={copy} />
      </Backdrop>
      <Backdrop variant="vivid" className="backdrop__stage backdrop__stage--center" labels={labels}>
        <BackdropPanel copy={copy} />
      </Backdrop>
    </div>
  )
}

/** The classes alone: the same backgrounds, without the component or its motion. */
export function BackdropStill({ copy, variant }: { copy: DemoCopy; variant: 'soft' | 'vivid' }) {
  return (
    <div
      className={`st-backdrop st-backdrop--${variant} backdrop__stage${variant === 'vivid' ? ' backdrop__stage--center' : ''}`}
    >
      {variant === 'soft' ? <BackdropText copy={copy} /> : <BackdropPanel copy={copy} />}
    </div>
  )
}
