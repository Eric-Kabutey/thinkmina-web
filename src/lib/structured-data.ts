/**
 * Builds the schema.org graph (organisation, local business, divisions) for search engines.
 * @author Joseph Nartey
 */
import { SITE } from '#/constants/site'
import type { Division, Office } from '#/types'

export function buildStructuredData(
  office: Office,
  divisions: Array<Division>,
) {
  const orgId = `${SITE.url}/#organization`
  const allNumbers = office.phones.flatMap((line) => line.numbers)

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: office.legalName,
        alternateName: SITE.name,
        url: SITE.url,
        logo: new URL(SITE.logo, SITE.url).toString(),
        email: office.email,
        telephone: allNumbers.at(0),
        department: divisions.map((division) => ({
          '@type': 'Organization',
          name: division.name,
          description: division.summary,
          url: `${SITE.url}/${division.slug}`,
        })),
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE.url}/#business`,
        name: SITE.name,
        parentOrganization: { '@id': orgId },
        url: SITE.url,
        image: new URL(SITE.ogImage, SITE.url).toString(),
        email: office.email,
        telephone: allNumbers,
        address: {
          '@type': 'PostalAddress',
          addressLocality: office.locality,
          addressCountry: 'GM',
        },
        openingHoursSpecification: office.hours
          .filter((row) => row.opens && row.closes)
          .map((row) => ({
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: row.dayOfWeek,
            opens: row.opens,
            closes: row.closes,
          })),
      },
    ],
  }
}
