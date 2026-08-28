# QA Technical Exercise

This repository contains the deliverables for the 5 tasks defined in the provided technical exercise document.

## Deliverables

| Task | Deliverable | Location |
|---|---|---|
| 1 | Functional Test Plan | `task-1/test-plan.odt` |
| 1 | Detailed Test Cases | `task-1/test-cases.ods` |
| 2 | Performance & Security Assesment | `README.md` |
| 3 | API Test Strategy | `README.md` |
| 3 | Postman Collection | `task-3/` |
| 4 | Playwright Test Review | `README.md` |
| 4 | Task Tests | `task-4/` |
| 5 | Acceptance Criteria & Quality Metrics | `README.md` |

---

## Task 1 - Functional Testing

My approach was to break down the known functionality and requirements into bite-sized objectives, and base the rest of the plan and deliverables on that.
In this task I have utilized AI assistance to help me identify gaps in my objectives and consider any redundancies I may have introduced in the process.

[View the full test plan](`./task-1/test-plan.md`)

## Task 2 - Performance & Security Assesment

### Performance Testing

Performance testing would focus on both optimization workload complexity and concurrent usage.
Representative workloads would vary by dataset size, number of design parameters, objective count and where applicable, temporal resolution.

The following test types would be considered:

- Load testing: Multiple concurrent optimization operations under expected usage levels
- Stress testing: Increasing workload and concurrency beyond expected levels to identify capacity and failure thresholds
- Spike testing: Sudden increases and decreases in concurrent optimization requests
- Soak testing: Sustained optimization workloads to identify resource leaks and degradation over time
- Scalability testing: Increasing dataset complexity and concurrent operations to assess how system performance changes with workload
- Large input testing: Single operations using datasets and configurations near the expected maximum supported complexity

Key measurements would include response/execution time, throughput, concurrent operations, resource utilization, failed operations and degradation under increasing workload.

### Security Testing

Security testing would focus on the feature's user-controlled inputs, persisted data, optimization operations and access to resulting data.

The following areas would be assessed:

- Authentication and authorization: Verification that optimization data, configurations and results can only be accessed by appropriately authorized users
- Input validation: Tests of malformed, unexpected and malicious values across datasets, parameters, objectives and constraints
- Injection: Assess user-controlled inputs for injection vulnerabilities where values are subsequently processed by databases, commands, queries, expressions or other interpreters
- File upload security: Assessment of the validation and handling processes for datasets, including malformed, oversized and malicious files and filenames
- Data isolation: Verification that concurrent operations and persisted data cannot be accessed or modified across unauthorized user/session boundaries
- Resource exhaustion: Assessment of the application's capabilities for handling excessively large or computationally expensive requests
- Session security: Assessment of session expiration mechanism, unauthorized session reuse and access to persisted optimization data after changes to the authentication state

### Risk-based release decisions

| Risk | Release decision | Sign-off |
|---|---|---|
| Critical security vulnerability allowing unauthorized data access/remote code execution | Block release | Security lead & Product owner |
| Critical functional defect producing incorrect optimization results | Block release | QA Lead, Product owner & Scientific SME |
| High-severity data isolation defect | Block release | Security, QA & Product owner |
| Performance failure at agreed expected workload | Block release | QA, Engineering & Product owner |
| Performance degradation above expected workload | Conditonal with documentation | Engineering & Product owner |
| Medium-severity non-critical UI or functional defect | Conditional with documentation | Product owner |
| Minor defect with workaround | Can be shipped | Product owner |
| Known limitation caused by unspecified requirements | Explicit risk acceptance required  | Product owner + relevant SME |

## Task 3 - API review

### API testing strategy

Testing would be structured across unit, API, integration and contract laers, with each layer focused on the risks it can validate most efficiently.

Unit testing would cover the model calculation logic independently of the HTTP layer. The simulate method of the `Model` class contains deterministic calculations, and would therefore be well suited to unit tests, utilizing known inputs/expected outputs, as well as covering normal values and relevant numerical boundary conditions.

API testing would be responsible for validating the externally observable behaviour of the REST endpoint, including request validation, response structure, HTTP status code, input/output mapping and calculation results. The tests would treat the API as a black box. These tests would form the primary automated functional regression suite.

Integration testing would verify the interactions between the API and any external components (i.e. model services, persistence or other dependencies). These tests would not be a part of the API suite as they would be generally slower and more dependent on an appropriately configured test environment.

Contract testing would verify that the API conforms to its agreed request/response contract. This would cover the request and response shape, its data types and HTTP status codes.

The API and contract tests would run as part of a CI/CD pipeline for changes affecting the API specifically, while Unit tests would run on every relevant change as to provide rapid feedback to QA and developers.The API and contract tests would then be re-ran as a subsequent validation stage. Lastly, Integration tests would run against an appropriate test environment and would act as a release gate.
Any critical failures in unit, API or contract tests would block any promotion of the commit, whereas Integration tests would also block releases in cases where they validate critical production/business functionality, and have a hands-on assessment in cases where the coverage problems are environment-specific or non-critical for the product/business.

