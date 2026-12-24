# Quasar App (quasar-project)

## Install the dependencies

```bash
pnpm install
# or: yarn/npm/bun install
```

### Start the training API (JSON Server, http://localhost:3000)

Keep it running in a separate terminal: the students list is stored in `db.json`. Training login: `teacher` / `12345`.

```bash
npm run api
```

### Start the app in development mode (HMR, error reporting, etc.)

```bash
quasar dev
```

### Format & Lint the files

```bash
pnpm run lint
# or: yarn/npm/bun run lint
```

...or just check formatting & linting:

```bash
pnpm run lint:check
# or: yarn/npm/bun run lint:check
```

### Build the app for production

```bash
quasar build
```

The students API address is set at build time, `http://localhost:3000` by default:

```bash
API_URL=https://example.com/api quasar build
```

### Publish to GitHub Pages

Builds the app and pushes `dist/spa` to the `gh-pages` branch of the `origin` remote. Then choose this branch and the `/ (root)` folder in the repository settings (Settings → Pages).

```bash
npm run deploy
```

GitHub Pages only serves static files: without a reachable API the login page shows a connection error, and the pages that need no login keep working.

### Customize the configuration

See [Configuring quasar.config.js](https://v2.quasar.dev/quasar-cli-vite/quasar-config-file).
