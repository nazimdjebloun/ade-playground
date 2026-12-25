# Todo Playground

A small todo app built with React and Vite. It is a sandbox for trying out
GitHub workflows in openAE: pull requests, reviews, issues, checks and
Actions runs.

## Run it

```sh
npm install
npm run dev      # http://localhost:5173
```

## Checks

```sh
npm test         # runs scripts/check.js with Node's assert
npm run build    # production build
```

## Project layout

- `src/todos.js` — todo logic (adding, toggling, sorting), no React needed
- `src/App.jsx` — the UI
- `scripts/check.js` — tiny test run using `node:assert`
- `.github/workflows/ci.yml` — runs `npm test` on pushes and pull requests
- `.github/workflows/manual.yml` — a manual workflow with inputs
