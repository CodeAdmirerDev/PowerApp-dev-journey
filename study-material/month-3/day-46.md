# Day 46: DLP Policies (Data Loss Prevention)

**Track:** Month 3 · Module 5: ALM, Governance & Pro-Code (Days 41–50)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

DLP Policies classify connectors into 3 buckets: **Business** (sensitive internal data like Dataverse, SharePoint, SQL), **Non-Business** (general connectors), and **Blocked** (Twitter, personal Dropbox, etc.). Connectors in Business CANNOT share data with Non-Business in the same app/flow.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> DLP is your #1 security guardrail against accidental data exfiltration (e.g., a maker emailing Dataverse HR salaries via a personal Gmail connector).

## 2. Hands-On Practice Task (45–60 mins)

1. Open Power Platform Admin Center (`admin.powerplatform.microsoft.com`) -> Policies -> Data policies.
2. Design a 'Strict HR Production DLP' policy: put Dataverse, SharePoint, Teams, Approvals, and your Custom Connector in **Business**; put Gmail, Twitter, Dropbox in **Blocked**.
3. Review HTTP / Custom Connector endpoint filtering (allowing `https://api.company.com/*` while blocking `*`).

## 3. Senior Interview Q&A (15 mins)

**Question:** A maker builds a flow that reads from Dataverse (Business) and posts to Slack (Non-Business). What happens when you apply the DLP policy?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

The flow is immediately suspended/blocked from running because Power Platform prevents data from flowing across Business and Non-Business boundaries within the same app or flow.

</details>

## 4. Quick Self-Check

- **Can a connector in 'Business' talk to a connector in 'Non-Business'?**  
  *Answer:* No, they are strictly isolated.
- **Can you restrict specific URLs inside the HTTP or Custom Connector via DLP?**  
  *Answer:* Yes, using Connector Endpoint Filtering.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
