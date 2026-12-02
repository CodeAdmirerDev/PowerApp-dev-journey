# Weekend Lab 4: Azure Function + Custom Connector + Resilient `Try / Catch` Flow

**Topic:** Topic 4 — Azure & Custom Integrations (Weekend Capstone Lab)  
**Estimated Time:** 4 Hours  
**Goal:** Wire your serverless **Azure Function** into a **Custom Connector** inside `EmployeeOnboardingHub`, and invoke it from a resilient **`Try / Catch / Finally`** Power Automate flow triggered by Dataverse.

---

## Lab Architecture Checklist

- [ ] **Azure Function (`GenerateITProfile`):** Live HTTP POST endpoint accepting `fullName` & `department` and returning `username`, `corporateEmail`, `adSecurityGroup`, and `defaultEquipment`
- [ ] **Custom Connector (`OBH IT Profile Connector`):** Created inside `EmployeeOnboardingHub` Solution, pointing to your Azure Function host, secured via **API Key** (`x-functions-key` header)
- [ ] **Resilient Flow (`OBH - Provision IT Profile`):**
  - Trigger: Dataverse `New Hire` (`Added or Modified`, `Select columns: obh_status`, `Trigger Condition: Status = Pre-boarding`)
  - **`Scope - Try`:** Calls your Custom Connector (`Secure Inputs/Outputs = ON`) → creates `Equipment Requests` in parallel (`Concurrency = 5`, using `Compose`, no `Set variable`!)
  - **`Scope - Catch`:** Runs on failure/timeout → filters `result('Scope_-_Try')` → logs error → ends with **`Terminate (Failed)`**
  - **`Scope - Finally`:** Runs regardless for completion logging

---

## End-to-End Verification Script (Test Both Paths!)

1. **Happy Path Test:**
   - Create a new `New Hire` (`"Jane Doe"`, Department: `Engineering`, Status: `Pre-boarding`).
   - Verify `OBH - Provision IT Profile` triggers, calls `GenerateITProfile` via your Custom Connector, and automatically creates `MacBook Pro`, `27-inch Monitor`, and `Security Badge` rows in `Equipment Requests`!
   - Check Flow Run History to verify **Secure Inputs/Outputs** hides your `x-functions-key`.
2. **Simulated Failure Test (`Catch` Verification):**
   - Temporarily pass an invalid URL or malformed input in `Scope - Try` (or disable the Azure Function key) and re-run.
   - Confirm `Scope - Catch` executes, extracts the exact HTTP error via `result('Scope_-_Try')`, and marks the overall flow run status as **Failed** (not Succeeded!).
   - Restore the working configuration afterward.

---

## Ready for Topic 5?
You now master **REST/OData, Resilient Flows, Custom Connectors, Azure Functions, Key Vault, and Service Bus**. Next up: **Topic 5 — ALM, Governance & Pro-Code** (Managed Solutions, `pac CLI`, Pipelines, GitHub Actions CI/CD, DLP, CoE Starter Kit, PCF, and SPFx).
