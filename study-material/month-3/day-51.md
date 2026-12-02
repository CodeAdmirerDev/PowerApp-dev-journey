# Day 51: PL-400 Mock Drill: Dataverse & Plugins/Scripting

**Track:** Month 3 · Phase 6: Certification & Capstone Polish (Days 51–60)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

PL-400 (Power Platform Developer) tests Dataverse data modeling, Client API (`formContext`), Custom Connectors, Azure Functions, and C# Dataverse Plugins (`IPlugin`, `IServiceProvider`, Pre-Operation vs. Post-Operation).

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Even if you prefer low-code, a Senior Developer/Architect knows when a synchronous C# Plugin (Pre-Operation validation) beats an asynchronous Power Automate flow.

## 2. Hands-On Practice Task (45–60 mins)

1. Take a 25-question PL-400 practice assessment on Microsoft Learn.
2. Review the Dataverse Event Execution Pipeline (Pre-Validation -> Pre-Operation -> Main Operation -> Post-Operation).
3. Write down 3 weak areas from your practice score and review the official MS Learn docs for each.

## 3. Senior Interview Q&A (15 mins)

**Question:** When should you write a synchronous Dataverse Plugin instead of a Power Automate flow?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Use a synchronous Pre-Operation/Post-Operation Plugin when you need atomic database transactions (rollback on failure), sub-second UI feedback before save completes, or complex validation that cannot be bypassed by API imports.

</details>

## 4. Quick Self-Check

- **In which Plugin stage can you modify field values before they hit the database without an extra Update call?**  
  *Answer:* Pre-Operation (Stage 20).
- **Are Power Automate Dataverse triggers synchronous or asynchronous?**  
  *Answer:* Asynchronous.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
