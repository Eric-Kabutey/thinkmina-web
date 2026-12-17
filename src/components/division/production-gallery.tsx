import { Container } from '#/components/common/container'
import { Reveal } from '#/components/common/reveal'
import { Photo } from '#/components/common/photo'
import { QueryState } from '#/components/common/query-state'
import { SectionHeading } from '#/components/common/section-heading'
import { useProductionsQuery } from '#/hooks/queries/productions.query'
import { cn } from '#/lib/utils'

interface ProductionGalleryProps {
  id: string
  eyebrow: string
  title: string
  body?: string
}

// Two rows of four columns: the first and last stills take a wide slot, so six photos fill it exactly.
export function ProductionGallery({ id, ...heading }: ProductionGalleryProps) {
  const query = useProductionsQuery()

  return (
    <section id={id} className="scroll-mt-20 py-20 sm:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading {...heading} />
        <QueryState
          query={query}
          isEmpty={(items) => items.length === 0}
          loading={
            <div className="h-96 animate-pulse rounded-3xl bg-surface" />
          }
        >
          {(items) => (
            <ul className="grid auto-rows-[14rem] grid-cols-2 gap-3 sm:auto-rows-[16rem] lg:grid-cols-4">
              {items.map((item, index) => (
                <li
                  key={item.id}
                  className={cn(
                    'group relative overflow-hidden rounded-3xl bg-surface',
                    (index === 0 || index === items.length - 1) && 'col-span-2',
                  )}
                >
                  <Reveal delay={(index % 4) * 0.08} className="size-full">
                    <Photo
                      image={item.image}
                      className="transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-foreground/70 to-transparent px-4 pt-10 pb-3 text-sm font-medium text-white">
                      {item.caption}
                    </span>
                  </Reveal>
                </li>
              ))}
            </ul>
          )}
        </QueryState>
      </Container>
    </section>
  )
}
