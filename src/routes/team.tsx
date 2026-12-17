import { createFileRoute } from '@tanstack/react-router'
import { FinalCta } from '#/components/home/final-cta'
import { SiteHeader } from '#/components/layout/site-header'
import { TeamDirectory } from '#/components/team/team-directory'
import { TeamHero } from '#/components/team/team-hero'
import { hubNav } from '#/content/layout'
import { teamSeo } from '#/content/team'
import { teamQueryOptions, useTeamQuery } from '#/hooks/queries/team.query'
import { seo } from '#/lib/seo'

export const Route = createFileRoute('/team')({
  loader: ({ context: { queryClient } }) =>
    queryClient.ensureQueryData(teamQueryOptions()),
  head: () => seo({ ...teamSeo, path: '/team' }),
  component: TeamPage,
})

function TeamPage() {
  const { data: team = [] } = useTeamQuery()

  return (
    <>
      <SiteHeader nav={hubNav} />
      <TeamHero members={team} />
      <TeamDirectory />
      <FinalCta />
    </>
  )
}
