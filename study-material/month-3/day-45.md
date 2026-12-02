# Day 45: Environment Strategy

**Track:** Month 3 · Module 5: ALM, Governance & Pro-Code (Days 41–50)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

An enterprise Environment Strategy separates workloads: Default (personal productivity, locked down with strict DLP), Developer (individual maker sandboxes), Shared Dev, Test/UAT (Managed), and Production (Managed, backed up, restricted).

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Never let 'Default' become your Production environment. Architects design environment routing, Managed Environments, and capacity governance.

## 2. Hands-On Practice Task (45–60 mins)

1. Draft an Environment Strategy diagram for a 2,000-employee company hosting the Employee Onboarding Hub.
2. Define who gets Maker access in Dev vs. User access in Prod.
3. Document backup/restore retention (Sandbox vs. Production) and Developer Environment cleanup policies.

## 3. Senior Interview Q&A (15 mins)

**Question:** How should an organization govern the Default environment?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Rename it clearly (e.g., 'Personal Productivity'), apply a strict DLP policy allowing only M365/Teams/SharePoint (blocking HTTP/Custom Connectors/External DBs), disable Dataverse-heavy enterprise apps there, and route serious projects to dedicated Dev->Test->Prod environments.

</details>

## 4. Quick Self-Check

- **Which environment type has automatic daily backups retained longer (up to 28 days)?**  
  *Answer:* Production environments.
- **Who should have System Administrator in Production?**  
  *Answer:* Only a tiny break-glass/ALM Service Principal group—never everyday developers.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
