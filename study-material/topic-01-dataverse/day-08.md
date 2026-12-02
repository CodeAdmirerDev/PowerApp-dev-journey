# Day 8: Calculated & Rollup Columns

**Topic:** Topic 1 — Dataverse Architecture (Week 2)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 7 completed

---

## 1. Concept Guide (From Scratch)

### Why Not Calculate Everything in Canvas App Formulas?
In Canvas Apps on SharePoint, developers often write `CountRows(Filter(Tasks, NewHireID = ThisItem.ID))` inside a gallery. With 2,000+ rows, that triggers **N+1 queries** and **delegation warnings**, slowing the app to a crawl.

Dataverse gives you two server-side computed column types (in addition to Day 4's Power Fx Formula columns):

| Feature | Calculated Column | Rollup Column |
|---|---|---|
| **Purpose** | Compute values on the **same row** (or its **parent** lookup row) | Aggregate **child rows** (`COUNT`, `SUM`, `MIN`, `MAX`, `AVG`) |
| **Execution** | **Synchronous** (calculated live whenever the row is read) | **Asynchronous** (calculated by a scheduled system job every **1 hour** by default) |
| **Examples** | `Days Open`, `Department.CostCenter + "-" + AutoNumber` | `Total Tasks` on `New Hire`, `Completed Tasks` on `New Hire` |

### Understanding Rollup Timing (Crucial for Architects)
When a Rollup column is first created, a system job runs **12 hours** later, and then **every 1 hour** after that.
- Users can click the **Recalculate** refresh icon next to the Rollup field on a Model-Driven form to force an immediate update.
- Developers can call the `CalculateRollupField` bound action in **Power Automate** whenever a child `Onboarding Task` is completed if the business needs near-real-time accuracy!

---

## 2. Common Beginner Mistakes to Avoid

1. **Expecting a Rollup column to update instantaneously on child save:** Always set stakeholder expectations (1-hour async default) or trigger `CalculateRollupField` via Power Automate if instant updates are required.
2. **Trying to filter a Rollup on a Calculated column:** Dataverse cannot roll up a column that itself is Calculated or another Rollup. Keep rolled-up child fields as standard stored columns (`Task Status`).

---

## 3. Hands-On Practice (45–60 mins)

### Task: Add Task Progress Rollups to `New Hire`
1. Open **Employee Onboarding Hub → Tables → New Hire → Columns → + New column**.
2. Create Rollup 1 — **Total Tasks**:
   - **Display name:** `Total Tasks`
   - **Data type:** `Whole number`
   - **Behavior:** **Rollup** → click **Save and edit** (opens the Rollup editor).
   - **Related Entity:** `Onboarding Tasks (New Hire)`
   - **Filters:** *(Leave blank to count all tasks)*
   - **Aggregation:** `COUNT of Onboarding Task`
   - Click **Save and close**.
3. Create Rollup 2 — **Completed Tasks**:
   - **Display name:** `Completed Tasks`
   - **Data type:** `Whole number`
   - **Behavior:** **Rollup** → click **Save and edit**.
   - **Related Entity:** `Onboarding Tasks (New Hire)`
   - **Filters:** `Task Status` **Equals** `Completed`
   - **Aggregation:** `COUNT of Onboarding Task`
   - Click **Save and close**.
4. Create Calculated Column — **All Tasks Done?** (or `Completion Label`):
   - **Display name:** `Is Onboarding Ready`
   - **Data type:** `Yes/no` (or `Single line of text`)
   - **Behavior:** **Calculated** → click **Save and edit**.
   - **Condition:** `Total Tasks` **Is greater than** `0` AND `Completed Tasks` **Equals** `[Field] Total Tasks`
   - **Action:** Set `Is Onboarding Ready` = `Yes` (or `"Ready"`).
   - Click **Save and close**.

**Expected Outcome:** `New Hire` has two Rollup counters (`Total Tasks`, `Completed Tasks`) and one Calculated readiness indicator—zero Canvas App `CountRows` loops required.

---

## 4. Quick Self-Check

1. **Which column type executes synchronously on read vs. asynchronously on a 1-hour schedule?**  
   *Answer:* Calculated = synchronous on read; Rollup = asynchronous (1-hour default system job).
2. **Can a Calculated column read a field from a parent Lookup (e.g., `Department.Cost Center`)?**  
   *Answer:* Yes, Calculated columns can traverse `N:1` parent lookups.

---

## 5. Senior Interview Q&A

**Q:** *A manager marks an Onboarding Task complete, refreshes the New Hire form 10 seconds later, and sees `Completed Tasks` still shows `0`. What happened, and how do you solve it?*

> **Model Answer:**  
> "Rollup columns update asynchronously via a recurring system job (every 1 hour by default). For immediate UI feedback, the manager can click the manual recalculate icon on the form; for automated near-real-time updates, I trigger a Power Automate flow when `Onboarding Task.Task Status` changes and invoke the Dataverse `Perform an unbound/bound action → CalculateRollupField` on the parent `New Hire`."
