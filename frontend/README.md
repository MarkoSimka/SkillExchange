# SkillExchange — Profile Page

React + TypeScript + Tailwind rebuild of the static `SkillExchange` mentor
profile page, split into typed, reusable components instead of one long
HTML file.

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build
```

## Routing

The app uses `react-router-dom`. Routes are defined in `src/App.tsx`:

| Path                     | Renders                                              |
| ------------------------ | ----------------------------------------------------- |
| `/`                      | Redirects to `/profile/<default slug>`                |
| `/profile/:username`     | `ProfileRoute` looks up `username` against known profiles (`data/mockData.ts`) and renders `ProfilePage`, or a 404 if no profile matches |
| `*` (anything else)      | `NotFoundPage`                                        |

So the page built in the previous step is now reachable at a real URL, e.g.
`http://localhost:5173/profile/alex-chen`, and typing that URL directly into
the browser (not just navigating via links in-app) works too.

**Deploying to a static host:** client-side routes like `/profile/alex-chen`
only exist in the browser, not as real files on disk, so most static hosts
need a catch-all rewrite to `index.html` or they'll 404 on a direct link or
page refresh. `vite preview` (used above) already does this for local
testing; for production, add the equivalent for your host — e.g. Netlify's
`_redirects` file (`/* /index.html 200`) or Vercel's `rewrites` config.

## Structure

```
src/
  theme/
    tokens.ts            # single source of truth for colors, spacing, type scale
  types/
    index.ts              # shared domain types (Skill, Project, Review, ...)
  data/
    mockData.ts            # content that was previously hard-coded in the HTML;
                            #   also exports getProfileBySlug() for routing
  components/
    common/                # MaterialIcon, StarRating — used across sections
    layout/                 # TopNavBar (desktop), BottomNavBar (mobile)
    profile/                # ProfileHeader, AvailabilityCard, ExpertiseCard,
                             #   SkillChip, AchievementsCard
    projects/                # FeaturedProjectsSection, ProjectCard
    reviews/                  # RecentFeedbackSection, ReviewItem
  pages/
    ProfilePage.tsx           # takes a `profile` prop, composes the sections above
    ProfileRoute.tsx           # resolves :username -> profile data, or 404
    NotFoundPage.tsx            # shown for unknown routes/slugs
  App.tsx                        # BrowserRouter + route table
  main.tsx
tailwind.config.ts           # imports theme/tokens.ts into Tailwind's `theme.extend`
```

## Notes

- **Theme config**: `src/theme/tokens.ts` holds every color, font, spacing, and
  radius value. `tailwind.config.ts` imports it directly, so Tailwind
  utilities (`bg-primary`, `text-headline-lg`, etc.) and any raw TS usage stay
  in sync — change a value once and it propagates everywhere.
- **Data-driven markup**: components take typed props (`Skill[]`, `Project[]`,
  `Review[]`, ...) rather than embedding copy in JSX, so swapping the mock data
  in `data/mockData.ts` for an API response requires no component changes.
- **Fonts / icons**: Geist, Inter, and Material Symbols Outlined are loaded via
  the `<link>` tags in `index.html`, matching the original page.
- Verified with `tsc --noEmit`, `npm run build`, `oxlint`, and direct-URL hits
  (`curl`) against `vite preview` for `/`, `/profile/alex-chen`, an unknown
  slug, and an unknown path — all resolve correctly.
