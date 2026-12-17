# 01 — Division sites (hub and spoke on paths)

Source: the Gemini chat saved as `thinkmina/Think Mina Gambia.pdf`. We follow its hub-and-spoke plan with one change: every division lives on a path of `thinkmina.com`, never a subdomain. One codebase, one deploy and one SEO authority.

## Progress (2026-12-17)

- [x] Phase 1 — Foundation: division, office, leader, sector, cohort and capability data with query hooks; division accent tokens; ecosystem bar; shared footer with hours and phone lines; `/services/$slug` 301s to the division.
- [x] Phase 2 — Hub: hero, partners, division router cards, ecosystem chain with sectors, story and CEO, testimonials, CTA with the main phone line.
- [x] Phase 3 — Division template: `components/division/*` (hero, capability grid, steps, reasons, client grid, conversion block, desk phones, intake bar, showreel still).
- [x] Phases 4–7 — `/agency`, `/media`, `/academy`, `/talent`, each with its form.
- [x] Phase 8 — Forms go live: no backend; each form composes a WhatsApp or email message the visitor sends themselves (see Forms).
- [x] Phase 9 — SEO and launch prep: metadata, share images, icons, sitemap, robots, JSON-LD, Cloudflare Workers config. **Going live is the launch checklist below, run by someone with the Cloudflare and domain accounts.**

Answered 2026-12-17: forms send by **WhatsApp or email only** (Q2) and hosting is **Cloudflare Workers** (Q6). Still on defaults: clean look with division accents (Q1), a showreel still (Q3), "register interest" with no cohort dates (Q4), no `/contact` page (Q5).

## Brand colours (2026-12-17)

Taken from the companies' own material, not invented:

| Token            | Colour                                    | Source                                                                    |
| ---------------- | ----------------------------------------- | ------------------------------------------------------------------------- |
| Brand gold       | `#D2B13B`                                 | Old thinkmina.com homepage styles; matches the gold bird logo and favicon |
| Brand black      | `#111111` (text), `#0B0B0C` (dark heroes) | Old site's `#010001` near-black and the black logo background             |
| Gold ink         | `#7D6210`                                 | Darker gold for text and icons on white (gold itself is only 2:1)         |
| TMM blue (Media) | `#0B85D9`, ink `#0663A6`                  | Sampled from the TMM logo in the company reel                             |
| PR & Marketing   | gold                                      | It is the Think Mina gold brand ("Think Mina PR & Marketing Agency")      |
| Academy          | emerald `#108A65`                         | No published identity; supporting colour, **confirm with client**         |
| Talent           | terracotta `#C8553D`                      | No published identity; supporting colour, **confirm with client**         |

Neutrals are warm greys so they sit with the gold. Black text sits on gold fills (9.5:1). Every text pairing passes WCAG AA. Favicon, app icons and share images are redrawn in gold and black.

## Brand-lab adoption and audience pages (2026-12-17)

