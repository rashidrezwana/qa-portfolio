# UI automation with Playwright

[![UI tests](https://github.com/rashidrezwana/qa-portfolio/actions/workflows/ui-tests.yml/badge.svg)](https://github.com/rashidrezwana/qa-portfolio/actions/workflows/ui-tests.yml)

End-to-end tests for the **[TodoMVC demo app](https://demo.playwright.dev/todomvc/)**, written with
Playwright and the page object model. The same 17 tests run in desktop Chrome, desktop Firefox and a
mobile Chrome viewport (Pixel 7): **51 runs in total**. GitHub Actions runs them on every change
([workflow](../.github/workflows/ui-tests.yml)) and saves the HTML report.

![Playwright report](images/report.png)

## What is tested

| Area | Tests | Examples |
|---|---|---|
| Add items | 5 | Order is kept, spaces are trimmed, empty items are ignored, special and Bangla characters show as plain text |
| Complete and filter | 6 | Counter updates (including "1 item left"), Active and Completed filters, mark all, clear completed |
| Edit and delete | 4 | Edit with double click, empty edit deletes, Escape cancels, delete button |
| Persistence and navigation | 2 | Items and their state survive a reload; the filter is kept in the URL and works with Back |

Every test name follows the same pattern as a manual test case: `TC-UI-001 Verify that …`.

## How the code is organised

```
pages/TodoPage.js     Page object: every selector and user action in one place
tests/todo.spec.js    Test cases, grouped by feature
playwright.config.js  Browsers, base URL, retries, screenshots and traces
```

- **Page object model:** tests call `todo.add()`, `todo.complete()`, `todo.edit()`; if the UI changes, only
  `TodoPage.js` needs updating.
- **User-facing locators:** `getByRole`, `getByLabel`, `getByPlaceholder` and test IDs, which are more stable
  than CSS paths and also catch accessibility problems.
- **Independent tests:** each test opens a fresh page, so tests can run in parallel and in any order.
- **Evidence on failure:** a screenshot is saved for any failed test, and a trace is recorded on retry in CI.

## Run it

```bash
cd 03-ui-automation-playwright
npm ci
npx playwright install chromium firefox
npx playwright test          # all browsers
npx playwright test --headed --project=chromium
npx playwright show-report   # open the HTML report
```

---

Rezwana Rashid · Deputy Manager, Quality Analyst · [LinkedIn](https://www.linkedin.com/in/rezwana-rashid/)
