# FAKE News — React UI

This folder contains a small React + Material UI frontend for the `FAKE_news.py` generator.

Notes:
- This project intentionally does not use Vite. It uses `react-scripts` (Create React App tooling) so you can run `npm start`.
- The UI ports the subjects, actions and places from the original Python script and generates headlines client-side.

Setup (Windows / PowerShell):

```powershell
npm install
npm start
```

If you prefer to build a production bundle:

```powershell
npm run build
```

Files added:
- `package.json` — project manifest (react, MUI, react-scripts)
- `public/index.html` — static html
- `src/index.js`, `src/App.js` — app entry and main app
- `src/components/NewsCard.js` — headline display

Next steps (optional):
- Add tests and CI
- Extract lists to a JSON file or expose a small backend service that runs the original Python generator
