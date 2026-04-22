# AI Coding Hackathon

Minimal Vite + React + TypeScript setup for the hackathon project discovery app.

## Requirements

- Node.js 24 LTS or newer
- npm 11 or newer

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Test

```bash
npm run test
```

## Continuous Integration

GitHub Actions runs the project CI on pushes to `main` and on pull requests.
The workflow uses Node.js 24, restores the npm cache, installs dependencies
with `npm ci`, then runs linting, unit tests, type checks, and the production
build.

## Deploy

The app deploys to Netlify through the CLI only. Do not connect the GitHub
repository in the Netlify UI.

### CI/CD

GitHub Actions deploys:

- pull requests to a Netlify preview deploy
- pushes to `main` to the production site

The workflow expects:

- GitHub secret: `NETLIFY_AUTH_TOKEN`
- GitHub repository variable: `NETLIFY_SITE_ID`

### Local Auth And Manual Deploys

Authenticate the CLI once on your machine:

```bash
npx netlify login
```

Link the local repo to the existing Netlify site:

```bash
npx netlify link --id "$NETLIFY_SITE_ID"
```

Build and create a preview deploy manually:

```bash
npm run build
npx netlify deploy --dir=dist
```

Build and deploy to production manually:

```bash
npm run build
npx netlify deploy --dir=dist --prod
```
