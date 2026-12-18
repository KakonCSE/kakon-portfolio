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

## Deploy to Vercel

The site runs on Vercel as the project **`kakon-portfolio`**:

- **Production:** https://kakon-portfolio.vercel.app
- **Every push to `main`** builds the site and puts it live.
- **Every other branch or pull request** gets its own preview address and leaves production alone.

The older site at https://kakonray.vercel.app is a separate project in a different Vercel
account. Nothing in this section touches it.

### Settings this project needs

| Setting | Value |
| --- | --- |
| Framework Preset | Next.js (Vercel detects it) |
| Build Command, Output Directory, Install Command | leave at the defaults |
| Root Directory | `./` |
| Node.js Version | 20.x or later (Next.js 16 needs 20.9+) |
| Production Branch | `main` |
| Environment variable | `NEXT_PUBLIC_SITE_URL` = `https://kakon-portfolio.vercel.app` (Production) |

`NEXT_PUBLIC_SITE_URL` is the address the site uses for its canonical links, sitemap, robots.txt
and social-preview tags. If it is wrong, search engines and LinkedIn previews point somewhere
else. When it is not set, the default in `src/content/site.ts` is used. Environment variables
are read at build time, so a change only takes effect after the next deployment.

Before you deploy, make sure the site builds locally:

```sh
npm ci
npm run build
```

### Option A: Vercel dashboard (deploys on every push)

Do this once per project.

1. **Sign in to Vercel with GitHub.** Go to https://vercel.com and choose
   **Continue with GitHub**. If you already have an account, check that GitHub is listed under
   **Account Settings → Authentication → Login Connections**. Vercel uses that login to see your
   repositories.
2. **Give Vercel access to the repository.** Open https://github.com/apps/vercel, click
   **Configure**, choose the **KakonCSE** account, and under **Repository access** add
   `kakon-portfolio` (or allow all repositories). Click **Save**.
3. **Import the repository.** Go to https://vercel.com/new. Under **Import Git Repository**,
   find `kakon-portfolio` and click **Import**. If it is not listed, click
   **Adjust GitHub App Permissions** and repeat step 2.
4. **Configure the project** on the next screen:
   - **Project Name:** `kakon-portfolio`. The name becomes the address
     `<name>.vercel.app`. If the name is taken, choose another and use that address in the
     environment variable below.
   - **Framework Preset:** Next.js. Leave **Root Directory** and **Build and Output Settings**
     as they are.
   - **Environment Variables:** add `NEXT_PUBLIC_SITE_URL` with the value
     `https://kakon-portfolio.vercel.app`.
5. **Click Deploy.** The build takes about a minute. When it finishes, click
   **Continue to Dashboard** and then **Visit**.
