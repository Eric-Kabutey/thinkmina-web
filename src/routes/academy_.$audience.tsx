import { createFileRoute, redirect } from '@tanstack/react-router'
import { LEGACY_AUDIENCE_REDIRECTS } from '#/constants/legacy-routes'

// The old per-audience pages now land on their section of the one Academy page.
export const Route = createFileRoute('/academy_/$audience')({
  beforeLoad: ({ params }) => {
    const target = LEGACY_AUDIENCE_REDIRECTS[params.audience] as
      string | undefined
    throw redirect({ href: target ?? '/academy', statusCode: 301 })
  },
})
