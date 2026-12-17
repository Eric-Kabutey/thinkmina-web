import { createFileRoute, redirect } from '@tanstack/react-router'
import { LEGACY_AUDIENCE_REDIRECTS } from '#/constants/legacy-routes'

// The old per-audience pages now land on their section of the one Talent page.
export const Route = createFileRoute('/talent_/$audience')({
  beforeLoad: ({ params }) => {
    const target = LEGACY_AUDIENCE_REDIRECTS[params.audience] as
      string | undefined
    throw redirect({ href: target ?? '/talent', statusCode: 301 })
  },
})
