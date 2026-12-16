# Checkout QA: BDD Test Framework

End-to-end tests for a retail checkout flow, written as plain-English Gherkin scenarios and automated with Playwright and TypeScript. The system under test is [Sauce Demo](https://www.saucedemo.com), a public practice store.

Built by Aniq Shamsuddin.

## What it covers

| Area | Scenarios |
| --- | --- |
| Login | Valid sign-in, locked-out user, wrong password, missing username |
| Checkout | Full purchase with confirmation, 8% tax and totals for several baskets, required postal code |

## Tech stack

- **Cucumber** runs `.feature` files written in Gherkin (Given / When / Then)
- **Playwright** drives the browser and provides auto-waiting assertions
- **TypeScript** with strict type checking; **tsx** loads TypeScript at runtime
- **Page Object Model** keeps locators in one place per page
- **GitHub Actions** runs type checks and the full suite on every push

## Project structure

```
features/            Gherkin scenarios (the "what")
src/steps/           Step definitions that connect Gherkin to code
src/pages/           Page objects: locators and actions per page
src/support/world.ts Per-scenario state (browser context and page)
src/support/hooks.ts Setup and teardown, screenshots on failure
cucumber.js          Runner config: paths, loader, reports
```

## Run it

```bash
npm install
npx playwright install chromium
npm test                # all scenarios, headless
npm run test:smoke      # only @smoke scenarios
npm run test:headed     # watch the browser
npm run test:watch      # watch the browser, slowed down
npm run typecheck       # TypeScript check
```

Reports are written to `reports/cucumber-report.html`. Failed scenarios include a full-page screenshot.

## Design decisions

- **Feature files describe behavior, not clicks.** Steps like "I check out as ..." hide form details so product owners can read and review scenarios.
- **A fresh browser context per scenario** keeps scenarios independent and safe to run in any order.
- **Locators prefer user-facing attributes and test IDs.** `data-test` is set as the test ID attribute in the hooks.
- **Expected totals are computed independently** (8% tax rounded to the cent) rather than copied from the screen.