# Weekend Lab 1: Build & Verify the Employee Onboarding Hub Dataverse Schema

**Topic:** Topic 1 — Dataverse Architecture (Weekend Capstone Lab)  
**Estimated Time:** 4 Hours  
**Goal:** Consolidate Days 1–10 into a clean, tested, production-ready Dataverse data core inside your `EmployeeOnboardingHub` solution.

---

## Lab Architecture Checklist

Before you move on to **Topic 2 (Model-Driven Apps & Power Pages)**, your Developer environment must have every item below verified inside **Solutions → Employee Onboarding Hub**:

### 1. Publisher & Solution
- [ ] Solution: `EmployeeOnboardingHub` (Unmanaged in Dev, `v1.0.0.0`)
- [ ] Publisher: `Onboarding Hub Publisher` (`obh` prefix, `85000` choice prefix)

### 2. Tables & Ownership
- [ ] `Department` (`obh_department`) — **Organization** ownership, Auditing ON
- [ ] `New Hire` (`obh_newhire`) — **User or team** ownership, Auditing ON
- [ ] `Onboarding Task` (`obh_onboardingtask`) — **User or team** ownership, Quick Create enabled
- [ ] `Equipment Request` (`obh_equipmentrequest`) — **User or team** ownership

### 3. Columns, Keys & Computed Fields
- [ ] Global Choice: `obh_onboardingstatus` (`Pre-boarding`, `Day 1`, `In Progress`, `Completed`, `Offboarding`)
- [ ] `New Hire` Primary Name: Auto-Number `ONB-{SEQNUM:4}`
- [ ] `New Hire` Alternate Key: `Employee Email` (`Active`)
- [ ] `New Hire` Formula Column: `Days Until Start` (`DateDiff(Today(), obh_startdate, TimeUnit.Days)`)
- [ ] `New Hire` Rollups: `Total Tasks` & `Completed Tasks` + Calculated `Is Onboarding Ready`
- [ ] `New Hire` Column Security: Enabled on `Base Salary` + `OBH - HR Compensation Admins` profile

### 4. Relationships & Business Rules
- [ ] `Department (1) → New Hire (N)`: `Referential, Restrict Delete`
- [ ] `New Hire (1) → Onboarding Task (N)`: `Parental`
- [ ] `New Hire (1) → Equipment Request (N)`: `Configurable Cascading` (`Assign = Cascade None`, `Delete = Restrict`)
- [ ] Business Rule 1 (`Entity` scope): Offboarding requires `Last Working Day` >= `Start Date`
- [ ] Business Rule 2 (`All Forms` scope): `Equipment Request` shows/requires `OS Preference` only when `Request Type = Laptop`

### 5. Security Roles
- [ ] `OBH - HR Coordinator` (inside solution)
- [ ] `OBH - IT Technician` (inside solution, with `Append To` on `New Hire`)

---

## End-to-End Verification Script (Do These 5 Tests!)

1. **Seed Reference Data:** Add 3 `Department` rows (`Engineering`, `Human Resources`, `Finance`) with Cost Centers.
2. **Test Auto-Number & Formula:** Create 2 `New Hire` rows (`Alice Smith` and `Bob Jones`). Confirm `ONB-0001` / `ONB-0002` generate and `Days Until Start` calculates automatically.
3. **Test Alternate Key:** Try creating a 3rd `New Hire` with Alice's exact email. Confirm Dataverse blocks it with a duplicate key error.
4. **Test Restrict Delete:** Try deleting the `Engineering` Department while Alice is linked to it. Confirm Dataverse blocks deletion.
5. **Test Offboarding Business Rule:** Switch Bob's Status to `Offboarding` without entering `Last Working Day` and save. Confirm the server-side error message blocks saving!

---

## Ready for Topic 2?
Once all 5 verification tests pass, you have built a **true enterprise Dataverse backend**—something most Canvas/SharePoint developers never touch. Next up: **Topic 2 — Model-Driven Apps & Power Pages**.
