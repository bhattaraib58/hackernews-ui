import metadata from '../package.json' with { type: 'json' };

const { name, version } = metadata;
const appConfig = {
  devMode: import.meta.env.DEV,
  app: {
    name,
    version,
    port: Number(import.meta.env.VITE_PORT) || 5173
  },
  baseApiURI: import.meta.env.VITE_API_BASE_URL?.trim() || 'https://hacker-news.firebaseio.com/v0/'
};

export default appConfig;
