# EpiLab frontend

Public-facing results site for EpiLab's neural epidemic-transmission estimator. It presents the frozen confirmation results, the matched SIR comparison, representative plots, and the study's limitations without requiring a Python runtime or database.

## Local development

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Run the complete pre-deployment check with:

```bash
npm run check
```

## Evidence snapshot

The committed files under `public/data` and `public/results` are a deployment-safe snapshot of the confirmed experiment. They make every page deterministic and keep Vercel builds independent of the Python repositories.

When this repository is beside the full EpiLab workspace, refresh the snapshot with:

```bash
npm run sync:data
```

Set `EPILAB_ROOT` first if the full workspace is elsewhere. The sync script rewrites machine-specific config paths before publishing the JSON.

## Vercel deployment

1. Create an empty `frontend` repository in the `EpiLabNN` GitHub organization.
2. Push this repository's `main` branch to it.
3. Import `EpiLabNN/frontend` in Vercel and keep the detected Next.js settings.
4. Enable GitHub integration so pull requests receive preview deployments and `main` deploys to production.

No environment variables, server functions, or custom build command are required.

## Stack

- Next.js App Router
- React and TypeScript
- Tailwind CSS build pipeline with project-specific CSS
- GitHub Actions for lint, type-check, and production-build verification
