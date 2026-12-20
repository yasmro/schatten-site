// The links of SideNav.astro, as one React tree: SidebarGroup makes the id that
// ties a list to its label, and separate trees could produce the same id.
// Rendered statically by Astro — no `client:` directive.
import { Sidebar, SidebarGroup, SidebarItem, SidebarLink } from '@yasmro/schatten'

export interface SideMenuProps {
  /** Accessible name of the menu. */
  label: string
  groups: readonly {
    title?: string
    items: readonly { href: string; label: string; current: boolean }[]
  }[]
  className?: string
}

export default function SideMenu({ label, groups, className }: SideMenuProps) {
  return (
    <Sidebar aria-label={label} className={className}>
      {groups.map(({ title, items }) => (
        // A menu without group titles has one list, named like the menu.
        <SidebarGroup key={title ?? label} label={title} aria-label={title ? undefined : label}>
          {items.map((item) => (
            <SidebarItem key={item.href}>
              <SidebarLink
                href={item.href}
                label={item.label}
                aria-current={item.current ? 'page' : undefined}
              />
            </SidebarItem>
          ))}
        </SidebarGroup>
      ))}
    </Sidebar>
  )
}
