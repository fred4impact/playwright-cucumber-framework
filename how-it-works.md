# How It Works (Cucumber + Playwright + Page Objects)

This project runs Playwright browser automation using **Cucumber (BDD)** and a **Page Object Model (POM)**.

## 1) Where the scenarios live (Gherkin)

Feature files define *what* to test:
- `features/register.feature`

They contain scenarios written in Gherkin:
- `@tags` (currently `@regression` on the registration scenario)
- `Scenario` (this repo does not currently use `Scenario Outline`)
- `Given / When / Then` steps

Example (from `features/register.feature`):
- `Given user is on registration page`
- `When user submits registration with data`
  - this step loads the test row from `data/register.data.json`
- `Then registration result should be validated`

## 2) The Cucumber runner config

`cucumber.js` tells Cucumber:
- where feature files are (`paths: ['features/**/*.feature']`)
- which files to load before running scenarios (`require: [...]`)
- which formatter(s) to use (`progress` and `allure-cucumberjs/reporter`)
- retry / parallel behavior (`retry`, `parallel`)

In this project, Cucumber loads:
- step definitions: `step-definitions/**/*.js`
- hooks: `supports/**/*.js`
- world/setup: `fixtures/**/*.js`

## 3) World + hooks: starting and stopping Playwright

### Custom World (browser + page lifecycle)

`fixtures/world.js` defines a custom Cucumber "World":
- `require('dotenv').config()` loads `.env` values
- it requires `BASE_URL` (example: `http://localhost:8080`) to be set
- it uses Playwright to launch a browser (`chromium.launch`)
- it creates a browser context and a new page
- it attaches them to `this` (so steps can access `this.page`)

Key lifecycle methods:
- `async init()` starts `this.browser`, `this.context`, `this.page`
- `async close()` shuts down the browser

### Hooks (Before/After)

`supports/hooks.js` connects that lifecycle to Cucumber runs:
- `Before` runs first for each scenario and calls `await this.init()`
- `After` runs after each scenario
  - it then calls `await this.close()` to clean up the browser

## 4) Step definitions: turning Gherkin into code

Step definitions in `step-definitions/*.js` connect plain English steps to actual automation.

For example:
- `step-definitions/register.steps.js`

Each file exports step handlers that:
1. create the right Page Object (e.g. `new RegisterPage(this.page)`)
2. call methods on that page object (navigate, fill fields, click continue, verify result)

Important detail: step handlers share the same `this.page` created by the World/hook setup.

## 5) Page Objects: Playwright UI actions and assertions

Page Objects live in `pages/`.

Example:
- `pages/base.page.js` exports `BasePage` (generic Playwright helpers)
- `pages/register.page.js` exports `RegisterPage` (selectors + registration-specific actions)

That class:
- stores selectors in one place (CSS locators like `#input-firstname`)
- provides reusable methods:
- `navigate(url)` (from `BasePage`)
- `open()` (register URL navigation)
- `fillForm(data)`
- `acceptPrivacy()`
- `submit()` (click the Continue button)

Assertions use Playwright expectations inside `validations/register.validation.js` (e.g. `toHaveText(...)`).

## 6) Tag filtering and data driving

### Tags

Tags in feature files are filtered using Cucumber’s `--tags` expression.

### Data driving in this repo

This repo does not currently use `Scenario Outline`.

Instead, `step-definitions/register.steps.js` loads test data directly from:
- `data/register.data.json`

The current implementation uses the first row (`[0]`) inside the `When user submits registration with data` step.

### End-to-end flow (one scenario)

1. `npm test` runs `cucumber-js` using `cucumber.js`.
2. Cucumber loads `step-definitions/**/*.js`, `supports/**/*.js`, and `fixtures/**/*.js`, then finds the scenario in `features/register.feature`.
3. For the scenario tagged `@regression`, the `Before` hook calls `this.init()` in `fixtures/world.js`:
   it loads `.env`, checks `BASE_URL`, launches Chrome, and creates `this.page`.
4. `Given user is on registration page`:
   it creates `RegisterPage` and `RegisterValidation`, then calls `registerPage.open()` to navigate to `${BASE_URL}/index.php?route=account/register`.
5. `When user submits registration with data`:
   it reads `data/register.data.json[0]`, calls `registerPage.fillForm(data)`, optionally calls `registerPage.acceptPrivacy()`, then calls `registerPage.submit()` and stores the row in `this.testData`.
