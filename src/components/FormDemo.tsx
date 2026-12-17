// The form on the Form composition guide. It follows src/samples/sign-up-form.tsx.txt,
// the code printed below it, and sends nothing.
//
// Copy arrives as props from the Astro side so the island stays i18n-agnostic.
import { Button, Checkbox, Field, Input, Radio, RadioGroup, Text } from '@yasmro/schatten'
import { type ComponentProps, useEffect, useRef, useState } from 'react'

export interface FormDemoCopy {
  email: string
  emailError: string
  plan: string
  planError: string
  free: string
  pro: string
  terms: string
  termsError: string
  submit: string
  done: string
}

type Errors = { email?: string; plan?: string; terms?: string }

export default function FormDemo({ copy }: { copy: FormDemoCopy }) {
  const form = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  // biome-ignore lint/correctness/useExhaustiveDependencies: runs after each failed submit, when `errors` is replaced
  useEffect(() => {
    form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [errors])

  const onSubmit: ComponentProps<'form'>['onSubmit'] = async (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const next: Errors = {}
    if (!data.get('email')) next.email = copy.emailError
    if (!data.get('plan')) next.plan = copy.planError
    if (!data.get('terms')) next.terms = copy.termsError
    setErrors(next)
    setDone(false)
    if (Object.keys(next).length > 0) return

    setSubmitting(true)
    // Stands in for the request, so the loading state can be seen.
    await new Promise((resolve) => setTimeout(resolve, 1200))
    setSubmitting(false)
    setDone(true)
  }

  return (
    <form ref={form} noValidate onSubmit={onSubmit} className="guide-page__form">
      <Field label={copy.email} required error={errors.email}>
        <Input type="email" name="email" autoComplete="email" />
      </Field>
      <Field label={copy.plan} required error={errors.plan}>
        <RadioGroup name="plan">
          <Radio value="free" label={copy.free} />
          <Radio value="pro" label={copy.pro} />
        </RadioGroup>
      </Field>
      <Field error={errors.terms}>
        <Checkbox name="terms" label={copy.terms} />
      </Field>
      <div className="guide-page__focus">
        <Button type="submit" isLoading={submitting}>
          {copy.submit}
        </Button>
        <Text as="span" size="sm" color="muted" role="status">
          {done && copy.done}
        </Text>
      </div>
    </form>
  )
}
