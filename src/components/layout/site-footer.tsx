import { BrandMark } from '#/components/common/brand-mark'
import { Container } from '#/components/common/container'
import { Icon } from '#/components/common/icon'
import { FooterColumn } from '#/components/layout/footer-column'
import { FooterLinks } from '#/components/layout/footer-links'
import { footerCopy } from '#/content/layout'
import { useDivisionsQuery } from '#/hooks/queries/divisions.query'
import { useOfficeQuery } from '#/hooks/queries/office.query'
import { telHref } from '#/lib/utils'

export function SiteFooter() {
  const { data: divisions = [] } = useDivisionsQuery()
  const { data: office } = useOfficeQuery()

  return (
    <footer className="border-t border-border">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.8fr_1.1fr_1.1fr]">
        <div className="flex max-w-xs flex-col gap-4">
          <BrandMark />
          <p className="text-sm leading-relaxed text-muted-foreground">
            {footerCopy.blurb}
          </p>
        </div>
        <FooterColumn title={footerCopy.divisionsTitle}>
          <FooterLinks
            links={divisions.map((division) => ({
              id: division.id,
              label: division.shortName,
              href: `/${division.slug}`,
            }))}
          />
        </FooterColumn>
        <FooterColumn title={footerCopy.companyTitle}>
          <FooterLinks links={footerCopy.company} />
        </FooterColumn>
        {office && (
          <>
            <FooterColumn title={footerCopy.visitTitle}>
              <p className="inline-flex items-start gap-2 text-sm text-muted-foreground">
                <Icon name="map-pin" className="mt-0.5 size-4 shrink-0" />
                {office.address}, {office.country}
              </p>
              <a
                href={`mailto:${office.email}`}
                className="inline-flex items-center gap-2 text-sm break-all text-muted-foreground hover:text-foreground"
              >
                <Icon name="mail" className="size-4 shrink-0" />
                {office.email}
              </a>
              <p className="mt-2 text-sm font-semibold">
                {footerCopy.hoursTitle}
              </p>
              <dl className="flex flex-col gap-1 text-sm text-muted-foreground">
                {office.hours.map((row) => (
                  <div key={row.id} className="flex justify-between gap-4">
                    <dt>{row.days}</dt>
                    <dd>{row.time}</dd>
                  </div>
                ))}
              </dl>
            </FooterColumn>
            <FooterColumn title={footerCopy.callTitle}>
              {office.phones.map((line) => (
                <div key={line.id} className="flex flex-col gap-1">
                  <p className="text-xs text-muted-foreground">{line.label}</p>
                  {line.numbers.map((number) => (
                    <a
                      key={number}
                      href={telHref(number)}
                      className="text-sm hover:text-brand-ink"
                    >
                      {number}
                    </a>
                  ))}
                </div>
              ))}
            </FooterColumn>
          </>
        )}
      </Container>
      <Container className="flex flex-col gap-2 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {office?.legalName} {footerCopy.rights}
        </p>
        <p>{divisions.map((division) => division.name).join(' · ')}</p>
      </Container>
    </footer>
  )
}
