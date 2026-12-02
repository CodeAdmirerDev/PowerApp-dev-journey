# Day 12: Forms (Main, Quick Create, Quick View, Card)

**Track:** Month 1 · Module 2: Model-Driven Apps & Power Pages (Days 11–20)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Model-Driven Apps use 4 form types: Main (full multi-tab record editor with subgrids), Quick Create (slide-out panel for fast entry), Quick View (read-only parent details embedded on a child form), and Card (compact mobile/subgrid display).

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Instead of building 5 separate Canvas screens for New/Edit/View and parent popups, you configure reusable metadata forms once.

## 2. Hands-On Practice Task (45–60 mins)

1. Customize the 'New Hire' Main Form with 3 tabs: General (Details + Timeline), Onboarding Tasks (Subgrid of related tasks), and Compensation (secured Salary field).
2. Enable and design a Quick Create Form for 'Onboarding Task' so HR can add tasks in 3 seconds without leaving the New Hire record.
3. Create a Quick View Form on 'Department' (showing Department Head & Cost Center) and embed it on the 'New Hire' Main Form.

## 3. Senior Interview Q&A (15 mins)

**Question:** How do you display parent Department Cost Center details on the New Hire form without duplicating data onto the New Hire table?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Create a Quick View Form on the Department table containing the Cost Center and Department Head columns, then insert that Quick View control onto the New Hire Main Form bound to the Department lookup.

</details>

## 4. Quick Self-Check

- **Can users edit fields inside a Quick View Form?**  
  *Answer:* No, Quick View Forms are strictly read-only.
- **What is required for a table to support Quick Create?**  
  *Answer:* 'Enable quick create forms' must be checked in the table's properties.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
