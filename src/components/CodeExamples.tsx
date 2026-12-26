// The Code examples shared by the demo, the variants, the thumbnail, the parts
// diagram and the Do / Don't panel. The copy marks each Code with backticks.
import { Code, Text } from '@yasmro/schatten'
import type { DemoCopy } from '../i18n/ui'

export function withCode(text: string) {
  return text.split('`').map((part, i) =>
    // biome-ignore lint/suspicious/noArrayIndexKey: parts of one fixed string
    i % 2 ? <Code key={i}>{part}</Code> : part,
  )
}

export function Paragraph({ copy }: { copy: DemoCopy }) {
  return <Text leading="relaxed">{withCode(copy.codeText)}</Text>
}

export function InProse({ copy }: { copy: DemoCopy }) {
  return (
    <div style={{ width: '100%', maxWidth: '32rem' }}>
      <Paragraph copy={copy} />
      <ul style={{ listStyle: 'disc', paddingInlineStart: '1.25rem', marginTop: '0.75rem' }}>
        {copy.codeItems.map((item) => (
          <li key={item}>
            <Text as="span" leading="relaxed">
              {withCode(item)}
            </Text>
          </li>
        ))}
      </ul>
    </div>
  )
}
