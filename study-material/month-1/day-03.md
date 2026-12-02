# Day 3: Tables & Ownership Models

**Track:** Month 1 · Module 1: Dataverse Architecture (Days 1–10)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Dataverse tables can be Standard (out-of-the-box like Contact, User, Account) or Custom. Every custom table requires choosing an Ownership type: User/Team (row-level security via Business Units and Security Roles) or Organization (all-or-nothing access across the tenant).

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> SharePoint lists don't force an upfront ownership model—everyone sees the list unless you break permissions. In Dataverse, Ownership is immutable after table creation: choose User/Team for operational records (New Hires, Tasks) and Organization for global reference data (Departments, Locations).

## 2. Hands-On Practice Task (45–60 mins)

1. Inside your 'EmployeeOnboardingHub' solution, create the 'New Hire' (obh_newhire) table with User/Team ownership and auditing enabled.
2. Create 'Onboarding Task' (obh_onboardingtask) and 'Equipment Request' (obh_equipmentrequest) with User/Team ownership.
3. Create 'Department' (obh_department) with Organization ownership since all staff can read department reference data.

## 3. Senior Interview Q&A (15 mins)

**Question:** You accidentally created a sensitive 'Salary Review' table with Organization ownership. Can you switch it to User/Team ownership later?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

No. Ownership type in Dataverse is immutable after table creation. You must export any data, delete the table (or create a new table with User/Team ownership), migrate the data, and update all app/flow references. This is why security modeling must happen before table creation.

</details>

## 4. Quick Self-Check

- **Which ownership type supports row-level ownership by Business Unit?**  
  *Answer:* User or Team ownership.
- **When is Organization ownership appropriate?**  
  *Answer:* Reference/lookup tables like Countries, Departments, or Holiday Calendars that have no row-level owner.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
