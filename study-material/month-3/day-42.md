# Day 42: Environment Variables & Connection References

**Track:** Month 3 · Module 5: ALM, Governance & Pro-Code (Days 41–50)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Environment Variables store environment-specific config (SharePoint site URLs, Teams Channel IDs, API endpoints) without editing flows in Prod. Connection References decouple flows/apps from specific maker connections so deployments rebind cleanly to service accounts.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Never hardcode a Dev SharePoint URL or personal Outlook connection inside a flow! Every external URL and connection must be parameterized via Environment Variables and Connection References.

## 2. Hands-On Practice Task (45–60 mins)

1. Create an Environment Variable `obh_HRPolicySharePointSite` (Data Source / Text) in your solution.
2. Create Connection References for Dataverse, SharePoint, and Microsoft Teams inside your solution.
3. Update your flows to use those Connection References and Environment Variable instead of hardcoded URLs.

## 3. Senior Interview Q&A (15 mins)

**Question:** Why do Connection References fail during deployment if a single flow uses 15 different connections?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Each Connection Reference requires a valid connection mapped during deployment (using a Service Principal or deployment account). Keeping Connection References minimal and standardized (1 per connector type per solution) simplifies pipeline bindings and avoids hitting flow connection limits.

</details>

## 4. Quick Self-Check

- **What should you remove from an Environment Variable's 'Current Value' before exporting a Managed Solution?**  
  *Answer:* Remove the Dev Current Value (keep Default Value empty or generic) so Test/Prod prompts or uses its own value.
- **Who should own production Connection References?**  
  *Answer:* A dedicated Service Principal / Application User or service account, not a personal employee account.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
