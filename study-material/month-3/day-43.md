# Day 43: Power Platform Pipelines (Dev → Test → Prod)

**Track:** Month 3 · Module 5: ALM, Governance & Pro-Code (Days 41–50)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Power Platform Pipelines provide native, in-product automated deployments from Dev to Test and Production—handling Managed Solution export, Environment Variable prompting, and Connection Reference binding without complex YAML.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> You don't always need Azure DevOps just to stop manual zip imports. Native Power Platform Pipelines give teams 1-click governed deployments in minutes.

## 2. Hands-On Practice Task (45–60 mins)

1. Ensure you have a Dev environment and a Target (Test/Sandbox) environment (in Managed Environments or Developer/Trial setup).
2. Review the Power Platform Pipelines host setup (`Deployment Settings`, `Stages`: Dev -> Test -> Prod).
3. Run a simulated or live Pipeline deployment of 'EmployeeOnboardingHub' from Dev to Test.

## 3. Senior Interview Q&A (15 mins)

**Question:** When would you choose native Power Platform Pipelines vs. Azure DevOps / GitHub Actions?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Use native Power Platform Pipelines for citizen/low-code teams needing fast, governed Dev->Test->Prod promotion with minimal DevOps overhead. Use Azure DevOps / GitHub Actions when you require Git source control (unpacking solutions), pull request code reviews, automated unit/UI tests, or pro-code PCF/plugin builds.

</details>

## 4. Quick Self-Check

- **Do Power Platform Pipelines automatically export as Managed Solutions?**  
  *Answer:* Yes, target environments receive Managed Solutions.
- **What licensing feature do native Pipelines typically require on target environments?**  
  *Answer:* Managed Environments.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
