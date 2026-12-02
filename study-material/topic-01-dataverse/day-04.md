# Day 4: Column Data Types, Global Choices & Power Fx Formulas

**Topic:** Topic 1 — Dataverse Architecture (Week 1)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 3 completed (4 custom tables created in `EmployeeOnboardingHub`)

---

## 1. Concept Guide (From Scratch)

### How Dataverse Columns Differ from SharePoint Columns
In SharePoint Lists, a "Choice" column stores a plain text string—if you rename `"In Progress"` to `"Active"`, existing rows still hold `"In Progress"` and break your filters. In **Dataverse**:
- **Choice (Single-select):** Stores an **integer value** (e.g., `850000000`) mapped to a label (`Pre-boarding`). Renaming the display label later automatically updates everywhere without breaking queries!
- **Global Choice vs. Local Choice:**
  - *Local Choice:* Locked to one table.
  - *Global Choice:* Reusable across multiple tables (e.g., `obh_onboardingstatus` shared by `New Hire` and `Onboarding Task`). **Architects prefer Global Choices** for shared statuses.
- **Choices (Multi-select):** Stores multiple integer values (great for tags, harder to use in simple Business Rules/Rollups—use sparingly).
- **Date and Time Behavior:** Always check **Format** (`Date only` vs. `Date and time`) and **Time zone adjustment** (`User local` vs. `Time zone independent` vs. `Date only`). For `Start Date` or `Birthdate`, **always use `Date only`** so a user in London doesn't see a US hire's start date shifted by 1 day!
- **Currency (`Money`):** Automatically creates a companion `(Base)` column and `Exchange Rate` lookup for multi-currency enterprise reporting.
- **Power Fx Formula Column:** Runs **server-side** in Dataverse using Power Fx syntax (e.g., `DateDiff(Today(), obh_startdate, TimeUnit.Days)`), so Canvas Apps, Model-Driven Apps, and OData APIs all see the exact same computed value.

---

## 2. Common Beginner Mistakes to Avoid

1. **Using `User Local` Date/Time for a Hire's Start Date:** If an HR admin in New York enters `2026-12-10 00:00`, a manager in India may see `2026-12-10 10:30` or `2026-12-09` depending on midnight offsets. Set `Time zone adjustment = Date only` for calendar dates!
2. **Creating a Local Choice when you'll need the same options on another table:** Use a **Global Choice** from the start.
3. **Using a Choice when values change weekly:** If business users need to add/edit options without a developer deployment (like `Departments` or `Job Titles`), use a **Lookup Table**, not a Choice.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Add Typed Columns, Global Choice & Formula Column
1. Inside **Employee Onboarding Hub**, create a **Global Choice**:
   - Click **+ New → More → Choice**.
   - **Display name:** `Onboarding Status` · **Name:** `obh_onboardingstatus`
   - Add items (values auto-increment from `850000000`):
     - `Pre-boarding`
     - `Day 1`
     - `In Progress`
     - `Completed`
     - `Offboarding`
   - Click **Save**.
2. Open **Tables → Department → Columns** and add:
   - `Cost Center` (Single line of text, Max length 20, Required: Business required)
   - `Department Head` (Lookup → Related table: **User**)
3. Open **Tables → New Hire → Columns** and add:
   - `Full Name` (Single line of text, Business required)
   - `Employee Email` (Single line of text, Format: **Email**, Business required)
   - `Start Date` (Date and time → Format: **Date only**, Time zone adjustment: **Date only**, Business required)
   - `Last Working Day` (Date and time → Format: **Date only**, Time zone adjustment: **Date only**, Optional)
   - `Employment Type` (Local Choice: `Full-Time`, `Contractor`, `Intern`)
   - `Status` (Choice → Sync with global choice: **Onboarding Status**, Default value: `Pre-boarding`)
   - `Manager` (Lookup → Related table: **User**)
   - `Base Salary` (Currency, Precision: 2)
   - `Days Until Start` (**Formula** data type):
     ```powerfx
     DateDiff(Today(), obh_startdate, TimeUnit.Days)
     ```
4. Open **Tables → Onboarding Task → Columns** and add:
   - `Due Date` (Date only)
   - `Category` (Local Choice: `HR`, `IT`, `Facilities`, `Security`)
   - `Task Status` (Local Choice: `Not Started`, `In Progress`, `Completed`)
5. Open **Tables → Equipment Request → Columns** and add:
   - `Request Type` (Local Choice: `Laptop`, `Monitor`, `Security Badge`, `Headset`)
   - `OS Preference` (Local Choice: `Windows`, `macOS`, `Linux`)
   - `Approval Status` (Local Choice: `Pending`, `Approved`, `Rejected`, `Fulfilled`)

**Expected Outcome:** All 4 tables have strongly typed columns, timezone-safe `Date only` fields, a reusable Global Choice `obh_onboardingstatus`, and a live server-side Power Fx Formula column `Days Until Start`.

---

## 4. Quick Self-Check

1. **Why should `Start Date` use `Date only` behavior instead of `User local`?**  
   *Answer:* To prevent timezone offsets from shifting a calendar date backward or forward for global HR/IT users.
2. **Where does a Dataverse Power Fx Formula column execute?**  
   *Answer:* Server-side inside Dataverse, so every app and API receives the same computed result.

---

## 5. Senior Interview Q&A

**Q:** *When should you model a field as a Global Choice vs. a Lookup Table?*

> **Model Answer:**  
> "Use a Global Choice for small, static enumerations (like Status or Priority) that rarely change and don't need extra metadata. Use a Lookup Table (like `Department`) when values change frequently, users need to manage them in production without an ALM deployment, or each option carries additional attributes such as `Cost Center` and `Department Head`."
