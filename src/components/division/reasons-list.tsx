import { Container } from '#/components/common/container'
import { Icon } from '#/components/common/icon'
import { Reveal } from '#/components/common/reveal'
import { SectionHeading } from '#/components/common/section-heading'
import type { TitledItem } from '#/types'

interface ReasonsListProps {
  id: string
  eyebrow: string
  title: string
  items: Array<TitledItem>
}

export function ReasonsList({ id, items, ...heading }: ReasonsListProps) {
  return (
    <section id={id} className="scroll-mt-20 py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <SectionHeading {...heading} align="left" />
        <ul className="flex flex-col gap-3">
          {items.map((item, index) => (
            <li key={item.id}>
              <Reveal delay={index * 0.12}>
                <div className="flex gap-4 rounded-3xl bg-surface p-6 sm:p-7">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                    <Icon name="check" className="size-4" strokeWidth={3} />
                  </span>
                  <span>
                    <span className="block font-display text-2xl font-medium tracking-tight">
                      {item.title}
                    </span>
                    <span className="mt-2 block text-[15px] leading-relaxed text-muted-foreground">
                      {item.body}
                    </span>
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
