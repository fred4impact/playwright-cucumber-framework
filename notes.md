project/
│
├── features/                # BDD scenarios (WHAT we test)
│   └── register.feature
│
├── step-definitions/        # Glue code (HOW we test)
│   └── register.steps.js
│
├── pages/                  # Page Object Model (UI actions)
│   └── register.page.js
│
├── fixtures/               # Test setup (browser, context)
│   └── world.js
│
├── support/                # Hooks (before/after)
│   └── hooks.js
│
├── .env                    # Config (URL, passwords)
├── cucumber.js             # Test runner config
└── package.json- npm install



- npx playwright install
- npm test
- mkdir -p reports/screenshots
# Generate and open report

```bash
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
```


HOW TO EXPLAIN THIS TO SOMEONE
🔹 features → “WHAT we test”

Written in business language

Anyone (QA, PM, BA) can read

🔹 step-definitions → “HOW we test”

Connects Gherkin → code

🔹 pages → “HOW UI behaves”

Reusable UI actions

Keeps tests clean

🔹 fixtures → “Test setup”

Browser, page, lifecycle

🔹 hooks → “Before/After logic”

Setup + cleanup + screenshots

# WHY register.page.js (IMPORTANT INTERVIEW QUESTION)
✅ We use:
register.page.js

- Benefits:
- Better readability
- Easy navigation in large projects
- Follows Page Object Model naming convention
- Scales when you have:
- login.page.js
- checkout.page.js
- cart.page.js

“We use Cucumber for readable scenarios, Page Object Model for reusable UI logic, and Playwright for browser automation.
Our tests are data-driven using Scenario Outline, and we validate both success and error cases in a scalable way.”


# Test Run 
``` bash 
# Run all Scenarios
npm test

# Run only scenarios with tag (Cucumber tag expression)
npx cucumber-js --config cucumber.js --tags "@auth"

# Run Multiple tags and 
npx cucumber-js --config cucumber.js --tags "@regression and @auth"

# Exclude tags 
npx cucumber-js --config cucumber.js --tags "not @auth"

# Run a specific tag and exclude another
npx cucumber-js --config cucumber.js --tags "@regression and not @auth"

# Check executio output
npx cucumber-js --config cucumber.js --tags "@auth" --format progress

# Generate an Allure HTML report:
npx allure generate allure-results --clean -o allure-report

# Open the HTML report:
open allure-report/index.html

# If you want to see more logs, run:
npx cucumber-js --config cucumber.js --tags "@auth" --format progress-bar