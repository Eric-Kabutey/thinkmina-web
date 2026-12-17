import { InquiryForm } from '#/components/forms/inquiry-form'
import { useHashSelection } from '#/hooks/use-hash-selection'
import { cn } from '#/lib/utils'
import type { InquiryFormTab } from '#/types'

// Each tab button carries its anchor id, so #cv scrolls here and opens the CV form.
export function InquiryFormTabs({
  label,
  tabs,
}: {
  label: string
  tabs: Array<InquiryFormTab>
}) {
  const [selected, setSelected] = useHashSelection(tabs.map((tab) => tab.id))
  const current = tabs.find((tab) => tab.id === selected) ?? tabs.at(0)

  return (
    <div className="flex flex-col gap-6">
      <div
        role="tablist"
        aria-label={label}
        className="grid grid-cols-2 rounded-full bg-muted p-1"
      >
        {tabs.map((tab) => {
          const active = tab.id === current?.id
          return (
            <button
              key={tab.id}
              id={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`${tab.id}-panel`}
              onClick={() => setSelected(tab.id)}
              className={cn(
                'h-10 scroll-mt-28 rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground',
                active
                  ? 'bg-card text-foreground shadow-soft'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
      {current && (
        <div
          id={`${current.id}-panel`}
          role="tabpanel"
          aria-labelledby={current.id}
        >
          <InquiryForm key={current.id} form={current.form} />
        </div>
      )}
    </div>
  )
}
