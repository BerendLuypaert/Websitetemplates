# Contributing to OpenStarter

Thanks for helping make professional websites more accessible. Contributions are welcome in code, templates, components, documentation and translations.

## Development

1. Fork the repository and create a focused branch.
2. Run the static server and inspect the editor at desktop and mobile widths.
3. Run `npm test` before opening a pull request.
4. Describe what changed, how it was tested and whether any license or accessibility decisions were made.

## Add a template

Add a data entry to the template registry in `app.js`, including a unique sector, style direction, palette, tagline and three useful services. Keep example businesses fictional and label any demonstration content. If the template needs custom rendering, document the decision in `docs/template-authoring.md` and add a smoke test.

## Add a component

Prefer semantic HTML, CSS custom properties, progressive enhancement and no external network dependency. Keep components keyboard accessible, visible in reduced-motion mode and usable from a 320px viewport.

## Translations

Add a locale object to the translations map in `app.js`. Keep keys stable, avoid embedding HTML in translations unless the existing key already supports it, and test the language selector.

## Assets and legal text

Only contribute assets with a license that permits redistribution. Record source and license in `THIRD_PARTY_LICENSES.md`. Do not add real businesses, customer reviews or personal data without permission.
