## Cursor Cloud specific instructions

This is a plain static site (HTML/CSS/JS) with zero build tools, no package manager, and no dependencies.

### Running the app

Serve the repository root with any static file server:

```
python3 -m http.server 8080 --directory /workspace
```

Then open `http://localhost:8080/` in a browser.

### Lint / Test / Build

- **Lint**: No linter is configured. The project has no `package.json` or config files for ESLint/Prettier.
- **Tests**: No automated test framework exists. Manual browser testing is required.
- **Build**: No build step. Files are served as-is.

### Key notes

- The app is entirely client-side; there is no backend, database, or API.
- Google Fonts are loaded from CDN — the app still works without internet but falls back to system fonts.
- The core logic is in `app.js` — the `translateToCow` function converts text to cow-language based on word length.