6. **Check the deployment** as described in [Check a deployment](#check-a-deployment).

From now on, pushing to `main` deploys production. You do not need to come back to the
dashboard for routine changes.

### Option B: Vercel CLI

Use this to deploy from the terminal, or to set up the project without the import screen.
Run the commands from the repository root. If you do not install the CLI globally, put `npx`
in front of each `vercel` command.

```sh
npm i -g vercel

# 1. Sign in. The command prints a link; open it, check the code, and approve.
vercel login

# 2. Create the project (or reuse it) and link this folder to it.
vercel link --yes --project kakon-portfolio

# 3. Set the site address for production builds.
printf 'https://kakon-portfolio.vercel.app' | vercel env add NEXT_PUBLIC_SITE_URL production

# 4. Build on Vercel and put it live.
vercel deploy --prod

# 5. Optional: connect the GitHub repository so pushes deploy automatically.
#    Needs the GitHub access from Option A, steps 1 and 2.
vercel git connect https://github.com/KakonCSE/kakon-portfolio
```

Notes:

- `vercel link` writes `.vercel/project.json`, which identifies the project. It is git-ignored.
- `vercel link` may also create `.env.local` holding a `VERCEL_OIDC_TOKEN`. This site does not
  use it. The file is git-ignored; delete it if you do not need it, and never commit it.
- `vercel deploy` uploads the files in your working folder, **including uncommitted changes**.
  Deploy from a clean `git status` so that production matches what is on GitHub.

### Day-to-day workflow

| You want to | Do this |
| --- | --- |
| Publish a change | Commit it and `git push` to `main`. Vercel builds and publishes it. |
| Preview a change first | Push a branch or open a pull request. Vercel posts a preview address on the commit and pull request. |
| See what is deployed | `vercel ls`, or the project's **Deployments** tab |
| Read a build log | Open the deployment in the **Deployments** tab, or run `vercel inspect <deployment-url> --logs` |
| Change the site address | Update `NEXT_PUBLIC_SITE_URL` under **Settings → Environment Variables**, then redeploy |

### Check a deployment

```sh
SITE=https://kakon-portfolio.vercel.app

# Every page should return 200; an unknown page should return 404.
for p in / /projects/f5-edge-waf /sitemap.xml /robots.txt /og.png /no-such-page; do
  printf '%-24s %s\n' "$p" "$(curl -s -o /dev/null -w '%{http_code}' "$SITE$p")"
done

# The canonical link and the sitemap should use the production address.
curl -s "$SITE/" | grep -o '<link rel="canonical"[^>]*>'
curl -s "$SITE/sitemap.xml" | grep -o '<loc>[^<]*</loc>'

# Security headers from next.config.ts, plus HSTS from Vercel.
curl -sI "$SITE/" | grep -iE 'x-frame-options|x-content-type-options|referrer-policy|permissions-policy|strict-transport-security'
```

Then open the site in a browser and check the home page, one project page and the command
line (press `/`).

### Roll back

A rollback points production back at an earlier deployment straight away, without a rebuild.

- **Dashboard:** open **Deployments**, find the last good production deployment, open its
  **⋯** menu and choose **Instant Rollback**.
- **CLI:** `vercel rollback` returns to the previous production deployment.

Then fix the problem in git (for example with `git revert`) and push. After a rollback,
Vercel stops moving production to new deployments on its own. Once the fixed deployment has
built, promote it: its **⋯** menu → **Promote**, or `vercel promote <deployment-url>`.

### Custom domain (optional)

1. In the project, open **Settings → Domains**, add the domain and create the DNS records
   Vercel shows.
2. Change `NEXT_PUBLIC_SITE_URL` to the new address (for example `https://kakonray.dev`).
3. Redeploy so the canonical links, sitemap and social tags use the new domain.

### Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| `DEPLOYMENT_NOT_FOUND` at the `.vercel.app` address | The project has no successful production deployment, or it has a different address | Check the **Deployments** tab. If a build failed, open its log. If it succeeded, the address is under **Settings → Domains**. |
| The repository is missing from the import list | The Vercel GitHub app has no access to it | Option A, step 2 |
| `vercel git connect` fails with "make sure … you have access to the repository" | The Vercel GitHub app has no access, or Vercel's saved GitHub login has expired (GitHub answers "Bad credentials") | Check app access (Option A, step 2). Then reconnect GitHub under **Account Settings → Authentication → Login Connections** and run the command again. |
| No preview or production build after a push | The repository is not connected to the project | **Settings → Git** should show `KakonCSE/kakon-portfolio`. If not, connect it there or with `vercel git connect`. |
| Canonical links or the sitemap show the wrong address | `NEXT_PUBLIC_SITE_URL` is missing or wrong | Fix it under **Settings → Environment Variables** and redeploy |
| The build fails with a Node.js version error | The project is set to Node.js older than 20.9 | Set **Node.js Version** to 22.x or later in the project settings and redeploy |
| A changed environment variable has no effect | Variables are read at build time | Redeploy |

Turn on two-factor authentication for the Vercel account:
https://vercel.com/account/settings/authentication
