# Day 11: Model-Driven App Architecture & Site Map

**Track:** Month 1 · Module 2: Model-Driven Apps & Power Pages (Days 11–20)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Model-Driven Apps generate responsive, accessible, enterprise UI directly from Dataverse metadata. The Site Map defines Areas (top-level switchers like HR vs. IT), Groups (sections), and Subareas (tables, dashboards, custom pages).

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> In Canvas Apps, you manually draw every gallery, header, and navigation button. In Model-Driven Apps, you design the data model and Site Map first—Microsoft handles responsiveness, sorting, filtering, Excel export, and accessibility out of the box.

## 2. Hands-On Practice Task (45–60 mins)

1. Create a Model-Driven App named 'Employee Onboarding Hub' inside your solution.
2. Configure the Site Map with two Areas: 'HR Onboarding' (New Hires, Tasks, Dashboard) and 'IT & Admin' (Equipment Requests, Departments).
3. Play the app and inspect out-of-the-box grid search, column filtering, and export features.

## 3. Senior Interview Q&A (15 mins)

**Question:** When should an enterprise choose a Model-Driven App over a Canvas App?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Choose Model-Driven Apps for data-dense, process-driven back-office apps (case management, HR onboarding, CRM) built on Dataverse where rapid delivery, complex forms, role-based views, and Business Process Flows matter more than pixel-perfect consumer branding.

</details>

## 4. Quick Self-Check

- **What are the 3 hierarchy levels of a Model-Driven Site Map?**  
  *Answer:* Area -> Group -> Subarea.
- **Do Model-Driven Apps require manual responsiveness formulas?**  
  *Answer:* No, they are automatically responsive across desktop, tablet, and mobile.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
