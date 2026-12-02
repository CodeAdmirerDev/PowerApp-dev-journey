# Day 4: Column Data Types & Power Fx Formulas

**Track:** Month 1 · Module 1: Dataverse Architecture (Days 1–10)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Dataverse offers rich typed columns: Choice (single-select, local or global), Choices (multi-select), Lookup (foreign key), Currency (base + transaction currency), File/Image, and Power Fx Formula columns (server-side computed columns).

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> In SharePoint, Choice columns store plain strings and Lookups break delegation easily. In Dataverse, Choices store integer values + labels (making renames safe and multilingual), and Power Fx Formula columns evaluate server-side across Model-Driven, Canvas, and API calls.

## 2. Hands-On Practice Task (45–60 mins)

1. Create a Global Choice 'obh_onboardingstatus' (Pre-boarding, Day 1, In Progress, Completed, Offboarding).
2. On 'New Hire', add Email, Start Date (Date Only), Manager (Lookup to User), and Status (Global Choice).
3. Add a Power Fx Formula column 'Days Until Start' using DateDiff(Today(), StartDate, TimeUnit.Days).

## 3. Senior Interview Q&A (15 mins)

**Question:** When should you use a Global Choice vs. a Lookup Table?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Use a Global Choice for small, static, rarely changing enums (e.g., Status, Priority) where you don't need extra metadata or row-level security. Use a Lookup Table (like Department) when values change frequently, require extra attributes (Department Head, Cost Center), or need user-managed CRUD without ALM deployments.

</details>

## 4. Quick Self-Check

- **Why prefer Global Choices over Local Choices?**  
  *Answer:* Global Choices can be reused across multiple tables (e.g., New Hire and Task status) with consistent integer values.
- **Where do Dataverse Power Fx Formula columns execute?**  
  *Answer:* Server-side in Dataverse, so they are consistent across APIs, Canvas Apps, and Model-Driven Apps.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
