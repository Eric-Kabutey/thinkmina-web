import { Container } from '#/components/common/container'
import { SectionHeading } from '#/components/common/section-heading'
import type { ReactNode } from 'react'

interface ConversionBlockProps {
  id: string
  eyebrow: string
  title: string
  body: string
  aside?: ReactNode
  children: ReactNode
}

// Every division page ends on its own form: heading and contact lines left, form right.
export function ConversionBlock({
  id,
  aside,
  children,
  ...heading
}: ConversionBlockProps) {
  return (
    <section id={id} className="scroll-mt-20 bg-muted py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="flex flex-col gap-8">
          <SectionHeading {...heading} align="left" />
          {aside}
        </div>
        <div className="rounded-3xl bg-card p-6 sm:p-8">{children}</div>
      </Container>
    </section>
  )
}
