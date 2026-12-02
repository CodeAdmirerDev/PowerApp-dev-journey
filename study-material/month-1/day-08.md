# Day 8: Calculated & Rollup Columns

**Track:** Month 1 · Module 1: Dataverse Architecture (Days 1–10)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Calculated columns compute values synchronously on read using simple expressions (including parent lookup fields). Rollup columns aggregate child records (COUNT, SUM, MIN, MAX, AVG) asynchronously on a scheduled job (default every 1 hour, or on-demand via API/Flow).

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> In Canvas/SharePoint, developers calculate child task counts in the app gallery using CountRows(Filter(...)), which hits delegation limits. In Dataverse, Rollup columns pre-calculate child metrics server-side for instant display in Views and Dashboards.

## 2. Hands-On Practice Task (45–60 mins)

1. On 'New Hire', add a Rollup column 'Total Tasks' (COUNT of related Onboarding Tasks).
2. Add a second Rollup column 'Completed Tasks' (COUNT of related Onboarding Tasks where Status = Completed).
3. Add a Calculated column 'Completion %' or 'Is Ready for Day 1' based on your rollup/status fields.

## 3. Senior Interview Q&A (15 mins)

**Question:** A manager marks an Onboarding Task complete, refreshes the New Hire form 10 seconds later, and sees the 'Completed Tasks' Rollup still shows 0. What happened?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Rollup columns calculate asynchronously via a system job that runs every 1 hour by default (12 hours after creation). Users can click the manual recalculate icon on the form, or an architect can trigger the CalculateRollupField action in Power Automate when a task status changes for near-real-time updates.

</details>

## 4. Quick Self-Check

- **Which column type is synchronous vs. asynchronous?**  
  *Answer:* Calculated = synchronous on read; Rollup = asynchronous scheduled job.
- **Can a Calculated column reference a parent lookup's field?**  
  *Answer:* Yes, Calculated columns can traverse 1:N parent lookups.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
