# Day 52: PL-400 Mock Drill: PCF, Power Automate & Integrations

**Track:** Month 3 · Phase 6: Certification & Capstone Polish (Days 51–60)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Focus on PL-400 integration objectives: OAuth2 Custom Connectors, Azure Service Bus/Webhooks, Flow Concurrency/Error Handling, and PCF manifest/lifecycle.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Read exam questions for keywords: 'must roll back', 'real-time', 'low cost', 'no code', 'external users'—each keyword points to a specific Microsoft-recommended pattern.

## 2. Hands-On Practice Task (45–60 mins)

1. Complete a 25-question PL-400 integration & PCF drill.
2. Review `Xrm.WebApi.retrieveMultipleRecords` vs. OData fetch limits.
3. Verify you can explain every step of your Weekend Lab 4 Azure Function + Try/Catch flow from memory.

## 3. Senior Interview Q&A (15 mins)

**Question:** A requirement states: 'External partners must submit warranty claims, and attachments over 50MB must be stored cheaply.' What architecture do you choose?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Power Pages for authenticated external partner intake (Contact-scoped Table Permissions), Dataverse for claim metadata, and Azure Blob Storage (via SAS URL / Custom Connector) for >50MB attachments.

</details>

## 4. Quick Self-Check

- **What is the max file size for a Dataverse File column?**  
  *Answer:* Up to 128 MB (configurable), though Azure Blob is cheaper at multi-TB scale.
- **Which tool registers Webhooks and Service Bus endpoints in Dataverse?**  
  *Answer:* Plugin Registration Tool (PRT) or `pac tool prt`.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
