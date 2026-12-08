# Zorrito release site

The public download and demo page for Zorrito 2.0.1. The desktop installers and SHA-256 manifest are attached to the GitHub Release.

## Development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
npm run build
```

The build produces a static site in `out/`. GitHub Actions deploys that directory to GitHub Pages when `main` changes. Download links are tied to the version shown on the page.
