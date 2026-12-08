# OpenStarter architecture

OpenStarter has a static shell, a local-first editor and a small shared engine.

## Browser application

`index.html`, `style.css` and `app.js` form the public catalog and editor. The template registry currently contains 20 sector directions. The editor keeps the active project in browser `localStorage`; import/export uses a human-readable JSON project file. Nothing is sent to an OpenStarter server.

The ZIP exporter writes stored ZIP entries directly in the browser. The generated website contains only static HTML, CSS, local links and SEO files. It does not depend on OpenStarter after download.

## Shared engine and CLI

`packages/template-engine` contains the stable project schema, validation and a small static renderer. `packages/cli` uses the package to create a starting site from the command line. The package boundary intentionally avoids a framework so other frontends and tools can consume it.

## Extension points

- Add templates through the registry and document their visual/content decisions.
- Add editor fields by extending the project schema and migration path.
- Add components as semantic HTML/CSS patterns with no mandatory network dependency.
- Add locales through translation keys rather than copying page markup.

## Privacy and legal boundaries

The default app has no analytics, accounts, advertisements or non-essential cookies. Form delivery is not simulated. A future adapter must show the selected provider and a truthful delivery state. Legal copy is always editable example text, not legal advice.
