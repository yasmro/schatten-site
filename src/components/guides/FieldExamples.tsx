// Static examples of the guides that put controls in a Field. They are .tsx
// because Astro renders each component of a template on its own: the context a
// Field gives its control (label, error, disabled) does not cross that boundary.
import { Button, Field, Input } from '@yasmro/schatten'

export interface FieldStatesProps {
  labels: { error: string; readOnly: string; disabled: string }
  message: string
  value: string
}

export function FieldStates({ labels, message, value }: FieldStatesProps) {
  return (
    <div className="guide-page__states">
      <Field label={labels.error} error={message}>
        <Input defaultValue={value} />
      </Field>
      <Field label={labels.readOnly} error={message}>
        <Input readOnly defaultValue={value} />
      </Field>
      <Field label={labels.disabled} error={message} disabled>
        <Input defaultValue={value} />
      </Field>
    </div>
  )
}

/** Markup of the `.form` / `.fields` example on the Layout guide. */
export function StackedFields({
  labels,
}: {
  labels: { name: string; email: string; save: string }
}) {
  return (
    <div className="form">
      <div className="fields">
        <Field label={labels.name}>
          <Input />
        </Field>
        <Field label={labels.email}>
          <Input type="email" />
        </Field>
      </div>
      <div>
        <Button>{labels.save}</Button>
      </div>
    </div>
  )
}
