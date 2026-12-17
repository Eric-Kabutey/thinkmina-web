// The first build had /services/$slug pages; these now redirect to the matching page.
export const LEGACY_SERVICE_REDIRECTS: Record<string, string> = {
  'marketing-brand-strategy': '/agency',
  'campaigns-launches': '/agency',
  'events-media': '/media',
  'recruitment-staffing': '/talent/employers',
}
