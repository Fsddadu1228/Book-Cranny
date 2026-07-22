# Book & Cranny

A static bookstore storefront designed for GitHub Pages.

## Project structure

- `index.html` and the other root HTML files are the website pages.
- `css/` contains shared and page-specific stylesheets.
- `js/site.js` contains behavior shared by every page.
- `js/pages/` contains page-specific JavaScript.
- `img/` contains all local images used by the storefront.

## Local preview

Open the folder in Visual Studio Code and use Live Server on `index.html`, or run:

```powershell
python -m http.server 8000
```

Then open `http://127.0.0.1:8000/`.

The shopping cart is stored in the browser using `localStorage`; no PHP or database server is required.

## Documentation

- [How Book & Cranny works](how-book-cranny-works.md)
- [Development plan](planning.md)
- [System architecture](system-architecture.md)
