# Day 14: Charts & Interactive Dashboards

**Track:** Month 1 · Module 2: Model-Driven Apps & Power Pages (Days 11–20)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Dataverse Charts visualize table data (bar, pie, funnel) and respect the user's current View and Security Role. Interactive Dashboards allow multi-stream filtering (global filter + visual chart click-filtering) for operational managers.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> You don't need Power BI for basic operational queues—Model-Driven Interactive Dashboards give HR managers live click-to-filter queues directly inside the app where they take action.

## 2. Hands-On Practice Task (45–60 mins)

1. Create a Chart on 'New Hire' showing 'New Hires by Status' and another on 'Onboarding Task' showing 'Tasks by Assigned Owner'.
2. Build an 'HR Operations Dashboard' combining 'Starting This Month' list, 'My Overdue Tasks', and your two charts.
3. Add the Dashboard to the HR Onboarding Area of your Site Map.

## 3. Senior Interview Q&A (15 mins)

**Question:** When would you recommend a Model-Driven Interactive Dashboard vs. an embedded Power BI report?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Use Model-Driven Dashboards for real-time, actionable operational queues on current Dataverse data (respecting Dataverse row-level security). Use Power BI when aggregating across multiple external data sources, historical snapshots, or complex DAX measures.

</details>

## 4. Quick Self-Check

- **Do Dataverse Charts bypass Security Roles?**  
  *Answer:* No—they automatically respect the signed-in user's Security Roles and current View.
- **What is the advantage of an Interactive Dashboard over a standard Dashboard?**  
  *Answer:* Global date/status filters and click-to-filter across streams.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
