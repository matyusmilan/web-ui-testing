# Web UI Testing: Project Steering

UI-only Playwright test automation for https://automationexercise.com/. Authority: `docs/test-strategy.md`.

## Location

- Working root: `/home/milan/kiro/web_UI_testing/`
- GitHub: `git@github.com:matyusmilan/web-ui-testing.git` (public, `matyusmilan`), SSH auth
- Branch: `main`. Backlog: GitHub issues (label `priority: low` for later work)

## Language

- Everything in the repository is English: docs, code, comments, identifiers, test names, commit messages, workflow files.
- Chat replies stay Hungarian unless asked otherwise.
- Planned: a CI step that fails on Hungarian accented letters in tracked files.

## Stack

| Component | Version |
|---|---|
| Node.js (via nvm) | 26.15.1 LTS |
| npm | 11.21.3 |
| @playwright/test | 1.66.1 |
| @axe-core/playwright | 4.14.1 |
| TypeScript | 6.0.3 |
| ESLint, typescript-eslint | 10.17.0, 8.77.0 |
| Prettier | 3.10.3 |

Dependencies are pinned exactly. Avoid extra dependencies and explain each new one. In bash tool calls load nvm first: `. ~/.nvm/nvm.sh`.

## Structure (planned)

```
tests/            seed.spec.ts, <area>/<ID>-<slug>.spec.ts (one test per file)
  fixtures/       custom fixtures
  page-objects/   page objects, components/
  helpers/        stateless helpers, data factories
docs/             test-strategy.md, test-cases/, test-plan.md, test-coverage.md, risk-assessment.md
.kiro/            steering, skills, agents
.github/          workflows, dependabot.yml
```

## Commands

Use only scripts defined in `package.json`.

```bash
npm ci                      # install from the lockfile
npx playwright install      # browsers (CI: add --with-deps)
npm test                    # all tests, all browser projects
npm run test:smoke          # Chromium, @smoke
npx playwright test <file> --project=chromium   # one file while iterating
npm run typecheck && npm run lint && npm run format:check
npm run format              # write Prettier formatting
```

## Git workflow

- Conventional commits: `feat:`, `fix:`, `test:`, `docs:`, `chore:`, `ci:`, `refactor:`, `style:`. Small, logical commits. Never `--no-verify`.
- Commit and push only after the user approves. Agents never commit or push.
- CI exists. Every change goes on a feature branch (`<type>/<slug>`, for example `ci/pages-report`) and into `main` through a pull request. `main` must always be working. Do not push to `main` directly.
- Merge pull requests with **rebase** (linear history, commits stay separate): `gh pr merge <n> --rebase --delete-branch`. Never squash or create merge commits. Merge only after the checks are green and the user approves.
- After a merge: switch to `main`, `git pull --ff-only`, `git fetch --prune`.
- Never delete existing data or files without asking.

## Dependencies

- Never edit `package-lock.json` by hand.
- Fix a vulnerable dependency by updating it, not by ignoring the finding (`npm audit` in CI).
- Dependabot weekly for `npm` and `github-actions`.

## CI layout

- Every job starts with checkout and one shared setup (composite action). Do not repeat setup steps.
- Every test job uploads its report and traces as artifacts. Set retention days.
- Lint, type check and tests run as separate jobs. CI never needs Kiro, MCP or AI credentials (Strategy 9.6).
- A new test must be safe to run in parallel.
- `ci.yml` (PR and `main`): typecheck, lint, format check, Chromium tests. `cross-browser.yml` (`main`, nightly, manual): Chromium, Firefox and WebKit with blob reports, merged into one HTML report. The merged report is published to GitHub Pages from `main` only: https://matyusmilan.github.io/web-ui-testing/. PR reports stay artifacts.
- Pin actions to commit SHAs with a version comment. Dependabot updates them.

## Documentation

- Update docs together with the change that makes them stale: strategy, test cases, coverage, risks.
- Known limits and application defects go to `docs/` or GitHub issues, not into code comments.
- Where a new test goes: the lowest scope that can fail for the right reason.

## Known problems

| Problem | Solution |
|---|---|
| (none yet) | |
