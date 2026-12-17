import { ButtonLink } from '#/components/common/button-link'
import { Container } from '#/components/common/container'
import { Icon } from '#/components/common/icon'
import { QueryState } from '#/components/common/query-state'
import { SectionHeading } from '#/components/common/section-heading'
import { academyCohortsCopy } from '#/content/academy'
import { useCohortsQuery } from '#/hooks/queries/cohorts.query'

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export function CohortsList() {
  const query = useCohortsQuery()
  const { eyebrow, title, starts, empty } = academyCohortsCopy

  return (
    <section id="cohorts" className="scroll-mt-20 bg-muted py-20 sm:py-28">
      <Container className="flex flex-col gap-10">
        <SectionHeading eyebrow={eyebrow} title={title} align="left" />
        <QueryState
          query={query}
          loading={<div className="h-40 animate-pulse rounded-3xl bg-card" />}
        >
          {(cohorts) =>
            cohorts.length === 0 ? (
              <div className="flex flex-col items-start gap-4 rounded-3xl bg-card p-8 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-ink">
                    <Icon name="calendar" className="size-5" />
                  </span>
                  <div>
                    <p className="font-display text-2xl font-medium tracking-tight">
                      {empty.title}
                    </p>
                    <p className="text-muted-foreground">{empty.body}</p>
                  </div>
                </div>
                <ButtonLink {...empty.cta} />
              </div>
            ) : (
              <ul className="grid gap-3 md:grid-cols-3">
                {cohorts.map((cohort) => (
                  <li
                    key={cohort.id}
                    className="flex flex-col gap-3 rounded-3xl bg-card p-6"
                  >
                    <span className="text-sm text-accent-ink">
                      {starts} {dateFormat.format(new Date(cohort.startsOn))}
                    </span>
                    <span className="font-display text-2xl font-medium tracking-tight">
                      {cohort.track}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {cohort.format}
                    </span>
                  </li>
                ))}
              </ul>
            )
          }
        </QueryState>
      </Container>
    </section>
  )
}
