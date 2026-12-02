# Day 10: Granular Security & Auditing

**Track:** Month 1 · Module 1: Dataverse Architecture (Days 1–10)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Column-Level Security (Field Security Profiles) restricts Read/Create/Update on specific sensitive columns across ALL surfaces (Forms, Views, Excel, API). Dataverse Auditing tracks who changed what column, when, and from what old value to new value.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> In SharePoint, you cannot secure a single column—people split sensitive fields into a second list. In Dataverse, you enable Column Security on the exact column (e.g., Compensation / SSN) and attach a Field Security Profile.

## 2. Hands-On Practice Task (45–60 mins)

1. Enable Auditing at the Environment level and on the 'New Hire' table.
2. Add a 'Base Salary' Currency column to 'New Hire' and enable Column Security.
3. Create a Field Security Profile 'HR Compensation Admins' granting Read/Create/Update on 'Base Salary', and verify normal users see '***'.

## 3. Senior Interview Q&A (15 mins)

**Question:** How do you ensure a sensitive column like 'National ID' or 'Base Salary' cannot be viewed via Power Automate, OData API, or Export to Excel by regular HR staff?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Enable Column-Level Security on the column and assign a Field Security Profile only to authorized users/teams. Unlike form JavaScript or Business Rules, Column-Level Security is enforced at the Dataverse platform/API layer across all clients.

</details>

## 4. Quick Self-Check

- **Does Column-Level Security apply to Power Automate and API queries?**  
  *Answer:* Yes, it is enforced server-side across all access channels.
- **Where do you turn on Auditing?**  
  *Answer:* In three places if needed: Environment settings, Table properties, and individual Column properties.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
