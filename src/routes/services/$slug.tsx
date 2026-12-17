import { createFileRoute, redirect } from '@tanstack/react-router'
import { LEGACY_SERVICE_REDIRECTS } from '#/constants/legacy-routes'

// Old service pages now live on their division's pages; unknown slugs land on the hub.
export const Route = createFileRoute('/services/$slug')({
  beforeLoad: ({ params }) => {
    const target = LEGACY_SERVICE_REDIRECTS[params.slug] as string | undefined
    throw redirect({
      href: target ?? '/#divisions',
      statusCode: 301,
    })
  },
})
