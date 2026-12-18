// The three tabs of /components/[slug]: overview, guidelines, accessibility.
// Astro passes each panel in as a named slot (static HTML, with the demo island
// inside it), and this island switches between them with Schatten's Tabs.
//
// Every panel is rendered into the static HTML (`forceMount`), so the whole
// guide is in the page source; Radix marks the inactive panels
// `data-state="inactive"` and the page CSS hides them. The selected tab is kept
// in the URL hash, so a link can open a given tab.
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@yasmro/schatten'
import { type ReactNode, useEffect, useState } from 'react'

const ids = ['overview', 'guidelines', 'accessibility'] as const
type TabId = (typeof ids)[number]

const isTabId = (value: string): value is TabId => (ids as readonly string[]).includes(value)

// TabsContent spreads its props onto Radix Tabs.Content, which takes
// `forceMount`; Schatten's prop type does not list it.
const forceMount = { forceMount: true } as object

export default function DetailTabs({
  labels,
  overview,
  guidelines,
  accessibility,
}: {
  labels: Record<TabId, string>
  overview?: ReactNode
  guidelines?: ReactNode
  accessibility?: ReactNode
}) {
  const [value, setValue] = useState<TabId>('overview')

  useEffect(() => {
    const fromHash = () => {
      const hash = window.location.hash.slice(1)
      if (isTabId(hash)) setValue(hash)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [])

  const select = (next: string) => {
    if (!isTabId(next)) return
    setValue(next)
    history.replaceState(null, '', next === 'overview' ? window.location.pathname : `#${next}`)
  }

  const panels: Record<TabId, ReactNode> = { overview, guidelines, accessibility }

  return (
    <Tabs value={value} onValueChange={select} className="detail__tabs">
      <TabsList>
        {ids.map((id) => (
          <TabsTrigger key={id} value={id}>
            {labels[id]}
          </TabsTrigger>
        ))}
      </TabsList>
      {ids.map((id) => (
        <TabsContent key={id} value={id} className="detail__panel" {...forceMount}>
          {panels[id]}
        </TabsContent>
      ))}
    </Tabs>
  )
}
