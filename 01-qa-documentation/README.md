# QA documentation samples

Sample test documents that show how I plan, design, trace and report testing for a data-driven service.
The subject is a **fictional OCR service** that reads ID cards. All test data is synthetic and every
result is illustrative: no real product, company or personal data is used.

| Document | What it shows |
|---|---|
| [Test plan](docs/1-OCR-Test-Plan.pdf) | Scope, requirements, test approach, how accuracy is measured, test data, entry and exit criteria, defect severity, risks, schedule |
| [RTM and test cases](docs/2-OCR-RTM-and-Test-Cases.xlsx) | 8 requirements traced to 60 test cases, with steps, expected and actual results, status and linked defects |
| [Accuracy report](docs/3-OCR-Accuracy-Report.pdf) | One-page summary: accuracy by test area, field accuracy, issues to fix and a release recommendation |

![Accuracy report preview](images/accuracy-report.png)

## How the documents fit together

```
Test plan ──> Requirements (REQ-OCR-01 … 08)
                   │
                   ▼
RTM ──────> Test cases (TC-OCR-001 … 060) ──> Defects (DEF-01 … 08)
                                                   │
                                                   ▼
                                    Accuracy report and release recommendation
```

- Every requirement in the plan has test cases in the RTM, so coverage can be checked at a glance.
- Every failed test case links to a defect, and every defect links back to the test cases that found it.
- The **Summary** sheet in the workbook uses formulas over the Test Cases sheet, so totals update when a status changes.

## How accuracy is measured

- **Accuracy** = passed test cases ÷ test cases run × 100, per test area.
- **Field accuracy** = correct fields ÷ fields checked × 100 (name, date of birth, ID number).
- A front-image test passes only when all three fields match the ground truth exactly.
- **Wrong data without a warning always counts as a failure.** For a poor image, a retake prompt is an
  acceptable result; a confident wrong answer is not.

## Test design techniques used

- Equivalence partitioning: clear, blurred, glare, low-light and non-ID images
- Boundary values: blur radius steps, file size limit (5 MB), empty files
- Error guessing: hyphenated names, `0` vs `O` in ID numbers, two-line addresses
- Negative testing: mismatched front and back images, damaged files, missing API token
- Performance: 95th percentile response time at 1, 10 and 25 concurrent users

---

Rezwana Rashid · Deputy Manager, Quality Analyst · [LinkedIn](https://www.linkedin.com/in/rezwana-rashid/)
