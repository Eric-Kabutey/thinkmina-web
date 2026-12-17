import { createFileRoute, redirect } from '@tanstack/react-router'

// The old WordPress site's team page; keeps inbound links and search results working.
export const Route = createFileRoute('/meet-out-team')({
  beforeLoad: () => {
    throw redirect({ href: '/team', statusCode: 301 })
  },
})
