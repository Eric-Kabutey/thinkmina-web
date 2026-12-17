import { Icon } from '#/components/common/icon'
import { useOfficeQuery } from '#/hooks/queries/office.query'
import { telHref } from '#/lib/utils'

// Shows one of the office's phone lines (for example the media desk) beside a form.
export function DeskPhones({
  lineId,
  title,
}: {
  lineId: string
  title: string
}) {
  const { data: office } = useOfficeQuery()
  const line = office?.phones.find((phone) => phone.id === lineId)
  if (!line) return null

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-semibold">{title}</p>
      {line.numbers.map((number) => (
        <a
          key={number}
          href={telHref(number)}
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
        >
          <Icon name="phone" className="size-4 text-accent-ink" />
          {number}
        </a>
      ))}
    </div>
  )
}
