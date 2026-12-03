# Portfolio

- A push to `main` is a deploy: GitHub Actions builds and publishes to https://juu316.github.io/portfolio/. Any failing CI step skips the deploy silently.
- `.githooks/pre-push` runs CI's checks (lint, check, build, test). Never push with `--no-verify` without asking.
- After every push, run `gh run watch <id> --exit-status` and curl the live URL. Never say "deployed" before the run is green.
  (2026-12-03: an unformatted test file failed lint and the deploy was skipped without anyone noticing.)
