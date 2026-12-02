# Day 10: Granular Security & Auditing (Column-Level Security)

**Topic:** Topic 1 — Dataverse Architecture (Week 2)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 9 completed (Security Roles created)

---

## 1. Concept Guide (From Scratch)

### Column-Level Security (Field Security Profiles)
Security Roles control access to **rows**. What if an IT Technician needs to read a `New Hire` row (Name, Email, Start Date, Department) to set up their laptop, **but must NEVER see `Base Salary`**?

In SharePoint, you can't secure a single column—people split data into two lists. In Dataverse, you use **Column-Level Security**:
1. Enable **Enable column security** on the sensitive column (`Base Salary`).
2. Once enabled, **nobody** (except System Administrators) can read or write that column—even if they have Organization-level Read/Write on the table!
3. Create a **Field Security Profile** (e.g., `OBH - HR Compensation Admins`), grant `Read / Create / Update` on `Base Salary`, and add only authorized users or teams to that profile.

Because this runs at the **Dataverse platform layer**, `Base Salary` is protected in Model-Driven Forms, Views, Canvas Apps, Export to Excel, Power Automate, and OData APIs (`***` masked or omitted).

### Dataverse Auditing
Enterprise HR and Finance systems require an immutable trail of who changed what and when. Dataverse **Auditing** logs:
- **Create, Update, Delete, Assign, Share** events
- **Old value → New value** per column
- **User & Timestamp**

Auditing is controlled at **3 levels** (all relevant ones must be enabled):
1. **Environment level** (`Start Auditing` in Admin Center)
2. **Table level** (`Audit changes to its data`)
3. **Column level** (Auditing is enabled by default on all columns when table auditing is on, and can be disabled per noisy column)

---

## 2. Common Beginner Mistakes to Avoid

1. **Enabling Column Security on a column and forgetting to create a Field Security Profile:** Non-admin makers/testers will suddenly see `***` on the column everywhere.
2. **Turning on Table Auditing while Environment-level Auditing is OFF:** Nothing will be logged until Environment Auditing is switched on in Power Platform Admin Center.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Secure `Base Salary` & Verify Auditing
1. **Enable Environment Auditing:**
   - Open [admin.powerplatform.microsoft.com](https://admin.powerplatform.microsoft.com) → **Environments → [Your Dev Env] → Settings → Audit and logs → Audit settings**.
   - Check **Start Auditing** and click **Save**.
2. **Enable Column Security on `Base Salary`:**
   - Open **Employee Onboarding Hub → Tables → New Hire → Columns → Base Salary**.
   - Expand **Advanced options** → check **Enable column security**.
   - Click **Save**.
3. **Create a Field Security Profile:**
   - In **Employee Onboarding Hub** solution → **+ New → Security → Column security profile**.
   - **Name:** `OBH - HR Compensation Admins`
   - Under **Column permissions**, find `obh_basesalary` (`Base Salary`) and set:
     - **Read:** `Allowed`
     - **Create:** `Allowed`
     - **Update:** `Allowed`
   - Add yourself (or an HR Comp Team) under **Users / Teams** and **Save**.
4. **Verify Auditing:**
   - Edit your `Alice Test` row in `New Hire` (change `Full Name` or `Status`) and save.
   - Check **Audit summary view** in Admin Center (or the row's **Related → Audit History** once in a Model-Driven form in Topic 2) to confirm changes are tracked.

**Expected Outcome:** Environment + Table Auditing are active, and `Base Salary` is protected at the API/platform level by `OBH - HR Compensation Admins`.

---

## 4. Quick Self-Check

1. **If you enable Column Security on `Base Salary`, who can see it before you assign any Field Security Profile?**  
   *Answer:* Only System Administrators (all other users see `***` / no access).
2. **Does Column-Level Security protect data in Power Automate and Export to Excel?**  
   *Answer:* Yes—it is enforced server-side across all Dataverse endpoints.

---

## 5. Senior Interview Q&A

**Q:** *How do you ensure a sensitive column like 'National ID' or 'Base Salary' cannot be viewed via Power Automate, OData API, or Export to Excel by regular HR staff?*

> **Model Answer:**  
> "Enable **Column-Level Security** on the specific column and grant `Read/Create/Update` exclusively through a **Column Security Profile** (`Field Security Profile`) assigned to the Compensation Admin team. Unlike form JavaScript or Business Rules, Column-Level Security is enforced by the Dataverse security engine at the API and database query layer across every client."
