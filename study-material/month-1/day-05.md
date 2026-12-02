# Day 5: Table Relationships & Cascade Behaviors

**Track:** Month 1 · Module 1: Dataverse Architecture (Days 1–10)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Dataverse supports 1:N, N:1, and N:N relationships. Crucially, 1:N relationships define Relationship Behaviors: Parental (delete/assign/share cascades to children), Referential (restrict delete or remove link), or Configurable Cascading.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> SharePoint has no true cascade delete or assign behavior—orphan child items accumulate if a parent is deleted. In Dataverse, choosing Parental vs. Referential Restrict Delete directly governs data integrity and security inheritance.

## 2. Hands-On Practice Task (45–60 mins)

1. Create a 1:N relationship from 'Department' to 'New Hire' with Referential, Restrict Delete (prevent deleting a Department if New Hires exist).
2. Create a 1:N relationship from 'New Hire' to 'Onboarding Task' with Parental (deleting/assigning a New Hire cascades to their tasks).
3. Create a 1:N relationship from 'New Hire' to 'Equipment Request' with Configurable Cascading (Cascade Assign, Restrict Delete).

## 3. Senior Interview Q&A (15 mins)

**Question:** What happens if you set a 1:N relationship to Parental and reassign a parent New Hire record to a different HR Coordinator?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Because Parental cascades Assign, all related child Onboarding Tasks are automatically reassigned to the new HR Coordinator as well. If tasks are owned by IT or Facilities, you should use Configurable Cascading with Assign = Cascade None so IT doesn't lose ownership of their tasks.

</details>

## 4. Quick Self-Check

- **Which behavior prevents deleting a parent record if child records exist?**  
  *Answer:* Referential, Restrict Delete.
- **What is the risk of Parental behavior on Assign?**  
  *Answer:* It overwrites the Owner of all child records, which can break team-specific task ownership.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
