import { Container } from '#/components/common/container'
import { SectionHeading } from '#/components/common/section-heading'
import { OrbitRing } from '#/components/home/orbit-ring'
import { orbitCopy } from '#/content/hub'
import { useDivisionsQuery } from '#/hooks/queries/divisions.query'
import { useInView } from '#/hooks/use-in-view'

// Bijilo on the bundled map's 1000×1001 viewBox, as a percentage of the map box.
// Phones stack the two rings on a taller canvas so every badge keeps its label.
const PIN = { left: '11%', top: '33%' }

export function ServicesOrbit() {
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const { data: divisions = [] } = useDivisionsQuery()

  return (
    <section
      id="reach"
      className="scroll-mt-16 overflow-hidden bg-muted py-20 sm:py-28"
    >
      <Container className="flex flex-col items-center gap-10">
        <SectionHeading
          eyebrow={orbitCopy.eyebrow}
          title={orbitCopy.title}
          titleEnd={orbitCopy.titleEnd}
          body={orbitCopy.body}
        />
        <div
          ref={ref}
          className="relative aspect-[3/5] w-full max-w-[52rem] sm:aspect-square"
        >
          <div className="absolute top-1/2 left-1/2 aspect-[1000/1001] w-[92%] -translate-x-1/2 -translate-y-1/2 sm:w-[84%]">
            <img
              src="/images/africa.svg"
              alt={orbitCopy.mapAlt}
              width={1000}
              height={1001}
              loading="lazy"
              className="size-full object-contain"
            />
            <span
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={PIN}
            >
              <span className="motion-pause absolute inset-0 rounded-full bg-brand [animation:pin-pulse_1.8s_ease-out_infinite]" />
              <span className="relative block size-3 rounded-full border-2 border-white bg-brand shadow-soft" />
              <span className="absolute top-1/2 left-5 -translate-y-1/2 rounded-full bg-foreground px-2.5 py-1 text-[10px] whitespace-nowrap text-background sm:text-xs">
                {orbitCopy.pin}
              </span>
            </span>
          </div>
          <OrbitRing
            badges={orbitCopy.rings.first}
            duration={44}
            active={inView}
            className="top-[6%] left-[17%] w-[66%] sm:top-[18%] sm:left-[8%] sm:w-[56%]"
          />
          <OrbitRing
            badges={orbitCopy.rings.second}
            duration={36}
            reverse
            active={inView}
            className="top-[47%] right-[17%] w-[66%] sm:top-[26%] sm:right-[8%] sm:w-[56%]"
          />
        </div>
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {divisions.map((division) => (
            <li
              key={division.id}
              data-division={division.slug}
              className="flex items-center gap-2"
            >
              <span className="size-2 rounded-full bg-accent" />
              {division.shortName}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
