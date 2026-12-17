import type { LinkItem } from '#/types'

export function FooterLinks({ links }: { links: Array<LinkItem> }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  )
}
