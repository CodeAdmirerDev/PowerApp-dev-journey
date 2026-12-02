# Day 33: Resilient Power Automate (`Try / Catch / Finally` Scopes)

**Topic:** Topic 4 — Azure & Custom Integrations (Week 7)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 32 completed

---

## 1. Concept Guide (From Scratch)

### Why Production Flows Need `Try / Catch / Finally`
In casual flows, if step 4 fails, the flow crashes silently. Nobody gets notified, and partial records are left half-created.

Senior Power Platform developers structure every enterprise flow using **3 `Scope` actions** + **Configure run after**:
1. **`Scope - Try`:** Contains your main business logic (Dataverse queries, HTTP calls, updates).
2. **`Scope - Catch`:** Click `... → Configure run after` → uncheck *is successful*, check **has failed**, **has timed out**, and **is skipped**.
   - Inside `Catch`, use the expression `result('Scope_-_Try')` to extract the exact failing action name and error JSON!
   - Log the error to a Teams Alerts channel or Dataverse Error Log table.
   - **End `Catch` with `Terminate` (Status: `Failed`)!**
3. **`Scope - Finally` (Optional):** Runs after `Catch` (`is successful` OR `is skipped`) for cleanup tasks.

> **Why `Terminate (Failed)` is Mandatory:** If `Catch` runs and succeeds, Power Automate marks the entire flow run as **"Succeeded"** unless you explicitly call `Terminate (Failed)`!

---

## 2. Common Beginner Mistakes to Avoid

1. **Forgetting `Terminate (Failed)` at the end of `Catch`:** Admin Center and CoE monitoring will show 100% "Succeeded" runs even when `Try` crashed!
2. **Not replacing spaces with underscores in `result('Scope_-_Try')`:** Power Automate expressions require underscores for spaces in action names.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Build a `Try / Catch / Finally` Flow Template
1. In **Employee Onboarding Hub**, create a Cloud Flow `OBH - Provision New Hire Tasks` (Trigger: Dataverse `When a row is added` on `New Hires`).
2. Add **`Scope - Try`**:
   - Inside `Try`, add Dataverse **Add a new row** to `Onboarding Tasks` (`"Complete HR Paperwork"`, linked to the triggering `New Hire`).
3. Add **`Scope - Catch`** below `Try`:
   - Open **Settings / Configure run after** → select `Scope - Try` → check **Has failed** and **Has timed out** (uncheck *Is successful*).
   - Inside `Catch`, add a **Filter array** (or **Compose**) with:
     ```text
     From: result('Scope_-_Try')
     Filter: @equals(item()?['status'], 'Failed')
     ```
   - Add **Post message in a chat or channel** (Teams) or **Compose** logging the failed action output.
   - Add **Terminate** → Status: **Failed**, Message: `"Onboarding task provisioning failed—check Catch logs."`
4. Add **`Scope - Finally`** (optional) or test `Catch` by temporarily putting an invalid GUID in `Try` and running a test!

**Expected Outcome:** When `Try` fails, `Catch` captures the exact failing step via `result()`, logs it, and marks the flow run **Failed**.

---

## 4. Quick Self-Check

1. **Which Power Automate expression returns an array of action statuses/errors from a Scope?**  
   *Answer:* `result('Scope_Name')`.
2. **What happens if you omit `Terminate (Failed)` at the end of your `Catch` scope?**  
   *Answer:* Power Automate marks the overall flow run as **Succeeded**, hiding failures from monitoring.

---

## 5. Senior Interview Q&A

**Q:** *If your `Catch` scope logs the error to Teams and succeeds, why should you still add a `Terminate (Failed)` action at the end of `Catch`?*

> **Model Answer:**  
> "Because without `Terminate (Failed)`, Power Automate evaluates the final successful action (`Catch`) and reports the overall flow run status as **Succeeded**. That hides real outages from Power Platform Admin Center analytics, CoE alerts, and SLA dashboards."
