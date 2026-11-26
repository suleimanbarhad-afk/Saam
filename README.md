# Suleiman Personal Portfolio

A personal developer portfolio and technical blog for Suleiman Osman Dahir.
The project uses Next.js App Router, React, TypeScript, Tailwind CSS, Lucide
icons, Motion, and server-rendered MDX.

## Requirements

- Node.js 20 or newer
- npm

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Available scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm run test
npm run build
npm run start
```

## Environment variables

Copy `.env.example` to `.env.local` and set the public deployment URL:

```text
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

Do not place private credentials in `NEXT_PUBLIC_*` variables.

## Content

- Project data: `src/data/projects.ts`
- Skill data: `src/data/skills.ts`
- Article metadata: `src/data/articles.ts`
- MDX articles: `src/content/blog/*.mdx`

Project links and screenshots must be replaced only when verified repository
URLs, screenshots, live demonstrations, and project details are available.

## Architecture

```text
src/
  app/         Routes and route metadata
  components/  Shared and page-specific components
  content/     MDX article sources
  data/        Typed structured content
  lib/         Shared helpers and validation
public/
  documents/   Verified downloadable documents
  images/      Optimized project and profile images
```

## Resume and contact

The resume page does not provide a fake PDF. Place a verified CV at
`public/documents/suleiman-resume.pdf` and connect the download after review.

The contact form validates inputs and prepares a `mailto:` link. It does not
claim successful server delivery. Configure a real submission endpoint and spam
protection before changing it to server submission.

## Deployment

Deploy to Vercel by importing the repository. Set `NEXT_PUBLIC_SITE_URL` to the
production origin. Complete custom-domain setup before promoting canonical URLs
as production metadata.

The repository includes a GitHub Actions workflow that runs linting,
TypeScript checks, tests, and a production build on pushes and pull requests.

For Vercel:

1. Import the GitHub repository.
2. Confirm the framework preset is Next.js.
3. Set `NEXT_PUBLIC_SITE_URL` to the final production origin.
4. Deploy after the CI workflow passes.
5. Configure a custom domain only after DNS records and ownership are verified.
