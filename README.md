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

Netlify deploys are CLI-driven only. Do not connect the repository in the
Netlify UI.

### One-time setup

Link the local repository to the existing Netlify site:

```bash
npm install
npx netlify login
npx netlify link --id a50d89ff-333c-4172-b274-9dba5f5a98b8
```

Configure the GitHub repository after re-authenticating the GitHub CLI:

```bash
gh auth login -h github.com
gh variable set NETLIFY_SITE_ID --body "a50d89ff-333c-4172-b274-9dba5f5a98b8"
gh secret set NETLIFY_AUTH_TOKEN
```

`NETLIFY_AUTH_TOKEN` should be a personal access token created in Netlify user
settings. GitHub Actions reads that secret together with the
`NETLIFY_SITE_ID` repository variable for deploys.

### Manual deploys

Create a preview draft deploy:

```bash
npm run deploy:preview
```

Deploy the current build to production:

```bash
npm run deploy:prod
```

### CI/CD

GitHub Actions runs the normal CI checks on pushes to `main` and on pull
requests. When `NETLIFY_AUTH_TOKEN` and `NETLIFY_SITE_ID` are configured:

- pull requests from this repository create or update a Netlify preview deploy
  with alias `pr-<number>`
- pushes to `main` deploy the built `dist/` output to Netlify production
