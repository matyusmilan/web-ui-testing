---
name: playwright-best-practices
description: Use when writing, refactoring or debugging Playwright UI tests in this project - locators, assertions, page objects, fixtures, test data, tags, config, flaky tests, mobile/responsive viewports, basic accessibility (axe-core), forms, GitHub Actions, parallel execution and reporting.
license: MIT
metadata:
  source: https://github.com/currents-dev/playwright-best-practices-skill
  source-commit: 0b75b58
  author: currents.dev
  note: Trimmed local copy. Reference files are unmodified upstream copies.
---
# Playwright Best Practices (project subset)

## Precedence

1. `docs/test-strategy.md` and `.kiro/steering/` rules are authoritative.
2. This skill only adds detail. If a reference conflicts with them, follow the strategy and steering.
3. Reference files are unmodified upstream copies. Links inside them to files that are not included here (for example `api-testing.md`, `global-setup.md`) must be ignored.

## Project exclusions (do not apply, even if a reference shows it)

- No API testing, no API-based setup or cleanup (`request.post('/api/...')`). Use the UI.
- No database access, Prisma, `execSync` or Docker setup examples.
- No `webServer` config. The target is the external site `https://automationexercise.com/`.
- No mocking of application behavior. Blocking third-party ad requests is a separate topic and is not covered here.
- Do not weaken assertions, skip tests or raise timeouts to get a pass. Retries are for diagnosis only.
- Ignore "Only proceed when all tests pass" style advice. Failures are investigated first and classified (application, automation, environment, data, flaky).
- Fixture and test data examples must still produce unique data per test (parallel safe).
- Playwright config is not copied from the examples. Follow the CI plan in the Test Strategy (section 18).

## Not included yet

`visual-regression` and `console-errors` are intentionally left out for now (tracked in a GitHub issue).

## Which reference to read

Read only the file that matches the current activity.

| Activity | Reference |
| --- | --- |
| Choosing locators, fixing selectors | `core/locators.md` |
| Assertions, waiting, timeouts | `core/assertions-waiting.md` |
| Test file and folder structure | `core/test-suite-structure.md` |
| Page objects and component objects | `core/page-object-model.md` |
| Page object vs fixture vs helper | `architecture/pom-vs-fixtures.md` |
| Fixtures, hooks, worker isolation | `core/fixtures-hooks.md` |
| Test data factories, data-driven tests | `core/test-data.md` |
| Tags (`@smoke`, `@regression`, `@critical`), `--grep` | `core/test-tags.md` |
| skip, fixme, slow, test steps | `core/annotations.md` |
| `playwright.config.ts` | `core/configuration.md` |
| Browser projects, project dependencies | `core/projects-dependencies.md` |
| Flaky tests, isolation, burn-in | `debugging/flaky-tests.md` |
| Failures, trace viewer, debugging | `debugging/debugging.md` |
| Viewports, device emulation, touch | `advanced/mobile-testing.md` |
| Accessibility checks (axe-core, keyboard, ARIA) | `testing-patterns/accessibility.md` |
| Forms and validation | `testing-patterns/forms-validation.md` |
| GitHub Actions workflows | `infrastructure-ci-cd/github-actions.md` |
| Workers, sharding | `infrastructure-ci-cd/parallel-sharding.md` |
| Reporters, traces, artifacts | `infrastructure-ci-cd/reporting.md` |
