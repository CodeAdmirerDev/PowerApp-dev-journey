# Day 47: CoE (Center of Excellence) Starter Kit

**Track:** Month 3 · Module 5: ALM, Governance & Pro-Code (Days 41–50)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

The Microsoft CoE Starter Kit is a set of Dataverse solutions, flows, and Power BI dashboards that inventory every app, flow, maker, and orphaned resource across your tenant—enabling governance, compliance archiving, and adoption tracking.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> At enterprise scale (500+ makers), you cannot govern via spreadsheets. CoE automates maker onboarding, orphaned flow reassignment (when employees leave), and unused app archiving.

## 2. Hands-On Practice Task (45–60 mins)

1. Review the CoE Starter Kit components: Core Components (Inventory), Governance Components (Inactivity & Orphaned objects), and Nurture Components.
2. Design an 'Orphaned Flow' governance workflow: when an employee enters Offboarding in your Onboarding Hub, check if they own any Production flows!
3. Review the Power BI CoE Dashboard KPIs.

## 3. Senior Interview Q&A (15 mins)

**Question:** An employee who built 12 critical Power Automate flows leaves the company. How does CoE Starter Kit help prevent business disruption?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

CoE's Orphaned Object flows detect when a maker's Entra ID account is disabled/deleted, alert the Power Platform Admin and their manager, and provide an admin app to reassign ownership or convert flows to Service Principal Connection References.

</details>

## 4. Quick Self-Check

- **Where does the CoE Starter Kit store its tenant-wide inventory?**  
  *Answer:* In Dataverse tables inside a dedicated Governance environment.
- **What is an 'orphaned' app or flow?**  
  *Answer:* A resource whose owner has left the organization or no longer has a valid license.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
