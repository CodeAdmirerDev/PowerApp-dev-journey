# Day 9: Security Architecture (Business Units, Roles, `Append` / `Append To`)

**Topic:** Topic 1 — Dataverse Architecture (Week 2)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 8 completed

---

## 1. Concept Guide (From Scratch)

### The 3 Pillars of Dataverse Security
In SharePoint, you add users to a Site Group (*Visitors*, *Members*, *Owners*). In Dataverse, security is modeled with precision using:

1. **Business Units (BUs):** Logical security boundaries (e.g., `Root BU` → `HR Operations` and `IT Provisioning`). Every user and every `User/Team`-owned row belongs to **one** Business Unit.
2. **Security Roles:** Collections of table privileges (`Create`, `Read`, `Write`, `Delete`, `Append`, `Append To`, `Assign`, `Share`).
3. **Access Depth Levels** (the colored circles in the Security Role editor):
   - **User (Basic):** Only rows I own (or owned by a Team I'm in).
   - **Business Unit (Local):** Rows owned by anyone in **my** Business Unit.
   - **Parent: Child Business Units (Deep):** Rows in my BU **and** all child BUs below it.
   - **Organization (Global):** Every row in the entire environment.

### The #1 Confusion for Beginners: `Append` vs. `Append To`
Whenever you set a **Lookup** column (linking a Child row to a Parent row, e.g., selecting a `New Hire` on an `Equipment Request`), Dataverse checks **two** privileges:
- **`Append`** on the **Child** table (`Equipment Request`) — *"Can this user attach a parent to an Equipment Request?"*
- **`Append To`** on the **Parent** table (`New Hire`) — *"Can this user allow a New Hire to have child records attached to it?"*

> **Memory Trick:** *"I **Append** the Child **To** the Parent."*

---

## 2. Common Beginner Mistakes to Avoid

1. **Cloning `System Administrator` for normal users:** Never give end users Admin privileges. Always clone **Basic User** (or start from a minimal custom role) so users get required baseline metadata read privileges without excess power.
2. **Granting `Read` on `New Hire` but forgetting `Append To`:** IT Technicians won't be able to link their `Equipment Request` to a `New Hire`!
3. **Forgetting `Organization`-level `Read` on `Department`:** Since `Department` is `Organization`-owned, a role either has `Organization` Read or `None`.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Design Business Units & Build 2 Custom Security Roles
1. **Plan Your Business Unit Hierarchy** (in Power Platform Admin Center → **Environments → [Your Dev Env] → Settings → Users + permissions → Business units**):
   - Note your Root BU. *(If your Developer environment only has 1 user, you can still create child BUs `HR Operations` and `IT Provisioning` to practice the structure!)*
2. **Create Custom Security Role 1 — `OBH - HR Coordinator`:**
   - In **Employee Onboarding Hub** solution → **+ New → Security → Security role** (or in Power Platform Admin Center → Security roles, then add to Solution).
   - **Name:** `OBH - HR Coordinator`
   - Configure Custom Tables:
     - `Department`: Read = **Organization**
     - `New Hire`: Create/Read/Write/Append/Append To = **Business Unit**, Delete = **None** (or User)
     - `Onboarding Task`: Create/Read/Write/Assign/Append/Append To = **Business Unit**
     - `Equipment Request`: Create/Read/Append = **Business Unit**
   - Save.
3. **Create Custom Security Role 2 — `OBH - IT Technician`:**
   - **Name:** `OBH - IT Technician`
   - Configure Custom Tables:
     - `Department`: Read = **Organization**
     - `New Hire`: Read = **Organization** (or BU), **Append To = Organization** *(so IT can link requests to New Hires!)*
     - `Onboarding Task`: Read/Write/Append = **Business Unit** (or User)
     - `Equipment Request`: Create/Read/Write/Append/Append To = **Business Unit**
   - Save and ensure both roles are added inside your `EmployeeOnboardingHub` solution.

**Expected Outcome:** Your solution contains two least-privilege Security Roles (`OBH - HR Coordinator` and `OBH - IT Technician`) with accurate `Append` / `Append To` privileges.

---

## 4. Quick Self-Check

1. **To link an `Equipment Request` (child) to a `New Hire` (parent), which privilege is required on `New Hire`?**  
   *Answer:* **Append To**.
2. **What are the 4 access depth levels for a `User/Team`-owned table?**  
   *Answer:* User (Basic), Business Unit (Local), Parent: Child Business Units (Deep), Organization (Global).

---

## 5. Senior Interview Q&A

**Q:** *An IT Technician can create an `Equipment Request` and can read `New Hire` records, but gets a privilege error when trying to select a `New Hire` in the Lookup field. What privilege is missing?*

> **Model Answer:**  
> "They are missing **Append** on `Equipment Request` and/or **Append To** on `New Hire`. In Dataverse, populating a lookup column requires `Append` on the child/source table and `Append To` on the parent/target table—even if the user already has Read and Write privileges on both."
