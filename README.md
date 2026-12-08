# QA portfolio · Rezwana Rashid

[![API tests](https://github.com/rashidrezwana/qa-portfolio/actions/workflows/api-tests.yml/badge.svg)](https://github.com/rashidrezwana/qa-portfolio/actions/workflows/api-tests.yml)
[![UI tests](https://github.com/rashidrezwana/qa-portfolio/actions/workflows/ui-tests.yml/badge.svg)](https://github.com/rashidrezwana/qa-portfolio/actions/workflows/ui-tests.yml)

Deputy Manager, Quality Analyst with 9+ years in software testing and development across
microfinance, fintech and enterprise applications. I plan and run testing end to end, and I lead and
review the work of QA team members to keep documentation consistent and coverage complete.

This repository shows how I work across the full testing cycle: planning, test design, API testing, UI
automation, performance testing and reporting. Everything here uses **public practice applications,
a local demo app or synthetic data**. It contains no code, data or documents from any employer.

## What is inside

| Folder | Tools | What it shows |
|---|---|---|
| [01 QA documentation](01-qa-documentation/) | Excel, PDF | Test plan, RTM with 60 test cases, defect log and a one-page accuracy report for a fictional OCR service |
| [02 API testing](02-api-testing-postman/) | Postman, Postman CLI, GitHub Actions | 12 requests and 24 assertions: positive, negative and security tests, JSON schema checks, two documented defects |
| [03 UI automation](03-ui-automation-playwright/) | Playwright, JavaScript, GitHub Actions | 17 tests with the page object model, run in Chrome, Firefox and mobile Chrome (51 runs) |
| [04 Performance testing](04-performance-testing-jmeter/) | Apache JMeter, Node.js | Load test of a user journey at 5, 20 and 50 users, with percentiles, throughput and a written conclusion |

## How I approach testing

- **Start from risk.** Test first what would hurt users or the business most if it went wrong.
- **Trace everything.** Each requirement links to test cases, and each failed test case links to a defect.
- **Measure, do not guess.** Accuracy, percentiles and error rates, with the formula stated next to the number.
- **Wrong data is worse than no data.** A clear error message is a pass; a confident wrong answer is a failure.
- **Write for the reader.** Reports end with a plain recommendation that business and development teams can act on.

## Skills and tools

- **Testing:** test planning and strategy, test case design, requirements traceability, regression, UAT support
- **API and performance:** Postman, Postman CLI, Apache JMeter
- **Automation:** Playwright, Selenium, JavaScript, Python
- **Process:** defect lifecycle management, Jira, Git and GitHub Actions, Agile / Scrum
- **Leadership:** reviewing QA work, coaching team members, improving QA processes

## Run everything

```bash
# API tests (Postman CLI)
cd 02-api-testing-postman
postman collection run collections/restful-booker.postman_collection.json -e environments/restful-booker.postman_environment.json

# UI tests (Playwright)
cd ../03-ui-automation-playwright
npm ci && npx playwright install chromium firefox && npx playwright test

# Load test (JMeter, local API)
cd ../04-performance-testing-jmeter
./run-load-test.sh 20 60
```

## Contact

[LinkedIn](https://www.linkedin.com/in/rezwana-rashid/) · rashidrezwana1@gmail.com · Dhaka, Bangladesh
