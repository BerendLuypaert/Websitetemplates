# OpenStarter

**Build freely. Launch independently.**

OpenStarter is a free, independent, open-source website builder for self-employed people and small businesses. Choose a sector-focused template, edit it locally in your browser and download a static website you can host anywhere.

There are no accounts, subscriptions, required branding, tracking, paid APIs or platform lock-in. The project is MIT-licensed and intended for commercial use.

## What is included

- 20 sector-focused template directions, each with its own colour system, content and composition.
- A local-first visual editor with live preview, desktop/tablet/mobile views, undo/redo and localStorage persistence.
- JSON project save/import.
- Dependency-free ZIP export containing HTML, CSS, SEO files, README and MIT license text.
- Dutch, English and French UI translations.
- A documented template engine package and a small CLI for generating sites.
- Community documentation, issue forms and pull-request checks.

The demo contains clearly labelled example content. Replace all example business details and legal text before publishing. OpenStarter does not invent customer reviews, users, downloads or project activity.

## Run locally

No build step is required for the browser editor. Serve the repository over HTTP so ES modules work:

```bash
npx serve .
```

Or with Python:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## GitHub Pages

1. Push the repository to GitHub.
2. Open **Settings → Pages**.
3. Select **Deploy from a branch**.
4. Choose `main` and `/ (root)`, then save.

The public demo URL is normally `https://<owner>.github.io/openstarter/`.

## Packages and CLI

The reusable engine lives in [`packages/template-engine`](packages/template-engine). The CLI lives in [`packages/cli`](packages/cli). From the repository root:

```bash
npm install
npm test
npm run build:packages
node packages/cli/bin/openstarter.mjs init ./my-site --template 01-hairdresser
```

The package and CLI are prepared for npm publication. A real release should be published by a maintainer after reviewing the changelog and package metadata.

## Project map

```text
.
├── index.html                 # OpenStarter catalog and editor shell
├── app.js                    # catalog, editor, translations and ZIP export
├── style.css                 # OpenStarter UI and responsive styles
├── packages/template-engine  # reusable rendering/data helpers
├── packages/cli              # site generator CLI
├── docs                      # architecture and authoring documentation
├── tests                     # dependency-free smoke tests
└── .github                   # CI, issue forms and PR template
```

## Contributing

Read [`CONTRIBUTING.md`](CONTRIBUTING.md), [`docs/architecture.md`](docs/architecture.md) and [`docs/template-authoring.md`](docs/template-authoring.md). Good first issues are marked `good first issue` on GitHub when maintainers create them. GitHub Discussions and a public roadmap are recommended repository features; enable them in repository settings when the project is published.

## Scope and honesty

OpenStarter is designed to make professional static websites more accessible to people with limited budgets. It does not provide legal advice, guaranteed SEO results, email delivery or hosted accounts. Contact forms need a user-selected provider or a mailto fallback, and legal text must be reviewed for the real business.

## License

MIT. See [`LICENSE`](LICENSE).
