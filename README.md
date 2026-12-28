<div align="center">
  <a href="https://github.com/bhattaraib58/hackernews-ui">
    <img width="128px" src="public/favicon.ico"/>
  </a>
  <br/>

# Hackernews UI

</div>

Hacker News UI uses React and TanStack Query. It is based on [react-app-starter](https://github.com/bhattaraib58/react-app-starter/tree/23fbefd).

The whole project uses custom css without using any CSS Library.

## Setup

### Clone the repository

```bash
# Clone with SSH
$ git clone git@github.com:bhattaraib58/hackernews-ui.git

# Or with HTTPS
$ git clone https://github.com/bhattaraib58/hackernews-ui.git
```

## Development

Use Node.js 24 or newer and npm. With nvm, run the following from the project directory.

```bash
nvm install
npm ci
npm start
```

Open the URL Vite prints. The default is [localhost:5173](http://localhost:5173), or [localhost:8848](http://localhost:8848) with the example environment. Both `npm run dev` and `npm run start:dev` also launch Vite.

The public Hacker News API works with the defaults. To customize the API or port, copy `.env.example` to `.env`, set `VITE_API_BASE_URL` or `VITE_PORT`, and restart Vite. Values prefixed with `VITE_` are public.

## Checks and releases

Run `npm run check` for formatting, ESLint, Vitest coverage and the production build. Run `npm run test:watch` during development. Vitest requires 80% coverage for lines, statements and functions, and 70% for branches.

Install Chromium once, then run the browser tests against a local production preview.

```bash
npx playwright install --only-shell chromium
npm run test:e2e
```

Playwright uses port 5199 by default. Set `PLAYWRIGHT_PORT` to change it. The tests intercept Hacker News requests so the feed stays consistent.

GitHub Actions runs both checks on pull requests and pushes to `master`. After checks pass, a merged pull request that increases the package version can publish a GitHub release. Manually running the workflow on `master` can also publish the current version. Dependabot checks npm packages and GitHub Actions weekly.

## Production preview

```bash
npm run build
npm run preview
```

Vite writes the production files to `build/`.

## Contributing

Read our [CONTRIBUTING GUIDE](CONTRIBUTING.md) to learn about our development process, how to propose bugs and improvements.

## License

Licensed under [The License](LICENSE).
