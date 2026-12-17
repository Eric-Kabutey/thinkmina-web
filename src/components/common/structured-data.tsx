import { useDivisionsQuery } from '#/hooks/queries/divisions.query'
import { useOfficeQuery } from '#/hooks/queries/office.query'
import { buildStructuredData } from '#/lib/structured-data'

// A plain body <script>, not head().scripts, so it never holds up server rendering.
export function StructuredData() {
  const { data: office } = useOfficeQuery()
  const { data: divisions = [] } = useDivisionsQuery()
  if (!office) return null

  const json = JSON.stringify(buildStructuredData(office, divisions)).replace(
    /</g,
    '\\u003c',
  )
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  )
}
