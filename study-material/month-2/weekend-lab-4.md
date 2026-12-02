# Weekend Lab 4: Custom Connector / Azure Function + Resilient Try/Catch Flow

**Track:** Month 2 · Module 4: Azure & Custom Integrations (Days 31–40)  
**Estimated Time:** 4 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Build a Custom Connector (wrapping an Azure Function or external REST API) and invoke it from a resilient, Try/Catch/Finally Power Automate flow triggered by Dataverse.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> You now combine low-code orchestration with pro-code serverless compute and enterprise error handling.

## 2. Hands-On Practice Task (4 Hours)

1. Finalize your HTTP Azure Function (or mock REST endpoint) that generates standardized IT account metadata for a New Hire.
2. Wrap it in a Custom Connector inside your 'EmployeeOnboardingHub' solution.
3. Build a Power Automate flow 'Provision New Hire IT Profile' triggered when a New Hire moves to 'Pre-boarding' (using Trigger Conditions).
4. Wrap the Custom Connector call and Dataverse update inside `Scope - Try`, add `Scope - Catch` with `result('Scope_-_Try')` logging + `Terminate (Failed)`, and `Scope - Finally`.
5. Test both a happy path (HTTP 200) and a simulated failure (invalid URL/input) to verify Catch logs the error and marks the run Failed.

## 3. Senior Interview Q&A (15 mins)

**Question:** Walk me through how your flow handles a transient 503 error vs. a permanent 400 error from your Custom Connector.

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

The action's Retry Policy automatically handles transient 503/429 errors with exponential backoff. If retries exhaust or a 400 Bad Request occurs, `Scope - Try` fails, `Scope - Catch` extracts the exact HTTP status and body via `result()`, logs it for IT/HR ops, and terminates the flow as Failed.

</details>

## 4. Quick Self-Check

- **Does your flow use Trigger Conditions to avoid unnecessary runs?**  
  *Answer:* Check the trigger settings.
- **Does a simulated failure route into Catch and end with status Failed?**  
  *Answer:* Verify in Flow Run History.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
