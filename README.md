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

Open [localhost:8848](http://localhost:8848). Both `npm run dev` and `npm run start:dev` also launch Vite.

The public Hacker News API works with the defaults. To customize the API or port, copy `.env.example` to `.env`, set `VITE_API_BASE_URL` or `VITE_PORT`, and restart Vite. Values prefixed with `VITE_` are public.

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
