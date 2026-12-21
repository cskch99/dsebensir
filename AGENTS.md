# DSE Ben Sir — website repo

Plain HTML/CSS/JS static site for <https://www.dsebensir.com>. GitHub repo `cskch99/dsebensir`, branch `main`.

## Deploy: push to production after every update

The site deploys automatically via GitHub Pages (`.github/workflows/static.yml`) on every push to `main`. So a change is only "done" once it is pushed and live:

1. Commit the changed files and `git push origin main`.
2. Confirm the "Deploy static content to Pages" workflow run finished successfully (GitHub Actions, about a minute), then check the live URL — e.g. `curl https://www.dsebensir.com/momentum/` — and diff it against the local file.
3. When you change a `js/…` or `css/…` file that a page references with a `?v=N` cache-buster, bump `N` in that reference so returning visitors refetch it (see `momentum/index.html`).

## Working in this repo

- Preview locally: `python3 -m http.server 8099` from the repo root, then open `http://127.0.0.1:8099/<page>.html`. Pages under folders (e.g. `momentum/`) are served at `/momentum/`.
- Interactive/canvas pages: verify with headless Chrome (playwright-core + the Chromium in `~/.cache/ms-playwright`), screenshot the animation and read the canvas text to confirm the physics readouts.
- Avoid committing unrelated LF↔CRLF line-ending churn.