# Websitetemplates

Een eenvoudige statische website die rechtstreeks op GitHub Pages kan draaien.

## Lokaal bekijken

Open `index.html` in je browser, of start een lokale server:

```bash
python -m http.server 8000
```

Ga daarna naar <http://localhost:8000>.

## Publiceren met GitHub Pages

1. Commit en push de bestanden naar de `main` branch.
2. Open in GitHub **Settings → Pages**.
3. Kies bij **Build and deployment** voor **GitHub Actions**.
4. De workflow in `.github/workflows/pages.yml` publiceert de site automatisch.

Daarna vind je de site normaal op:

`https://berendluypaert.github.io/Websitetemplates/`

Pas de inhoud aan in `index.html` en de stijl in `style.css`.
