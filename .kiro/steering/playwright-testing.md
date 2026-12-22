---
inclusion: fileMatch
fileMatchPattern: "tests/**/*.ts"
---

# Playwright Testing Guidelines

Authority: `docs/test-strategy.md` first, then this file. The `playwright-best-practices` skill (`.kiro/skills/`) only adds detail.

## Test structure

- All test files go in `tests/` directory
- One test per file: `tests/<area>/<ID>-<slug>.spec.ts`, for example `tests/registration/PUB-001-register-user.spec.ts`
- `<area>` is the functional area of the test case file in `docs/test-cases/`
- `test.describe` is named after the functional area. The test title starts with the test case ID
- `tests/seed.spec.ts` is the seed test for the Playwright agents. Do not delete it
- Shared code layout:
  - `tests/fixtures/` custom fixtures (`test.extend`)
  - `tests/page-objects/` page objects, `tests/page-objects/components/` component objects
  - `tests/helpers/` stateless helpers and test data factories

## Tags

- Tag via the details object, not the title: `test('name', { tag: ['@smoke', '@critical'] }, ...)`
- Suite tags: `@smoke`, `@regression`
- Risk tags (Test Strategy section 7): `@critical`, `@high`
- Maximum 2-3 tags per test, always with the `@` prefix

## Locators

- Prefer `getByRole`, `getByLabel`, `getByText` over CSS selectors
- Never use XPath unless absolutely necessary
- Use `data-testid` attributes only as a fallback

## Assertions

- Use web-first assertions (`toBeVisible`, `toHaveText`)
- Avoid `waitForTimeout`. Use `waitForLoadState` or auto-waiting instead
- Never weaken an assertion or skip a test to make it pass

## Fixtures and page objects

- Import shared fixtures from `tests/fixtures/`
- Use `test.extend` for custom page objects
- Resources with setup and teardown are fixtures. Stateless utilities are helpers
- No API calls for setup or cleanup. Use the UI
- Arrange with fixtures, act through page objects, assert in the test. Page objects do not assert the behavior under test
- No test-file-local helpers or hard-coded payloads. Use fixtures and factories
- Never number test data by hand or reuse a fixed email when the value is not what the test is about
- Refactoring tests: keep test names. Compare `npx playwright test --list` before and after

## Isolation

- Tests must be independent and runnable in parallel, in any order
- Generate unique test data (for example unique emails) per test
