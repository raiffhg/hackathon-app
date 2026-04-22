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

The app is intended to deploy to Netlify. CI/CD and deployment automation are
tracked in `docs/TODO.md`.
