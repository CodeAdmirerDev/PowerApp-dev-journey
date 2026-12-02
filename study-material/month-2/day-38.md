# Day 38: Logic Apps vs. Power Automate

**Track:** Month 2 · Module 4: Azure & Custom Integrations (Days 31–40)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Power Automate is built on top of Azure Logic Apps, but they serve different audiences: Power Automate is user/maker-centric (per-user/process licensing, Teams/M365 integration, Approvals). Azure Logic Apps is IT/integration-centric (consumption/standard Azure billing, VNET integration, EDI/B2B, Azure Monitor/App Insights).

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> As a Solution Architect, you don't put enterprise-wide SAP/ERP batch integrations inside a user's Power Automate flow—you use Azure Logic Apps + Service Bus, and reserve Power Automate for human-in-the-loop workflows.

## 2. Hands-On Practice Task (45–60 mins)

1. Create a comparison table for your Onboarding Hub: which workflows belong in Power Automate (Manager Approvals, Teams notifications) vs. Azure Logic Apps (Nightly HRIS-to-Dataverse Workday sync).
2. Inspect Azure Monitor / Application Insights concepts for Logic Apps observability.
3. Document licensing & VNET trade-offs for your capstone architecture.

## 3. Senior Interview Q&A (15 mins)

**Question:** A client wants to sync 100,000 ERP records nightly into Dataverse. Would you use Power Automate or Azure Logic Apps?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Azure Logic Apps (or Azure Data Factory / Functions). Logic Apps supports VNET connectivity for on-prem/private ERPs, Azure Monitor alerting, pay-as-you-go Azure billing without user license bottlenecks, and better enterprise DevOps/IaC (Bicep/Terraform).

</details>

## 4. Quick Self-Check

- **Which service supports VNET integration and Azure Monitor out of the box?**  
  *Answer:* Azure Logic Apps.
- **Which service has built-in Microsoft Teams Approvals and per-user licensing?**  
  *Answer:* Power Automate.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
