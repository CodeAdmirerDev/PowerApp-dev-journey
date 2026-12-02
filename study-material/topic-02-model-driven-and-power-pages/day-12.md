# Day 12: Forms (Main, Quick Create, Quick View, Card)

**Topic:** Topic 2 — Model-Driven Apps & Power Pages (Week 3)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 11 completed (`Employee Onboarding Hub` Model-Driven App created)

---

## 1. Concept Guide (From Scratch)

### The 4 Form Types in Model-Driven Apps
Instead of building separate Canvas screens for New, Edit, View, and Popups, Dataverse tables use 4 specialized Form types:

| Form Type | Where It Appears | Best Used For |
|---|---|---|
| **Main Form** | Full record screen when opening a row | Multi-tab detailed editing, Subgrids of child records, Timeline |
| **Quick Create Form** | Slide-out right-hand panel (`+` button or Subgrid `+ New`) | Fast 3–5 field entry without leaving the parent record |
| **Quick View Form** | Embedded **read-only** box inside another table's Main Form | Showing parent `Department` Cost Center & Head on `New Hire` |
| **Card Form** | Compact mobile list or Kanban cards | Displaying 3–4 key fields on narrow screens |

### Subgrids (Parent → Child Editing)
On the `New Hire` Main Form, you can insert a **Subgrid** pointing to `Onboarding Tasks (Only related records)`. HR can view, sort, and add tasks for Alice directly from Alice's record!

---

## 2. Common Beginner Mistakes to Avoid

1. **Putting 40 fields on one single-tab Main Form:** Split logical areas into **Tabs** (`General`, `Onboarding Tasks`, `Compensation & Audit`) so the form loads fast and stays clean.
2. **Trying to edit fields inside a Quick View Form:** Quick View Forms are **strictly read-only**.
3. **Forgetting to check "Enable quick create forms" in Table Properties:** If disabled, `+ New Onboarding Task` opens a full-page form instead of the slide-out panel.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Design Main, Quick Create & Quick View Forms
1. **Quick View Form on `Department`:**
   - Open **Employee Onboarding Hub → Tables → Department → Forms → + New form → Quick View Form**.
   - Name it `Department Summary Quick View`.
   - Drag **Cost Center** and **Department Head** onto the form.
   - **Save and Publish**.
2. **Quick Create Form on `Onboarding Task`:**
   - Open **Tables → Onboarding Task → Forms → + New form → Quick Create Form**.
   - Add `Name` (Task Title), `New Hire`, `Category`, `Due Date`, `Task Status`.
   - **Save and Publish**.
3. **Main Form on `New Hire`:**
   - Open **Tables → New Hire → Forms → Information (Main)**.
   - **Tab 1 (`General`):**
     - Left Section (`Employee Info`): `Name` (Auto-Number), `Full Name`, `Employee Email`, `Start Date`, `Employment Type`, `Status`, `Manager`, `Days Until Start`.
     - Right Section (`Department Info`): Add `Department` lookup, then click **+ Component → Display → Quick view** → bind Lookup = `Department`, Quick View Form = `Department Summary Quick View`.
   - **Tab 2 (`Tasks & Equipment`):**
     - Add **Subgrid** → check **Show related records** → Table: `Onboarding Tasks (New Hire)`.
     - Add second **Subgrid** → **Show related records** → Table: `Equipment Requests (New Hire)`.
   - **Tab 3 (`Compensation`):**
     - Add `Base Salary` and `Last Working Day`.
   - **Save and Publish**, then **Play** your Model-Driven App and test creating a task via Quick Create from inside Alice's record!

**Expected Outcome:** Opening a `New Hire` shows 3 clean tabs, live read-only Department Cost Center via Quick View, and inline Task creation via Quick Create.

---

## 4. Quick Self-Check

1. **Can a user edit a field displayed inside a Quick View Form?**  
   *Answer:* No—Quick View Forms are read-only projections of a parent lookup record.
2. **What setting must be enabled on a table before a Quick Create Form works?**  
   *Answer:* `Enable quick create forms` in the table's Advanced options.

---

## 5. Senior Interview Q&A

**Q:** *How do you display parent `Department` Cost Center and Department Head details on the `New Hire` form without duplicating columns onto the `New Hire` table?*

> **Model Answer:**  
> "Create a **Quick View Form** on the `Department` table containing `Cost Center` and `Department Head`, then embed that Quick View control onto the `New Hire` Main Form bound to the `Department` lookup. It stays 100% normalized, read-only, and updates automatically whenever `Department` changes."
