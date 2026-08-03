# Website

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

## Installation

```bash
npm install
```

**Note**: feel free to use the package manager of your choice.

## Local Development

```bash
npm run start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

## Build

```bash
npm run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Deployment

This site deploys automatically via GitHub Actions. Every push to `main`
triggers [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml),
which builds the site and publishes it to GitHub Pages using
`actions/deploy-pages` (Pages source is set to "GitHub Actions" in repo
settings).

There is no manual deploy step — do not push to a `gh-pages` branch or run
a local deploy command.