6. `Then registration result should be validated`:
   it calls `registerValidation.validate(this.testData.expected)` to assert either the success header or the error text.
7. The `After` hook calls `this.close()` in `fixtures/world.js` to shut down the browser.

## 7) Running the suite and viewing results

Before running, copy `.env.example` to `.env` and set at least `BASE_URL` (optionally `HEADLESS` and `CHROME_PATH`).

### Install Playwright browsers (required once)

```bash
npx playwright install
```

### Run all tests

Before running, make sure a server is running at `BASE_URL` and serving:
`/index.php?route=account/register` (otherwise you will get `ERR_CONNECTION_REFUSED`).

```bash
npm test
```

### Run only tagged tests

```bash
npx cucumber-js --config cucumber.js --tags "@regression"
```

### Generate and open Allure HTML report

This project writes test output to `allure-results/`.

```bash
npx allure generate allure-results --clean -o allure-report
open allure-report/index.html
```

## 8) Adding new pages, features, and data (tester handoff)

The framework is easiest to extend when you follow this separation:
- `features/` = add scenarios (WHAT)
- `step-definitions/` = connect steps to code (HOW)
- `pages/` = add reusable UI actions + assertions (UI logic)
- `fixtures/world.js` + `supports/hooks.js` = browser lifecycle (usually unchanged)

### A) Add a new Page Object (new UI page)
1. Create a new file in `pages/`, e.g. `login.page.js` or `checkout.page.js`.
2. Export a class (e.g. `module.exports = { LoginPage };`).
3. Put selectors as class fields (CSS/XPath locators) and implement methods like:
   - `navigate()`
   - `fillForm(...)`
   - `submit()`
   - `verifySuccess(...)` or `verifyError(...)`
4. Use Playwright assertions via `expect` and locators, same style as `pages/pageobjects.pages.js`.

Example method shape you should match:
- accept any scenario inputs as method params
- use `this.page` internally (passed from `new XXXPage(this.page)`)

### B) Add a new Feature (new scenarios)
1. Create a new `.feature` file under `features/`, e.g. `features/login.feature`.
2. Add tags at the top (optional but recommended), e.g. `@auth`.
3. Write scenarios in Gherkin:
   - `Scenario` for a single set of values
   - `Scenario Outline` + `Examples` table for multiple rows of test data
4. Reference your step text consistently (the text must match step definitions).

### C) Add (or update) step definitions
1. Create a step definition file in `step-definitions/`, e.g. `login.steps.js`.
2. Import the correct Page Object, e.g.:
   - `const { LoginPage } = require('../pages/login.page');`
3. Implement handlers for your Gherkin steps:
   - create `const page = new LoginPage(this.page);`
   - call `await page.navigate()` / `await page.fillForm(...)` / `await page.verify...()`

Important rules so it doesn’t break:
- Avoid duplicate step text across multiple files (Cucumber will fail with “ambiguous step definitions”).
- Make sure your steps use the correct page methods (if the page object doesn’t have a method, tests will fail).

### D) Add new data (JSON-driven pattern in this repo)

1. Add new rows to `data/register.data.json`.
2. Update `step-definitions/register.steps.js` to choose which row to run.
   - right now the implementation uses the first row (`[0]`)
3. Keep UI actions in `pages/` and assertions in `validations/` so steps remain readable.

### E) Decide how to verify results
In your Page Object, keep verification logic close to selectors:
- success: assert specific text/element state
- error: assert alert text and/or field-level errors

That keeps step definitions thin and makes it easier to update selectors later.

## 9) Quick checklist for adding tests

Before you hand off / merge:
- `pages/`: new file with selectors + methods
- `features/`: new feature with steps that match step definitions
- `step-definitions/`: new step file or updates, without ambiguous duplicates
- run:
  - `npm test`
  - or `npx cucumber-js --config cucumber.js --tags "@yourtag"`

If you want, tell me what kind of next page you’ll add (login, checkout, cart, etc.), and I can draft a ready-to-copy template for the new `pages/`, `features/`, and `step-definitions/` files.

# How to run the registration scenario

```bash
# Run only the regression-tagged scenario
npx cucumber-js --config cucumber.js --tags "@regression" --format progress-bar --format summary

# Or via npm script
npm run test:regression
```