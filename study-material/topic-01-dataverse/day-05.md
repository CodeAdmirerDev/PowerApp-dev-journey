# Day 5: Table Relationships (`1:N`, `N:1`, `N:N`) & Cascade Behaviors

**Topic:** Topic 1 — Dataverse Architecture (Week 1)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 4 completed (columns created on all 4 tables)

---

## 1. Concept Guide (From Scratch)

### Relationship Types in Dataverse
1. **One-to-Many (`1:N`) / Many-to-One (`N:1`):** Two sides of the same link! Creating a Lookup column on `New Hire` pointing to `Department` creates an `N:1` relationship on `New Hire` and a `1:N` relationship on `Department`.
2. **Many-to-Many (`N:N`):**
   - *Native N:N:* Dataverse hides the junction table (good for simple tagging, e.g., `New Hire` ↔ `Training Courses`).
   - *Manual N:N (Custom Intersect Table):* Create a middle table with two `N:1` lookups when you need extra fields on the link (e.g., `Completion Date` or `Score`). **Architects usually prefer Manual N:N** for business processes.

### Cascade Behaviors (Why Senior Architects Care)
In SharePoint, deleting a parent item leaves orphan child items behind. In Dataverse, every `1:N` relationship has a **Relationship Behavior** that controls what happens to **Child** records when an action happens on the **Parent** record:

| Behavior Type | Delete Parent | Assign Parent (Change Owner) | Share / Unshare |
|---|---|---|---|
| **Parental** | **Deletes all children** | **Reassigns all children** to new Parent Owner! | Cascades share |
| **Referential** | Removes link (sets lookup blank) | Does nothing | Does nothing |
| **Referential, Restrict Delete** | **Blocks delete** if children exist | Does nothing | Does nothing |
| **Configurable Cascading** | You choose per action (e.g., Restrict Delete + Cascade None on Assign) | You choose! | You choose! |

> **Watch Out for `Parental` on Assign!**  
> If `New Hire → Equipment Request` is set to `Parental`, and HR reassigns the `New Hire` to another HR Coordinator, Dataverse will **overwrite the Owner of all IT Equipment Requests**, taking them away from the IT Technician! Use **Configurable Cascading** (`Delete = Restrict`, `Assign = Cascade None`) when children belong to a different team.

---

## 2. Common Beginner Mistakes to Avoid

1. **Leaving every relationship on default `Referential`:** Accidental deletion of a `Department` leaves `New Hire` rows with blank departments. Use **Referential, Restrict Delete** for reference data.
2. **Using `Parental` when child rows are owned by a different department (IT vs. HR):** Always check the **Assign** cascade rule!

---

## 3. Hands-On Practice (45–60 mins)

### Task: Wire the 3 Core Capstone Relationships with Proper Cascade Rules
1. **Department (`1`) → New Hire (`N`):**
   - Open **Tables → New Hire → Relationships → + New relationship → Many-to-one**.
   - Related table: **Department**.
   - Expand **Advanced options** → **Type of behavior**: **Referential, Restrict Delete**.
   - Click **Done**. *(Now nobody can delete a Department that still has New Hires.)*
2. **New Hire (`1`) → Onboarding Task (`N`):**
   - Open **Tables → Onboarding Task → Relationships → + New relationship → Many-to-one**.
   - Related table: **New Hire**.
   - **Type of behavior**: **Parental**. *(If a test New Hire is deleted, their Onboarding Tasks clean up automatically.)*
   - Click **Done**.
3. **New Hire (`1`) → Equipment Request (`N`):**
   - Open **Tables → Equipment Request → Relationships → + New relationship → Many-to-one**.
   - Related table: **New Hire**.
   - **Type of behavior**: **Custom** (Configurable Cascading):
     - **Delete:** `Restrict` (or `Remove Link`)
     - **Assign:** `Cascade None` *(protects IT Technician ownership!)*
     - **Share / Unshare:** `Cascade None`
   - Click **Done**.

**Expected Outcome:** All 4 tables are relationally linked (`Department` ← `New Hire` → `Onboarding Task` / `Equipment Request`) with intentional, production-safe cascade behaviors.

---

## 4. Quick Self-Check

1. **What is the difference between `1:N` and `N:1`?**  
   *Answer:* They are opposite perspectives of the exact same relationship (`Department` has `1:N` to `New Hire`; `New Hire` has `N:1` to `Department`).
2. **Which behavior stops a user from deleting a Department if New Hires reference it?**  
   *Answer:* `Referential, Restrict Delete`.

---

## 5. Senior Interview Q&A

**Q:** *What happens if you set a 1:N relationship to `Parental` and reassign a parent `New Hire` record to a different HR Coordinator?*

> **Model Answer:**  
> "Because `Parental` cascades `Assign` to all child records, every related `Onboarding Task` or `Equipment Request` would automatically have its `Owner` overwritten to the new HR Coordinator—breaking IT or Facilities task queues. For cross-team child records, you should use `Configurable Cascading` with `Assign = Cascade None`."
