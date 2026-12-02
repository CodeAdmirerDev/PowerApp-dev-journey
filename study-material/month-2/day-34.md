# Day 34: Flow Performance & Throttling

**Track:** Month 2 · Module 4: Azure & Custom Integrations (Days 31–40)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Power Automate enforces daily Power Platform Request (PPR) limits per user/flow and connector throttling. Key levers: Pagination (fetching >5,000 rows), Concurrency Control on `Apply to each` (1 to 50 threads), Trigger Conditions (preventing unnecessary runs), and Filter Arrays instead of nested loops.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Default `Apply to each` runs sequentially (1 item at a time) or with variable locking issues. Architects tune Concurrency, avoid `Set variable` inside parallel loops (use `Compose` instead), and use Trigger Conditions so flows only fire when needed.

## 2. Hands-On Practice Task (45–60 mins)

1. On your Dataverse trigger 'When a row is added, modified or deleted', add a Trigger Condition `@equals(triggerOutputs()?['body/obh_status'], 850000001)` so it only fires when Status = Day 1.
2. Enable Pagination on a 'List rows' action and set a threshold (e.g., 5000).
3. Enable Concurrency Control (e.g., Degree of Parallelism = 10) on an `Apply to each` loop that creates Onboarding Tasks, ensuring no `Set variable` is inside the loop.

## 3. Senior Interview Q&A (15 mins)

**Question:** Why is using `Set variable` inside a parallel `Apply to each` loop a bug?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Variables in Power Automate are global to the flow run. Parallel threads overwrite the same variable simultaneously (race condition), causing corrupted data. Use `Compose` (scoped per iteration) or keep Concurrency = 1 if a variable must be mutated.

</details>

## 4. Quick Self-Check

- **How do you stop a flow from triggering and wasting API calls on irrelevant updates?**  
  *Answer:* Use Trigger Conditions and 'Select columns' / 'Filter rows' on the Dataverse trigger.
- **What is the max default rows returned by Dataverse 'List rows' without Pagination?**  
  *Answer:* 5,000 rows.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
