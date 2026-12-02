# Day 59: System Design Interview Practice

**Track:** Month 3 · Phase 6: Certification & Capstone Polish (Days 51–60)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Architect interviews include open-ended whiteboarding: 'Design a Global Field Service / Vendor Portal / Expense Approval System for 20,000 users.' Use a 5-step framework: 1) Clarify NFRs, 2) Data & Security Model, 3) App Surfaces, 4) Integrations & Error Handling, 5) ALM & Governance.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Think out loud, state trade-offs (licensing vs. scalability), and draw the boundaries clearly.

## 2. Hands-On Practice Task (45–60 mins)

1. Practice whiteboarding 2 system design prompts (15 mins each): A) Global Vendor Onboarding Portal (External + Internal); B) Enterprise IT Incident & Asset Management with AI Triage.
2. For each, explicitly state: Tables & Ownership, Security Roles/BUs, App choices, Azure/Flow error handling, and DLP/ALM.
3. Review your answers against the 5-step framework.

## 3. Senior Interview Q&A (15 mins)

**Question:** Design a multi-country Expense Approval system for 15,000 employees where regional managers must only see their own country's expenses and receipts must be retained for 7 years.

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Use Dataverse with Country-level Business Units (or BU hierarchy) and User/Team-owned Expense tables. Store receipts in SharePoint/Azure Blob with retention policies. Build a Model-Driven App + Custom Page for Managers, Canvas/Teams mobile entry for Employees, Try/Catch Power Automate + Approvals for routing, and Managed Solutions via Pipelines.

</details>

## 4. Quick Self-Check

- **Did you ask clarifying questions (volume, external users, licensing) before designing?**  
  *Answer:* Always start with NFRs.
- **Did you address error handling, DLP, and ALM?**  
  *Answer:* Never end a system design without governance.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
