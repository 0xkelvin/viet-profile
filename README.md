# Viet Mai — personal portfolio

A Next.js portfolio for Viet Mai, built around the headline **Solving my own problems.**

The source repository is public at https://github.com/0xkelvin/viet-profile, as authorized by Viet Mai.

GitHub Pages target: https://0xkelvin.github.io/viet-profile/ . Viet Mai approved public GitHub Pages publication on 14 December 2026. The GitHub Actions workflow builds and deploys pushes to `main` after Pages is enabled with **GitHub Actions** as the source in repository settings.

The separate ChatGPT Site remains owner-only: https://kelvin-viet-mai.kelvinx-mai.chatgpt.site . Public GitHub repository access and Pages publication do not change that Site’s audience. The intended custom domain is vietmq.com; it is not connected by this project.

## Work locally

Use Node.js 20.9 or newer and the checked-in npm lockfile.

```sh
npm ci
npx next dev
```

Open the local URL printed by Next.js. For the managed Sites preview, the empty `dev` script lets the preview service serve the static export instead.

## Build

```sh
npm run build
```

Next.js exports the production website to `out/`. Generated output, `.next/` and `node_modules/` are excluded from Git.

## Where to edit

- `app/ContactSection.js` and `app/contact.js`: personal contact section and shared contact details.
- `app/ProjectDetails.js` and `app/projectPitches.js`: six-part project pitches, proposed milestones and project-specific contact links.
- `app/ProjectOverview.js`: status groups, one-sentence project summaries and visual cards.
- `app/page.js`: profile copy, project stories and the work-in-progress chapter, project links and the expandable evidence-review notes.
- `app/globals.css`: responsive styles and original conceptual illustrations.
- `app/layout.js`: page metadata and indexing preferences.
- `public/robots.txt`: indexing preference for the review draft.
- `.openai/hosting.json`: the existing Site identity and static output directory.

The indexing preferences do not provide access control. The private Site audience is enforced by the hosting service.

## Ongoing review

Veea Rewind now uses the positioning “Connect Veea once. Give your preferred AI assistant a memory of your day.” The story separates Rewind’s selected screen-history evidence from the assistant-generated recap. Dot is the existing connection described by Viet Mai; Duet and Gemini are the expansion direction, with integration validation still required.

The project chapters are Veea English, Veea Rewind, Veea AI LLM Camera, Neo Control and UART Online, plus **AI-Native Embedded & Hardware Engineering**, clearly marked as work in progress. The private `/research/embedded-ai/` route contains a dated competitor map and proposed validation plan; its source note is `docs/embedded-ai-direction.md`. Source notes and verification boundaries are kept in the page's **Copy & evidence** section. Update those notes alongside factual copy changes. Keep prototypes, product direction and verified current behavior distinct.

After a meaningful website change, build the static export and review the affected page. Deployment currently uses the existing Sites project and its explicit private publishing flow. A GitHub commit alone does not deploy this Site. Preserve the existing Site ID and owner-only audience.

No social profile changes, posts, public launch or domain changes are part of this repository setup. We will continue reviewing and refining the website before a separate public-launch decision.

The project overview status split is confirmed by Viet Mai; see `docs/project-overview.md` for image provenance and status boundaries.

The project details follow the requested six-part pitch structure; `docs/project-pitches.md` records the content and contact boundaries. Market Size sections are deliberately blank.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` uses Node.js 22, `npm ci`, a Next.js static export, route/asset checks and GitHub’s Pages deployment actions. No personal token is required in the workflow. Repository **Settings → Pages → Build and deployment → Source** must be set to **GitHub Actions**.

To reproduce the public export locally:

```sh
NEXT_PUBLIC_BASE_PATH=/viet-profile NEXT_PUBLIC_SITE_AUDIENCE=public npm run build
NEXT_PUBLIC_BASE_PATH=/viet-profile NEXT_PUBLIC_SITE_AUDIENCE=public npm run verify:export
```

The base path is applied to Next.js assets, project images and research links. Public exports omit private-preview labels. Without those environment variables, builds retain the root path and private-review wording used by the separate ChatGPT Site. The no-index metadata remains in place while portfolio content continues to be reviewed.

Personal contact details and the orchid-growing note are documented in `docs/personal-contact.md`. Orchid photographs will use Viet Mai’s own supplied images.
