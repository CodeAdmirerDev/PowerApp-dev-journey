# Weekend Lab 2: Build the Onboarding Model-Driven App + External Candidate Portal

**Track:** Month 1 · Module 2: Model-Driven Apps & Power Pages (Days 11–20)  
**Estimated Time:** 4 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Assemble the full internal HR/IT Model-Driven App (Forms, Views, Interactive Dashboard, BPF, Power Fx Command Bar, Custom Page) and connect an external Power Pages candidate intake form.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> You now have a complete converged enterprise solution—internal back-office + external portal—running on a single Dataverse source of truth.

## 2. Hands-On Practice Task (4 Hours)

1. Finalize the 'Employee Onboarding Hub' Model-Driven App with HR and IT Site Map areas.
2. Verify Main Form tabs, Quick View for Department, Quick Create for Tasks, and the 3-stage Business Process Flow.
3. Test the 'Mark Ready for Day 1' Power Fx Command button and 'Quick Equipment Wizard' Custom Page.
4. Publish your Power Pages Candidate Pre-Boarding page with Contact-scoped Table Permissions.
5. Record a 2-minute walkthrough of the end-to-end flow: Candidate submits laptop choice -> HR sees it in Model-Driven App -> advances BPF stage.

## 3. Senior Interview Q&A (15 mins)

**Question:** Explain how your converged architecture handles both internal HR staff and external candidates securely on one database.

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Internal HR and IT use the Model-Driven App governed by Dataverse Business Units, Security Roles, and Column-Level Security. External candidates access Power Pages authenticated via Entra External ID, restricted by Web Roles and Contact-scoped Table Permissions—writing to the exact same Dataverse tables with zero sync jobs.

</details>

## 4. Quick Self-Check

- **Can an internal HR user advance the BPF and bulk-create equipment via the Custom Page?**  
  *Answer:* Test end-to-end in the played Model-Driven App.
- **Are Power Pages Table Permissions scoped to Contact (not Global Anonymous)?**  
  *Answer:* Verify in Power Pages Security -> Table Permissions.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