- **Fonts:** Roboto throughout (as on brand-lab-new.vercel.app); large headings in regular and light weights. Share images redrawn in Roboto.
- **Animation:** `components/common/reveal.tsx` fades content up 50px as it enters the viewport and back out as it leaves (brand-lab's ScrollReveal, in CSS). Off for reduced motion.
- **Map section** on the hub (`components/home/services-orbit.tsx`): Africa map (simplemaps, MIT) with The Gambia filled and a pulsing Bijilo pin, plus two counter-rotating rings of service badges (PR & Marketing + Media, Academy + Talent), coloured by division. Spins only while on screen; phones show dots on the rings and list the services as tags below.
- **Audience switch** (after norexgambia.com's Individual / Business switch): Talent and Academy each split into two pages, `/talent/employers` · `/talent/job-seekers` and `/academy/individuals` · `/academy/organisations`, with a sliding pill switch in the header (and at the top of the phone menu). `/talent` and `/academy` redirect to the first page.
- **Heroes:** every page hero is a full-bleed photo or the TMM reel with a transparent header that turns solid as the hero scrolls away.

## Assets from the old site (2026-12-17)

Pulled from the old WordPress site (thinkmina.com) and its media library, resized to WebP and never upscaled:

- **Hero video:** the TMM reel (YouTube `XskwRd-BaLI`, "TMM VIDEO NO WRITING") re-encoded to `public/video/tmm-reel-720.{webm,mp4}` (larger screens), `tmm-reel-360.mp4` (phones), plus a poster. It is the full-bleed hub hero and the Media showreel. It stays still for reduced motion and data-saver, and has a pause button. **Ask the client for the original master file** to replace this YouTube copy.
- **Photos:** CEO portrait, Agency/Academy/Talent hero photos, three case-study images (Wave, APS Money, Opticalia) and six TMM production stills, all under `public/images/`.
- **Facts:** the team page names the founder and CEO as **Fatima Jallow** (the Gemini chat said "Diallo", which was wrong) and Ismaila Sarr as co-founder and managing director. The homepage claims "15+ years" and "400+ professionals", now used as the story stats.
- **Not used:** theme demo stock (`events-*`, `portfolio-*`, `content-*`…) and generic stock photos.

**The old site is compromised.** Its media library has 2025 casino and trading spam uploads, and its footer carries hidden gambling links. Tell the client; it should be cleaned or taken down when the domain moves. The old site also has a real logo (gold bird, "Think Mina PR and Marketing"); the new site still uses a placeholder lightbulb mark until the client decides.

## Sitemap

```mermaid
flowchart TD
  Hub["/ — Think Mina Group hub"]
  Hub --> Agency["/agency — PR & Marketing"]
  Hub --> Media["/media — Think Mina Media (TMM)"]
  Hub --> Academy["/academy — Think Mina Academy"]
  Hub --> Talent["/talent — Talent, Recruitment & Staffing"]
  Hub --> Contact["/contact — group contact"]
  Old["/services/$slug (built 2026-12-17)"] -. 301 .-> Agency
  Old -. 301 .-> Media
  Old -. 301 .-> Talent
```

| Path                     | Buyer                               | Main action                | Second action       |
| ------------------------ | ----------------------------------- | -------------------------- | ------------------- |
| `/`                      | Everyone; routes them to a division | Explore our divisions      | Book a consultation |
| `/agency`                | CMOs, founders, market entrants     | Book a strategy session    | View campaign work  |
| `/media`                 | Brands, NGOs, event hosts           | Request a production quote | Watch the showreel  |
| `/academy/individuals`   | Graduates and individuals           | Reserve a seat             | See programmes      |
| `/academy/organisations` | Employers and institutions          | Request corporate training | See programmes      |
| `/talent/employers`      | HR managers                         | Request a shortlist        | See solutions       |
| `/talent/job-seekers`    | Job seekers                         | Send your CV               | How it works        |
| `/contact`               | Anyone not sure where to go         | Send an enquiry            | Call the office     |

Section anchors (`/agency#services`, `/talent#candidates`) stay as anchors inside each page, not extra routes, until a page outgrows one screen of navigation.

## What changes from the current build

The landing page shipped on 2026-12-17 has four service tiles (Marketing, Recruitment, Events & Media, Campaigns) linking to `/services/$slug`. The chart's four pillars are different, so:

- Tiles become the four **divisions**: Agency, Media, Academy, Talent. Each links to its path.
- "Campaigns & launches" stops being a service. The client list (Wave, APS Money, Opticalia, Smiling Coast Agro) moves into the hub's credibility section and the Agency track record.
- Corporate events move under **Agency** (planning, protocol, activations). Event _filming_ stays under **Media**.
- `/services/$slug` redirects (301) to the matching division, then the route and `components/service/` are deleted.
- Placeholders get real values from the chat: CEO **Fatima Jallow**, office in **Bijilo**, phones, `info.thinkmina@gmail.com`, opening hours. These come from an AI summary of public listings, so the client confirms them before launch.

## Shared building blocks

Every division page is built from the same parts so the five pages feel like one site:

| Part             | File                                       | Notes                                                                                                                                          |
| ---------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Ecosystem bar    | `components/layout/ecosystem-bar.tsx`      | Slim strip above the header: Group · Agency · Media · Academy · Talent. The active division is underlined in its accent.                       |
| Division header  | `components/layout/division-header.tsx`    | Wordmark plus a division pill, the division's own nav links and its main CTA. The hub keeps the current `site-header.tsx`.                     |
| Division hero    | `components/division/division-hero.tsx`    | Three layouts from the chart: centred (hub), split (agency, academy), dark full-bleed (media). Talent uses split plus a two-button intake bar. |
| Capability grid  | `components/division/capability-grid.tsx`  | The 2×2 tile grid from `ui-sample/2.jpg`, reused from the home services grid.                                                                  |
| Steps            | `components/division/steps-list.tsx`       | Agency's 3-step framework and Talent's 3 candidate steps.                                                                                      |
| Reasons          | `components/division/reasons-list.tsx`     | "Why produce with TMM" and "The Academy advantage".                                                                                            |
| Conversion block | `components/division/conversion-block.tsx` | Heading, body and the division's form.                                                                                                         |
| Forms            | `components/forms/*.tsx`                   | One per division (below). Built on one `form-field.tsx`.                                                                                       |
| Footer           | `components/layout/site-footer.tsx`        | One footer on all pages: Bijilo office, hours, every division's phone line, links to all divisions.                                            |

Divisions are layout routes so the ecosystem bar and division header wrap every page under them:

```
src/routes/
├── index.tsx              hub
├── contact.tsx
├── agency/route.tsx       division layout (header + outlet)
├── agency/index.tsx
├── media/route.tsx
├── media/index.tsx
├── academy/route.tsx
├── academy/index.tsx
├── talent/route.tsx
├── talent/index.tsx
└── services/$slug.tsx     redirect only, then removed
```

## Data domains

Each follows the five steps in CLAUDE.md (type → data → query hook → route → component).

| Domain       | Type                                                           | Data accessors                      | Used by                                               |
| ------------ | -------------------------------------------------------------- | ----------------------------------- | ----------------------------------------------------- |
| Divisions    | `Division` (slug, name, tagline, summary, accent, nav, phones) | `getDivisions`, `getDivisionBySlug` | Hub cards, ecosystem bar, footer, every division page |
| Capabilities | `Capability` (divisionSlug, title, body, visual)               | `getCapabilities(division)`         | Capability grid                                       |
| Clients      | `Client` (exists)                                              | `getClients`                        | Hub, Agency track record                              |
| Sectors      | `Sector`                                                       | `getSectors`                        | Hub credibility section                               |
| Leadership   | `Leader` (name, role, photo, quote)                            | `getLeaders`                        | Hub story section                                     |
| Cohorts      | `Cohort` (track, start date, format, seats)                    | `getCohorts`                        | Academy "Upcoming cohorts"                            |
| Office       | `Office` (address, hours, phones by desk, email)               | `getOffice`                         | Footer, contact page, JSON-LD                         |

Page copy (headlines, section intros, button labels) lives in `content/hub.ts`, `content/agency.ts`, `content/media.ts`, `content/academy.ts`, `content/talent.ts`.

## Forms

No backend. Each form has two submit buttons: **Send on WhatsApp** opens `wa.me/<desk number>` with the message pre-filled, and **Send by email** opens the visitor's mail app (`mailto:`) with subject and body pre-filled. The visitor reviews and presses send. `lib/inquiry-message.ts` composes the text; `components/forms/inquiry-form.tsx` handles both channels and shows a fallback with the direct number and email.

| Form                   | Page       | Subject                    | Desk           |
| ---------------------- | ---------- | -------------------------- | -------------- |
| Strategy proposal      | `/agency`  | Strategy proposal request  | General        |
| Production estimate    | `/media`   | Production quote request   | Media & events |
| Individual enrolment   | `/academy` | Academy enrolment          | General        |
| Corporate training     | `/academy` | Corporate training request | General        |
| Hiring request         | `/talent`  | Hiring request             | General        |
| CV for the talent pool | `/talent`  | CV for the talent pool     | General        |

Fields live in each division's content file. CVs cannot be attached by a link, so the CV form tells the visitor to attach it in WhatsApp or email before sending.

WhatsApp numbers per desk are set in `data/office.ts` (`whatsapp`): general `+220 712 4444`, media `+220 370 6711`. **The client must confirm both are WhatsApp accounts.**

Trade-off accepted: we cannot see how many people start a message but never press send. If that matters later, add a backend (server function + email) without changing the form fields.

## Phases

Each phase ends with `yarn typecheck`, `yarn lint`, mobile and desktop checks, and the client reviewing the copy.

### Phase 0 — Decisions (before code)

Settle the open questions below. Nothing else blocks on them except Phase 7.

### Phase 1 — Foundation

1. `Division`, `Office`, `Leader`, `Sector` types and data, with query hooks.
2. Real office details and CEO in data; drop the placeholders in `constants/site.ts` and `content/home.ts`.
3. Design tokens: add one accent and one tint per division to `styles.css` (see Visual identity).
4. Ecosystem bar and the shared footer with hours and every phone line.
5. `/services/$slug` → 301 to the division path.

Done when: every page shows real contact details and the ecosystem bar links to five paths (four may still be "coming soon" stubs).

### Phase 2 — Hub (`/`)

Rework the current landing page into the group hub, keeping the clean look:

1. Hero: the chart's group headline and the two CTAs.
2. Partners strip (unchanged).
3. **Division router**: the 2×2 grid becomes four division cards (`01 / Think Mina PR & Marketing`…) with tagline, summary and "Enter …" link.
4. Ecosystem synergy: "Why organisations choose the Think Mina ecosystem", the four-step growth chain, and the sectors.
5. Leadership: Fatima Jallow's photo, role and a quote she approves.
6. Testimonials, CTA, footer.

### Phase 3 — Division template

Build the shared parts listed above against one page (Agency), so the next three pages are mostly content.

### Phase 4 — `/agency`

Hero (split) → What we do (PR, go-to-market, digital, events) → 3-step campaign framework → Track record (clients) → Strategy proposal form.

### Phase 5 — `/media`

Dark hero with a showreel loop and play control → Production capabilities (commercials, documentaries, live coverage, social content) → Why produce with TMM → Production estimate form plus the media desk phones. Needs the showreel file and poster image from the client; until then the hero uses a still.

### Phase 6 — `/academy`

Split hero with the next cohort date badge → Two pathways (individuals, employers) with their tracks → Upcoming cohorts list from `getCohorts` (empty state: "Next dates coming soon, register interest") → The Academy advantage → Enrolment form with Individual and Corporate tabs.

### Phase 7 — `/talent`

Hero with the "I'm hiring" / "I'm looking for work" intake bar → Employer solutions → For candidates (3 steps) → Split block: hiring request form and CV upload form.

### Phase 8 — Forms go live (done)

WhatsApp and email hand-off, as described under Forms. No spam protection is needed because nothing is submitted to us automatically.

### Phase 9 — SEO and launch

Done in code:

1. `seo()` title, description and share image for every route, all from content files. One title and one set of OG tags per page (checked in the built Worker).
2. `public/sitemap.xml` (the five pages) and `public/robots.txt` pointing at it. Update `lastmod` when pages change.
3. Schema.org graph from `lib/structured-data.ts`, rendered by `components/common/structured-data.tsx` as a plain body `<script>`: Organization with the four divisions as departments, and a ProfessionalService with the Bijilo address, phones and opening hours. Built from `data/office.ts`, so it updates with the footer.
4. Share images `public/og/{default,agency,media,academy,talent}.png` (1200×630), favicon (`.svg` + `.ico`), Apple touch icon, 192/512 icons, `site.webmanifest`.
5. Cloudflare Workers: `@cloudflare/vite-plugin` in `vite.config.ts`, `wrangler.jsonc` (worker `thinkmina-web`), `yarn deploy` script, `packageManager: yarn@1.22.22`, `package-lock.json` removed so builds always use yarn. `vite preview` runs the real Worker locally.

### Launch checklist (needs account access)

1. **Client sign-off** on everything in "Copy to check with the client", especially the WhatsApp numbers, and Fatima Jallow's photo and quote.
2. **Domain.** The PDF lists thinkmina.com as Think Mina's _current_ website. Pointing the domain at this Worker replaces that site, so agree a switch-over date with the client and check nothing else (for example email) depends on the domain's DNS records before moving it.
3. **Deploy.** Either `npx wrangler login` then `yarn deploy`, or connect the repo in Cloudflare Workers Builds with build command `yarn build` and deploy command `npx wrangler deploy`.
4. **Custom domain.** Add `thinkmina.com` and `www.thinkmina.com` to the `thinkmina-web` Worker (Settings → Domains & Routes), with the zone on Cloudflare DNS. Add a redirect rule from `www` to the apex so the canonical URLs match.
5. **Search Console.** Verify `thinkmina.com` (DNS TXT record), submit `https://thinkmina.com/sitemap.xml`, and request indexing for the five pages.
6. **Google Business Profile.** The PDF shows two Bijilo listings with different hours and phones. Ask the client to merge them or mark one closed, and make sure the profile's website, hours and phones match the footer.
7. **Smoke test on a phone:** every page, the division bar, the WhatsApp and email buttons on each form, and a link shared in WhatsApp to check the share image shows.

## Visual identity

The chart proposes a dark navy parent brand with gold, Plus Jakarta Sans, 8px buttons and a different accent per division. The current build follows the user's direction instead: clean like `ui-sample/2.jpg`, white and cool-grey surfaces, Newsreader headings, pill buttons.

Recommendation: keep the current clean look as the shared 90%, and borrow only the chart's division accents as the 10% that tells pages apart (division pill, CTA colour, icon tints, active ecosystem-bar underline):

| Division  | Accent                              | Tint               |
| --------- | ----------------------------------- | ------------------ |
| Group hub | current brand green                 | current brand-soft |
| Agency    | `#E05A47` terracotta                | `#FDF2F0`          |
| Media     | `#0EA5E9` cyan, dark hero `#090D16` | `#F0F9FF`          |
| Academy   | `#108A65` emerald                   | `#ECFDF5`          |
| Talent    | `#2563EB` cobalt                    | `#EFF6FF`          |

Each division route sets `data-division="agency"` on its wrapper and the stylesheet remaps `--accent` and `--accent-soft` under that selector, so components only ever use `bg-accent`.

## Copy to check with the client

The chat's copy is a strong draft, but some lines make promises or claims the client must confirm:

- "Detailed production estimate within 24 hours" (Media form).
- Sectors "Telecommunications" and "International Development" (no client named for them).
- "Top-performing Academy graduates gain priority consideration" and the "Alumni Impact" nav link (needs real alumni).
- "Across West Africa" and "the sub-region" (current clients are all in The Gambia).
- Two Google Maps listings with different hours and phones; pick the one the client wants public.
- CEO name and every phone number and email.
- That `+220 712 4444` and `+220 370 6711` are WhatsApp accounts (forms send there).

## Open questions

1. **Visual identity**: keep the clean look with division accents (recommended), or adopt the chart's navy and gold system in full?
2. ~~**Form backend**~~: answered, WhatsApp and email only.
3. **Showreel**: does TMM have a showreel and photos we can use, and where are they hosted?
4. **Cohorts**: are there real upcoming Academy dates, or does the page launch with "register interest" only?
5. **Contact page**: a separate `/contact`, or only the footer and division forms?
6. ~~**Hosting**~~: answered, Cloudflare Workers.
