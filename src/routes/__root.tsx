import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import TanStackQueryDevtools from '#/integrations/tanstack-query/devtools'
import { StructuredData } from '#/components/common/structured-data'
import { EcosystemBar } from '#/components/layout/ecosystem-bar'
import { NotFound } from '#/components/layout/not-found'
import { SiteFooter } from '#/components/layout/site-footer'
import { divisionsQueryOptions } from '#/hooks/queries/divisions.query'
import { officeQueryOptions } from '#/hooks/queries/office.query'
import { SITE } from '#/constants/site'
import { seo } from '#/lib/seo'

import appCss from '#/styles.css?url'

import type { QueryClient } from '@tanstack/react-query'

interface MyRouterContext {
  queryClient: QueryClient
}

const defaults = seo()

export const Route = createRootRouteWithContext<MyRouterContext>()({
  // The ecosystem bar and footer appear on every page, so their data loads at the root.
  loader: ({ context: { queryClient } }) =>
    Promise.all([
      queryClient.ensureQueryData(divisionsQueryOptions()),
      queryClient.ensureQueryData(officeQueryOptions()),
    ]),
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: SITE.themeColor },
      ...defaults.meta,
    ],
    links: [
      { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
      {
        rel: 'icon',
        href: '/favicon-32.png',
        type: 'image/png',
        sizes: '32x32',
      },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'manifest', href: '/site.webmanifest' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap',
      },
      { rel: 'stylesheet', href: appCss },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <EcosystemBar />
        <main>{children}</main>
        <SiteFooter />
        <StructuredData />
        <TanStackDevtools
          config={{ position: 'bottom-right' }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
            TanStackQueryDevtools,
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
