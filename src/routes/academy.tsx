import { Outlet, createFileRoute, useLocation } from '@tanstack/react-router'
import { ComingSoon } from '#/components/coming-soon/coming-soon'
import { DivisionLayout } from '#/components/layout/division-layout'
import { FEATURES } from '#/constants/features'
import { capabilitiesQueryOptions } from '#/hooks/queries/capabilities.query'
import { individualsNav, organisationsNav } from '#/content/academy'

// Layout for both audience pages, so the header (and its switch) stays mounted between them.
export const Route = createFileRoute('/academy')({
  // Coming soon lists this division's services, so load them for every child page.
  loader: ({ context: { queryClient } }) =>
    queryClient.ensureQueryData(capabilitiesQueryOptions('academy')),
  component: AcademyLayout,
})

function AcademyLayout() {
  const { pathname } = useLocation()
  if (!FEATURES.divisions) return <ComingSoon slug="academy" />
  const nav = pathname.startsWith('/academy/organisations')
    ? organisationsNav
    : individualsNav

  return (
    <DivisionLayout slug="academy" nav={nav}>
      <Outlet />
    </DivisionLayout>
  )
}
