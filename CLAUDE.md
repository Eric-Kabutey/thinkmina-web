<!-- cleanstart -->

# CLAUDE.md — Think Mina

<Two sentences: what the product is and who it's for.> Core domains: <list>.

## 1. Stack

- **TanStack Start** on **Vite** and **React 19**, with server rendering
- **TanStack Router** with file-based routes in `src/routes/`
- **TanStack Query** for server state, wired into SSR
- **Tailwind CSS v4** with shadcn/ui primitives; every colour is a CSS variable
- **lucide-react** for icons, **clsx** + **tailwind-merge** via `cn()`
- **yarn**, always

## 2. Commands

| Task              | Command                |
| ----------------- | ---------------------- |
| Dev server        | `yarn dev`             |
| Build             | `yarn build`           |
| Types             | `yarn typecheck`       |
| Lint              | `yarn lint`            |
| Format            | `yarn format`          |
| Regenerate routes | `yarn generate-routes` |

Every change passes `typecheck`, `lint` and `format` before it is done.

## 3. File & code conventions (required)

- **Kebab-case, lowercase file names**: `menu-item-row.tsx`, `format-price.ts`, `http-client.ts`.
- **Domain suffixes on data hooks**: `menu.query.ts` for reads, `orders.mutation.ts` for writes.
- **One component per file.** Sub-components get their own file. Behavioural hooks are one per file (`use-scrolled.ts`).
- **Comments are two lines at most** and explain why, not what. Hooks and services get a short doc header with a one-line purpose and `@author`.
- **`#/` imports only** (`import { httpClient } from '#/lib/http-client'`). No relative paths that climb (`../`).
- **Nothing user-visible is hardcoded in a component.** Copy lives in `content/`, records in `data/`.
- Unused locals and parameters are type errors. Delete dead code; don't comment it out.

## 4. Folder structure

```
src/
├── routes/        file-based routes
├── components/
│   ├── common/    shared across screens (icon.tsx lives here)
│   ├── layout/    header, footer, app shell
│   ├── ui/        shadcn primitives
│   └── <page>/    page-specific components
├── content/       static page copy, typed
├── data/          dynamic records, typed, with accessor functions
├── hooks/
│   ├── queries/   reads, grouped by domain
│   └── mutations/ writes, grouped by domain
├── lib/           utils, errors, http-client, seo
├── stores/        client state slices
├── constants/     cache times, site identity, env, feature flags
├── integrations/  provider wiring
└── types/         domain models (index.ts is the single source of truth)
```

## 5. Providers & app wiring

- `integrations/tanstack-query/root-provider.tsx` creates the `QueryClient` in `getContext()`.
- `router.tsx` calls `setupRouterSsrQueryIntegration({ router, queryClient })`. This **already** wraps the app in `QueryClientProvider`. Never add a second one.
- `routes/__root.tsx` is the document shell: `<html>`, `<head>`, the site-wide SEO defaults, devtools and `<Scripts />`.
- Route loaders call `context.queryClient.ensureQueryData(...)` so pages server-render with data.

## 6. Data & content — the CMS-ready seam

- `types/index.ts` first: write the interfaces before building a page.
- `content/<page>.ts`: plain serialisable values only (no JSX, functions or imported components). Icons are string keys mapped in `components/common/icon.tsx`. Every record has a stable `id` or `slug`; ordered lists carry `order`.
- `data/<domain>.ts`: typed arrays with small accessors (`getOrders`, `getOrderBySlug`).
- Components **never** import from `data/`. They go through a hook in `hooks/queries/` or `hooks/mutations/`, which wraps the fetcher in `withErrorHandling`. Going live means changing the fetcher body to `httpClient`.

Every new domain follows the same five steps:

1. `types/index.ts` → `Order`, `OrdersContent`
2. `data/orders.ts` → `getOrders()`
3. `hooks/queries/orders.query.ts` → `orderKeys`, `ordersQueryOptions`, `useOrdersQuery` (wrap the fetcher in `withErrorHandling`)
4. `routes/orders.tsx` → `loader` + `head: () => seo(...)`
5. `components/orders/orders-list.tsx` → loading, empty and error states

## 7. Styling & design

- Brand tokens are CSS variables mapped onto shadcn names in the main stylesheet (`--primary`, `--muted`, `--border`…).
- Components use `bg-primary`, `text-muted-foreground`, `border-border`. **Never a hex value in a component.**
- Load fonts once and give them roles (display, body).
- Add primitives as needed: `yarn shadcn@latest add button dialog`.

## 8. SEO (required on every page)

Every route sets `head: () => seo({ title, description, path })` from `#/lib/seo`. Titles and descriptions come from `content/`.
Site-wide defaults live in `constants/site.ts`.

## 9. Skills

List the agent skills in `.claude/skills/` and when to use each one.

## 10. Authorship

Hooks and services carry a doc header:

```ts
/**
 * One-line purpose.
 * @author Joseph Nartey
 */
```

## 11. Definition of done

- [ ] `yarn typecheck` and `yarn lint` pass
- [ ] Renders correctly on mobile and desktop
- [ ] Kebab-case files, one component per file, comments ≤ 2 lines
- [ ] Data flows through a hook + `data/` accessor
- [ ] No hardcoded copy or data in components
- [ ] The page sets `seo()` metadata
- [ ] Loading, empty and error states handled
