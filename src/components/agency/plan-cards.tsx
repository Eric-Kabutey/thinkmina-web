import { useState } from 'react'
import { ButtonLink } from '#/components/common/button-link'
import { Container } from '#/components/common/container'
import { Icon } from '#/components/common/icon'
import { QueryState } from '#/components/common/query-state'
import { Reveal } from '#/components/common/reveal'
import { PlanDetails } from '#/components/agency/plan-details'
import { agencyPackagesCopy } from '#/content/agency'
import { usePricingQuery } from '#/hooks/queries/pricing.query'
import { cn } from '#/lib/utils'

// Brand-lab's membership cards: selectable cards on larger screens, an accordion on phones.
export function PlanCards() {
  const query = usePricingQuery()
  const [selected, setSelected] = useState<string>()

  return (
    <section className="py-10 sm:py-14">
      <Container>
        <QueryState
          query={query}
          isEmpty={(items) => !items.some((item) => item.division === 'agency')}
        >
          {(items) => {
            const plans = items.filter((item) => item.division === 'agency')
            const current = selected ?? plans.at(0)?.id
            return (
              <>
                <div className="flex flex-col gap-3 md:hidden">
                  {plans.map((plan) => {
                    const open = plan.id === current
                    return (
                      <div
                        key={plan.id}
                        className={cn(
                          'overflow-hidden rounded-3xl border bg-card transition-colors',
                          open ? 'border-accent' : 'border-border',
                        )}
                      >
                        <button
                          type="button"
                          aria-expanded={open}
                          onClick={() => setSelected(open ? '' : plan.id)}
                          className="flex w-full items-center justify-between px-5 py-4 text-left"
                        >
                          <span>
                            <span className="block font-medium">
                              {plan.name}
                            </span>
                            <span className="block text-sm text-muted-foreground">
                              {plan.audience}
                            </span>
                          </span>
                          <Icon
                            name="chevron-right"
                            className={cn(
                              'size-5 shrink-0 text-muted-foreground transition-transform',
                              open && 'rotate-90',
                            )}
                          />
                        </button>
                        {open && <PlanDetails plan={plan} />}
                      </div>
                    )
                  })}
                </div>
                <div className="hidden gap-4 md:grid md:grid-cols-3">
                  {plans.map((plan, index) => (
                    <Reveal
                      key={plan.id}
                      delay={index * 0.1}
                      className="h-full"
                    >
                      <button
                        type="button"
                        aria-pressed={plan.id === current}
                        onClick={() => setSelected(plan.id)}
                        className={cn(
                          'flex h-full w-full flex-col rounded-3xl border bg-card text-left transition-colors duration-300',
                          plan.id === current
                            ? 'border-accent ring-1 ring-accent'
                            : 'border-border hover:border-muted-foreground/40',
                        )}
                      >
                        <span className="block border-b border-border p-5 sm:p-6">
                          <span className="block text-lg font-medium">
                            {plan.name}
                          </span>
                          <span className="mt-1 block text-sm text-muted-foreground">
                            {plan.audience}
                          </span>
                        </span>
                        <PlanDetails plan={plan} />
                      </button>
                    </Reveal>
                  ))}
                </div>
              </>
            )
          }}
        </QueryState>
        <Reveal className="mt-10 flex justify-center">
          <ButtonLink {...agencyPackagesCopy.cta} icon="arrow-up-right" />
        </Reveal>
      </Container>
    </section>
  )
}
