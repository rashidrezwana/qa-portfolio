# API testing with Postman

[![API tests](https://github.com/rashidrezwana/qa-portfolio/actions/workflows/api-tests.yml/badge.svg)](https://github.com/rashidrezwana/qa-portfolio/actions/workflows/api-tests.yml)

Functional, negative and security tests for **[Restful Booker](https://restful-booker.herokuapp.com)**, a public
API built for practising API testing. The collection runs with the Postman CLI on every push and every
Monday through GitHub Actions ([workflow](../.github/workflows/api-tests.yml)), and saves an HTML and a JUnit report.

![Run report](images/report.png)

## What is tested

| Folder | Requests | What it checks |
|---|---|---|
| 01 Health check | 1 | The API is up and answers in time |
| 02 Create and read a booking | 4 | Create a booking, read it back, find it with a filter, list all bookings; JSON schema checks |
| 03 Negative and security | 7 | Unknown ID returns 404; update, partial update and delete without a token are refused (403) and leave the data unchanged; invalid payload; wrong `Accept` header |

**12 requests · 24 assertions.** Each run creates its own guest with a random name, so tests never depend on
data left over from another run. The booking ID is passed between requests with collection variables.

## Defects and observations

| ID | Request | Expected | Actual |
|---|---|---|---|
| DEF-API-01 | `POST /booking` with only `firstname` | `400 Bad Request` with a message naming the missing fields | `500 Internal Server Error` |
| DEF-API-02 | `GET /booking/{id}` with `Accept: text/plain` | `406 Not Acceptable` | `418 I'm a teapot` |

The tests for these two cases check that no booking is created and that no stack trace leaks, so the
suite stays green while the defects are documented here.

## Run it

**Postman app:** import the files in `collections/` and `environments/`, choose the `restful-booker`
environment and run the collection.

**Postman CLI** (from this folder):

```bash
cd 02-api-testing-postman
postman collection run collections/restful-booker.postman_collection.json \
  -e environments/restful-booker.postman_environment.json \
  --reporters cli,html,junit \
  --reporter-html-export reports/api-test-report.html \
  --reporter-junit-export reports/junit.xml
```

## Project structure

```
collections/    Postman collection (v2.1)
environments/   Environment with the base URL
reports/        HTML and JUnit reports from the last local run
images/         Report screenshot for this page
```

## What this shows

- Positive, negative and security test design for a REST API
- Assertions on status codes, response bodies, JSON schema and response time
- Chaining requests with variables, and test data that does not depend on earlier runs
- Clear defect reporting with expected and actual results
- Running API tests in CI with reports saved as build artefacts

---

Rezwana Rashid · Deputy Manager, Quality Analyst · [LinkedIn](https://www.linkedin.com/in/rezwana-rashid/)
