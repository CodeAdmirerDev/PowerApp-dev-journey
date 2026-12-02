# Day 2: Environments, Publishers & Solutions

**Track:** Month 1 · Module 1: Dataverse Architecture (Days 1–10)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Environments are isolated containers for apps, flows, and Dataverse databases (Dev, Test, Prod). Solutions are the ALM packaging unit, and Publishers define the schema prefix (e.g., obh_) and option set value ranges so customizations never collide.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> In SharePoint/Canvas-only work, people often build directly in the Default environment with no publisher prefix. Architects NEVER build production assets in the Default environment—every table, column, and flow starts inside an Unmanaged Solution in a dedicated Dev environment.

## 2. Hands-On Practice Task (45–60 mins)

1. Sign into make.powerapps.com using your Power Apps Developer Plan environment (or create a new Developer environment).
2. Create a Publisher named 'Onboarding Hub Publisher' with prefix 'obh' and Option Value Prefix '85000'.
3. Create an Unmanaged Solution named 'EmployeeOnboardingHub' (v1.0.0.0) linked to your 'obh' publisher.

## 3. Senior Interview Q&A (15 mins)

**Question:** Why is creating a custom Publisher mandatory before creating any Dataverse tables?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Changing a publisher prefix after tables/columns are created is impossible without recreating them. A custom publisher ensures clean schema naming (obh_newhire), isolates global option set integer ranges across vendors/teams, and provides clear ownership metadata during solution layering and troubleshooting.

</details>

## 4. Quick Self-Check

- **What happens if you build in the Default environment?**  
  *Answer:* No ALM isolation, every tenant user has Maker-like exposure, and you cannot cleanly separate Dev from Prod.
- **What does a Publisher control?**  
  *Answer:* Schema name prefix (e.g., obh_) and global choice integer value range.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
