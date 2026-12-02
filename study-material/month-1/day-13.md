# Day 13: Views (System, Public, Associated, Custom Filters)

**Track:** Month 1 · Module 2: Model-Driven Apps & Power Pages (Days 11–20)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Views define saved server-side queries (columns, sorting, filters). Public Views appear in the main view switcher; Associated Views appear inside parent form subgrids; Lookup Views control what users see when picking a lookup record.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> In Canvas Apps, you write Filter/SortByColumns formulas in every gallery. In Model-Driven Apps, you build reusable Views once and assign them to Subgrids, Dashboards, and Security Roles.

## 2. Hands-On Practice Task (45–60 mins)

1. Create a Public View on 'New Hire' called 'Starting This Month' using dynamic relative date filters (Start Date = This Month).
2. Create a Public View on 'Onboarding Task' called 'My Overdue Tasks' (Owner = Current User AND Due Date < Today AND Status != Completed).
3. Customize the 'New Hire' Lookup View to show Employee Name, Auto-Number, and Department.

## 3. Senior Interview Q&A (15 mins)

**Question:** How do you restrict which records appear in a Lookup dropdown (e.g., only Active Departments) without writing code?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Either customize the Lookup View filter if it applies globally, or enable 'Related Records Filtering' / select a specific filtered view in the Lookup field properties on the Main Form.

</details>

## 4. Quick Self-Check

- **Which view type appears in a Subgrid on a parent form?**  
  *Answer:* Usually an Associated View or a designated Public View.
- **Are Dataverse View filters delegated?**  
  *Answer:* Yes, Views execute 100% server-side in Dataverse.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
