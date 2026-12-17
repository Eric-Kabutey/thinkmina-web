// The first build had /services/$slug pages; these now redirect to the matching page.
export const LEGACY_SERVICE_REDIRECTS: Record<string, string> = {
  'marketing-brand-strategy': '/agency',
  'campaigns-launches': '/agency',
  'events-media': '/media',
  'recruitment-staffing': '/talent',
}

// Academy and Talent had a page per audience; each audience is now a section of one page.
export const LEGACY_AUDIENCE_REDIRECTS: Record<string, string> = {
  individuals: '/academy#individuals',
  organisations: '/academy#organisations',
  employers: '/talent#services',
  'job-seekers': '/talent#job-seekers',
}
