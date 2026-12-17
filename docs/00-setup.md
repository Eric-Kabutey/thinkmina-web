# 00 — Setup

Plans live in `docs/`, numbered in the order they're decided (`01-auth.md`, `02-checkout.md`…). Write the plan before the code for anything bigger than a feature. Keep each one short and specific.

## Goal

The website for Think Mina Ltd., a PR, marketing, media, training and recruitment group in Bijilo, The Gambia. One hub page routes visitors to four division pages, each with its own enquiry form.

## Done so far

- [x] Project scaffolded with TanStack Start and yarn
- [x] Folder structure, `#/` alias, lint, format and typecheck scripts (cleanstart)
- [x] Brand tokens and fonts (clean look from `ui-sample/2.jpg`)
- [x] Landing page: hero, partners, services grid, story and CEO, testimonials, CTA, footer
- [x] `/services/$slug` pages, now 301 redirects to the division paths
- [x] Division sites, phases 1–8: see `01-division-sites.md`
- [x] Phase 9: SEO and launch prep (go-live checklist in `01-division-sites.md`)

## Decisions

| Decision                                                                        | Why                                                                                                 |
| ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Divisions on paths (`/agency`, `/media`, `/academy`, `/talent`), not subdomains | One codebase and deploy; every division adds to one domain's SEO                                    |
| Clean look from `ui-sample/2.jpg`                                               | The user's direction for the whole site                                                             |
| Forms send by WhatsApp or email, no backend                                     | User's choice; nothing to host or secure, and WhatsApp is how most Gambian clients reach businesses |
| Host on Cloudflare Workers                                                      | Same as the other sites; custom domain through Cloudflare DNS                                       |

## Open questions

- See the open questions in `01-division-sites.md`.
