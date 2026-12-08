# Performance testing with JMeter

A load test for a small shop API, run with **Apache JMeter in non-GUI mode** with an HTML dashboard.
The API in `app/` runs on your own machine, because load tests should only target systems you own or
have permission to test.

![JMeter dashboard](images/dashboard.png)

## User journey under test

Each virtual user repeats this journey, with a think time of 0.5–1.5 s between steps:

| Step | Request | Checks |
|---|---|---|
| 1 | `GET /api/products` | Status is 200; a random product ID is taken from the response (JSON extractor) |
| 2 | `GET /api/products/{id}` | Status is 200 |
| 3 | `POST /api/orders` with a random quantity of 1–3 | Status is 201 and the order is confirmed |

## Results

Three runs of 60 seconds each, with a 10-second ramp-up, on a Windows laptop (local run, 8 December 2026):

| Users | Requests | Errors | Average | 90th pct | 95th pct | 99th pct | Throughput |
|---|---|---|---|---|---|---|---|
| 5 | 261 | 0% | 65 ms | 128 ms | 142 ms | 166 ms | 4.4 req/s |
| 20 | 1,035 | 0% | 65 ms | 135 ms | 151 ms | 166 ms | 17.6 req/s |
| 50 | 2,568 | 0% | 65 ms | 137 ms | 153 ms | 166 ms | 43.4 req/s |

By request at 50 users: product list 67 ms, product details 48 ms and order 163 ms at the 95th percentile.

**How to read this:** throughput grows in line with the number of users, while response times stay flat
and no errors appear. So the API has spare capacity at 50 users. The next step would be a stress test that
keeps adding users until the 95th percentile or the error rate breaks the target, to find the real limit.
The raw statistics for each run are in [`sample-report/`](sample-report/).

## Run it

Needs Node.js and JMeter 5.6 or later (set `JMETER_HOME`, or put `jmeter` on your PATH).

```powershell
cd 04-performance-testing-jmeter
.\run-load-test.ps1 -Users 20 -Duration 60     # Windows
```

```bash
cd 04-performance-testing-jmeter
./run-load-test.sh 20 60                       # macOS / Linux
```

The script starts the API, waits until it answers, runs JMeter, builds the dashboard in
`report/<users>-users/index.html` and stops the API.

## Project structure

```
app/server.js                 Shop API used as the system under test (no dependencies)
jmeter/shop-load-test.jmx     Test plan: thread group, samplers, assertions, extractor, timer
run-load-test.ps1 / .sh       Start the API, run JMeter, build the dashboard
sample-report/                Statistics from the three runs above
```

## What this shows

- A realistic user journey with correlation (the product ID from step 1 is used in steps 2 and 3)
- Assertions on every request, so a fast error is never counted as a good result
- Load set from the command line (`-Jusers`, `-Jrampup`, `-Jduration`), so one plan serves every run
- Reading percentiles, throughput and error rate, and turning them into a clear conclusion

---

Rezwana Rashid · Deputy Manager, Quality Analyst · [LinkedIn](https://www.linkedin.com/in/rezwana-rashid/)
