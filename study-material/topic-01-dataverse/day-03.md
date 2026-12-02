# Day 3: Tables & Ownership Models (`User/Team` vs. `Organization`)

**Topic:** Topic 1 — Dataverse Architecture (Week 1)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 2 completed (`EmployeeOnboardingHub` Solution with `obh` Publisher created)

---

## 1. Concept Guide (From Scratch)

### Standard vs. Custom Tables
In Dataverse, every environment starts with dozens of **Standard Tables** (such as `User`, `Contact`, `Account`, `Team`, `Task`). Before creating a new table, an Architect always asks: *"Should I reuse a Standard Table or create a Custom Table?"*
- **Reuse Standard Tables** (`User` for internal employees/managers, `Contact` for external candidates/vendors) when you want built-in Microsoft Entra ID sync or Power Pages portal login support.
- **Create Custom Tables** (`obh_newhire`, `obh_onboardingtask`, `obh_department`, `obh_equipmentrequest`) for domain-specific business processes.

### The Most Important Decision: Ownership Type
When you create a Custom Table in Dataverse, you **must** choose one of two Ownership models:

| Ownership Model | How Security Works | Best Used For |
|---|---|---|
| **User or Team** | Every row has an `Owner` column (a User or a Team). Security Roles can restrict access to *My records*, *My Business Unit*, or *Organization*. | Operational records that need row-level security: `New Hire`, `Onboarding Task`, `Equipment Request`. |
| **Organization** | Rows have **no Owner**. Access is all-or-nothing at the table level (either you can read the table or you can't). | Global reference/lookup tables: `Department`, `Office Location`, `Country`, `Holiday Calendar`. |

> **Critical Rule:** Ownership type is **immutable** once the table is created. You cannot switch an `Organization`-owned table to `User/Team` later without deleting and recreating it.

### Standard vs. Activity vs. Elastic Tables
- **Standard Table:** 95% of your tables (relational SQL-backed).
- **Activity Table:** Special table type (`Email`, `Phone Call`, `Task`) that appears in the Model-Driven **Timeline** control.
- **Elastic Table:** Backed by Azure Cosmos DB for massive IoT/telemetry ingestion (millions of rows/day, no complex relational joins).

---

## 2. Common Beginner Mistakes to Avoid

1. **Creating `New Hire` with `Organization` ownership:** If you do this, you can never restrict HR Coordinator A to only see their Business Unit's New Hires while hiding another Business Unit's New Hires.
2. **Creating tables outside your Solution:** Always open **Solutions → Employee Onboarding Hub** first, then click **+ New → Table** so the table gets your `obh_` prefix.
3. **Forgetting to enable Auditing & Attachments at creation:** While you can enable these later, turning on **Audit changes to its data** during table setup saves time.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Create the 4 Core Tables Inside `EmployeeOnboardingHub`
1. Open [make.powerapps.com](https://make.powerapps.com) → **Solutions** → **Employee Onboarding Hub**.
2. Create Table 1 — **Department** (Reference Table):
   - Click **+ New → Table → Table (advanced properties)** (or **Table**).
   - **Display name:** `Department` · **Plural name:** `Departments`
   - Expand **Advanced options**:
     - Confirm **Schema name** starts with `obh_department`.
     - **Record ownership:** `Organization`
     - Check **Audit changes to its data**.
   - Click **Save**.
3. Create Table 2 — **New Hire** (Core Operational Table):
   - **Display name:** `New Hire` · **Plural name:** `New Hires`
   - **Record ownership:** `User or team`
   - Check **Audit changes to its data** and **Enable attachments** (optional).
   - Click **Save**.
4. Create Table 3 — **Onboarding Task**:
   - **Display name:** `Onboarding Task` · **Plural name:** `Onboarding Tasks`
   - **Record ownership:** `User or team`
   - Check **Enable quick create forms** (under *Make this table an option when* / *Leverage quick-create form if available* in Advanced options) — we will use this in Topic 2!
   - Click **Save**.
5. Create Table 4 — **Equipment Request**:
   - **Display name:** `Equipment Request` · **Plural name:** `Equipment Requests`
   - **Record ownership:** `User or team`
   - Click **Save**.

**Expected Outcome:** Your `Employee Onboarding Hub` solution now contains 4 custom tables (`obh_department`, `obh_newhire`, `obh_onboardingtask`, `obh_equipmentrequest`), with `Department` set to `Organization` and the other 3 set to `User or team`.

---

## 4. Quick Self-Check

1. **Which system column is automatically added to `User/Team` tables but absent on `Organization` tables?**  
   *Answer:* `Owner` (`ownerid`), along with `Owning Business Unit`, `Owning User`, and `Owning Team`.
2. **When should you reuse the standard `User` table instead of creating a custom `Employee` table?**  
   *Answer:* Whenever you need to assign records, managers, or security roles to licensed internal M365 staff.

---

## 5. Senior Interview Q&A

**Q:** *You accidentally created a sensitive 'Salary Review' table with Organization ownership. Can you switch it to User/Team ownership later?*

> **Model Answer:**  
> "No. Record ownership in Dataverse is immutable after table creation because it fundamentally changes the underlying SQL schema (`OwnerId`, `OwningBusinessUnit`) and security indexing. To fix it, you must export any existing data, create a new `User/Team`-owned table, migrate the data, update all app/flow/relationship dependencies, and delete the old table."
