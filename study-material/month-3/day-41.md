# Day 41: Solution Architecture (Managed vs. Unmanaged & Layers)

**Track:** Month 3 · Module 5: ALM, Governance & Pro-Code (Days 41–50)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Unmanaged Solutions are for active development in Dev environments (removing a component only removes it from the container, not the environment). Managed Solutions are locked packages deployed to Test and Prod—supporting clean uninstall and predictable Solution Layering.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> In SharePoint, people often edit lists directly in Production. In Power Platform ALM, Test and Production MUST only receive Managed Solutions, and nobody ever creates an unmanaged layer in Prod.

## 2. Hands-On Practice Task (45–60 mins)

1. Inspect the Solution Layers of your 'New Hire' table in Dev.
2. Export 'EmployeeOnboardingHub' as BOTH Unmanaged (for source control backup) and Managed (for Test/Prod deployment).
3. Document what happens when an unmanaged customization sits on top of a managed layer in Production (the 'Active' layer blocks future managed updates!).

## 3. Senior Interview Q&A (15 mins)

**Question:** Someone made a quick hotfix directly in Production on a Managed Solution form. Later, your CI/CD pipeline deploys an updated Managed Solution, and the changes don't appear. Why?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Editing directly in Production created an Unmanaged ('Active') layer at the top of the solution stack. Unmanaged layers always win over Managed layers. To fix it, you must delete the Active unmanaged layer in Production (and make all future fixes in Dev).

</details>

## 4. Quick Self-Check

- **Which solution type should be deployed to Test and Production?**  
  *Answer:* Managed Solutions.
- **What happens if you delete a Managed Solution from Test?**  
  *Answer:* All components and data introduced exclusively by that solution are cleanly uninstalled.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
