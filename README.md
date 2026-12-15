# jpsam07.github.io

The portfolio site of Joaquin Paulo Samson, a Data Engineer who builds apps. It combines his data portfolio and developer portfolio in one page.

Live at <https://jpsam07.github.io/>.

## Run it

```sh
npm install
npm run dev
```

`npm run build` writes the site to `dist/`.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. In the repository settings, set **Pages > Build and deployment > Source** to **GitHub Actions**.

## Where things are

| Path | Holds |
|---|---|
| `src/content.js` | Every fact on the page: results, roles, apps, projects and skills |
| `src/App.jsx` | Page structure |
| `src/styles.css` | The visual system |
| `public/` | Fonts, favicon, resume PDF, `robots.txt` and `sitemap.xml` |
| `PRODUCT.md` | Who the site is for and what it may say |

## Credits

Fonts: Big Shoulders Display and Archivo, under the SIL Open Font License. Icons: Phosphor Icons, under the MIT licence. Built with Claude Code, reviewed and tested by Joaquin.
