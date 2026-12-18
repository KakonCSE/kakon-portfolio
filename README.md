# kakon_ray(8)

Personal portfolio of Kakon Ray, DevOps Engineer III, written as a Unix manual page.

Next.js (App Router) and React, statically generated. Every route is prerendered at build
time; the only client JavaScript is the interactive shell (command line, keyboard shortcuts,
section tracking).

## Run

```sh
npm install
npm run dev          # http://localhost:3000
npm run build        # production build, also type-checks
npm run start        # serve the production build
npm run typecheck
```

Requires Node.js 20.9 or later (Next.js 16).

## Layout

```
src/
  app/
    page.tsx                  main manual page: kakon_ray(8)
    projects/[slug]/page.tsx  one page per case study: <slug>(7)
    layout.tsx                fonts, metadata, skip link
    globals.css               all styles (no CSS framework)
    sitemap.ts, robots.ts, icon.svg, not-found.tsx
  content/                    all site text lives here, as typed data
    site.ts                   identity, contact, section map
    expertise.ts              SKILLS: devops / networking / platform / sysadmin / automation
    projects.ts               case studies
    diagrams.ts               ASCII architecture sketches (public-safe)
    experience.ts             HISTORY
    certifications.ts         certifications and courses
    education.ts
    figlet.ts                 hero lettering
  components/
    man/                      server components that render man-page sections
    shell/                    client components: ManShell, CommandPalette, HelpDialog,
                              StatusLine, SideIndex
  fonts/                      self-hosted JetBrains Mono subsets (see fonts/README.md)
  lib/                        date helpers and the command registry
scripts/linkedin-certs.mjs    compare a LinkedIn export with certifications.ts
public/og.png                 social preview image (1200×630)
```

## Editing content

All text is in `src/content/`. Rules the content follows:

- Verified facts only. No invented employers, dates, metrics, credential IDs or links.
- Planned work is labelled as planned.
- No client or bank names, IP addresses, hostnames, internal domains, repository URLs or
  credentials. Architecture diagrams show generic patterns only.
- Vendor certifications (`kind: "certification"`) are kept apart from training-provider
  courses (`kind: "course"`).

### Certifications from LinkedIn

LinkedIn hides the certifications list from signed-out visitors, so it cannot be scraped. Use
the account data export instead (LinkedIn → Settings → Data privacy → Get a copy of your data).
It contains `Certifications.csv`. Then:

```sh
npm run certs:linkedin -- path/to/Certifications.csv
```

The script reports matches, differences and missing entries, and prints new entries as
TypeScript objects for review. It does not change any files.

## Interaction

| Key | Action |
| --- | --- |
| `/` or `:` | open the command line |
| `Ctrl`+`K` | open the command line (always on) |
| `j` / `k` | next / previous section |
| `g` / `G` | top / bottom |
| `?` | keyboard help |

Single-key shortcuts can be switched off in the help dialog (WCAG 2.1.4). Recent commands
are stored in the visitor's own browser (`localStorage`) and never leave it. The command line
only navigates. It does not execute anything or print simulated output.

## Deploy

The site builds with the default Vercel settings for Next.js. Set `NEXT_PUBLIC_SITE_URL` if
the production domain is not `https://kakonray.vercel.app`. The URL is used for canonical
links, the sitemap and Open Graph tags.

Pushing a non-production branch to the Vercel-connected repository creates a **preview**
deployment. Production changes only when the production branch changes.
