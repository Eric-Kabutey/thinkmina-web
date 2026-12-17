import { Outlet, createFileRoute, useLocation } from '@tanstack/react-router'
import { ComingSoon } from '#/components/coming-soon/coming-soon'
import { DivisionLayout } from '#/components/layout/division-layout'
import { FEATURES } from '#/constants/features'
import { capabilitiesQueryOptions } from '#/hooks/queries/capabilities.query'
import { employersNav, jobSeekersNav } from '#/content/talent'

// Layout for both audience pages, so the header (and its switch) stays mounted between them.
export const Route = createFileRoute('/talent')({
  // Coming soon lists this division's services, so load them for every child page.
  loader: ({ context: { queryClient } }) =>
    queryClient.ensureQueryData(capabilitiesQueryOptions('talent')),
  component: TalentLayout,
})

function TalentLayout() {
  const { pathname } = useLocation()
  if (!FEATURES.divisions) return <ComingSoon slug="talent" />
  const nav = pathname.startsWith('/talent/job-seekers')
    ? jobSeekersNav
    : employersNav

  return (
    <DivisionLayout slug="talent" nav={nav}>
      <Outlet />
    </DivisionLayout>
  )
}