**Please note that the test cases were written using `Bruno`, a free Postman alternative. Without some modifications they will not immediately function in the latter.**

[View the test-cases](`./task-3/`)

## Task 4 - Web application automated testing

### Test overview summary

The test itself is not functioning, and lacking in appropriate file handling and validation approaches, as well as using brittle locators for identifying DOM elements.

- The locator for clicking the map button is incorrect
- The locator for the map loading button while technically functional, relies on ambiguous text matching and could theoretically target the wrong element
- The arbitrary timeouts only add to the execution time of the test without ensuring that the relevant page elements are both loaded and visible
- The file handling while functional on a base level, relies on the DOM structure to not change rather than explicitly targeting the desired element
- Furthermore, the handling implementation relies on the relevant file being present at the same level as the path that the execution takes place from, rather than pointing to a specific fixture-related path
- The test does not validate that the desired file was actually loaded by any means

### Review feedback

While the test conceptually covers the basic user flow for loading a map, it relies heavily on fixed delays and brittle DOM-based locators, which can make it unreliable and hard to maintain.
The test also does not verify that the map was actually loaded successfully, as the console message only indicates that the execution reached that point without providing a specific pass/fail condition.
Furthermore, one of the locators is non-functioning.
I would recommend using Playwright's built-in locator-based waiting and more scoped locators, alongside explicit assertions against the expected loaded map content.

## Task 5 - Stakeholder translation and release-confidence reporting

### Acceptance Criteria

AC-01 - Optimization completion time
Given a defined reference dataset and optimization configuration within the supported input limits, when the optimization is executed then it should produce a result within an agreed execution time threshold.

Proposed tolerance:

- Target: ≤X seconds for the defined baseline dataset/configuration
- Warning threshold: >X seconds but ≤Y seconds
- Failure: >Y seconds or no result

**Note:** Realistic thresholds would be extrapolated from representative production use cases

AC-02 - Solution quality
Given a reference dataset, objective configuration and externally validated reference solution, when the optimization completes then the resulting solution must satisfy the applicable objective and constraint acceptance criteria.

Proposed tolerance:

- Maximize and Minimize: Result within X% of the reference objective value, unless the scientific team defines a tighter domain-specific tolerance or the value has a hard constraint
- Keep Between: Result must remain within the configured bounds
- Any hard constraints must have zero violations

AC-03 - Repeatability
Given a fixed regression dataset and configuration, when the optimization is executed repeatedly then all solutions must remain within the accepted solution-quality tolerance.

Proposed tolerance:

- Objective/quality metric variation of ≤X% across repeated executions
- Any conjectural variation must not result in hard-constraint violations

AC-04 Validity of produced solutions
Given a valid optimization configuration and input dataset, when the optimization completes then the returned solution must contain valid values for all configured design parameters and satisfy all applicable constraints.

Proposed tolerance:

- 0 hard constraint violations
- 0 missing or invalid design parameter values
- All returned values must conform to their configured number formats and allowed ranges

### Quality Metrics

| Metric | Coverage | Reasoning |
|---|---|---|
| Constraint violation rate | Percentage of generated solutions violating hard constraints | A solution that violates its constraints is inherently invalid |
| Objective attainment rate | Percentage of runs that meet the defined acceptance criteria for their objectives | Lets us know whether the optimizer achieves what it was configured to do |
| Solution-quality drift | Change in quality metrics against validated reference datasets across releases | Detects degradation in the optimizer even when the application remains functionally operational |
| Completion time | Time required to reach an acceptable solution | Addresses the PM requirement for optmiziation speed |
| Result repeatability | Variation in solution quality across repeated runs with identical inputs | Ensures variability remains within an acceptable range |
| Optimization failure rate | Percentage of valid optimization requests that fail to produce a usable result | Allows for capturing failures that regular functional tests may miss at a scale |

These metrics focus on the speed and validity of the optimizer's output, rather than measuring general QA actrivity. While test metrics like test case pass rate or coverage percentage remain useful for monitoring the test process itself, they would not be considered good quality indicators for the feature itself.

## Release confidence summary

`The overall release confidence is Medium-High. Functional testing acheived 95% planned coverage, with all critical configuration, persistence and execution scenarios passing.
Optimization regression testing showed no hard-constraint violations across the reference datasetsand solution-quality drift remained below the agreed X% tolerance. P95 optimization comlpetion time increased by approximately Y% compared with the previous release, but remains below the agreed acceptance treshold. A single medium-severity defect remains open which affects non-critical UI validation and has documented workarounds. The defect does not affect optimization correctnes or result quality.
Based on the current evidence, I cautiously recommend release, subject to product and scientific stakeholder acceptance of the remaining defect and noted performance degradation.`

#Additional Notes
While I believe I covered the most important parts of the feature, normally I would include non-functional tests in the test plan.
Furthermore, in retrospect I would provide the text files in .md format
