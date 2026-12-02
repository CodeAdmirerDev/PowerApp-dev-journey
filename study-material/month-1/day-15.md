# Day 15: Business Process Flows (BPF)

**Track:** Month 1 · Module 2: Model-Driven Apps & Power Pages (Days 11–20)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Business Process Flows guide users through standardized multi-stage processes (e.g., Pre-boarding -> Day 1 -> 30-Day Check-in) with stage-gate required fields, branching conditions, and cross-table stage progression.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> In Canvas Apps, developers build custom stepper bars and manually track stage visibility. In Model-Driven Apps, BPFs are stored as their own Dataverse table, enforcing stage gates and tracking time-in-stage.

## 2. Hands-On Practice Task (45–60 mins)

1. Create a Business Process Flow 'New Hire Onboarding Process' on the 'New Hire' table.
2. Add 3 Stages: 'Pre-boarding' (verify Email, Department, Manager), 'Day 1 Orientation' (verify Equipment Requested), and '30-Day Check-in' (verify Onboarding Completed).
3. Add a conditional Branch: if Employment Type = 'Contractor', skip '30-Day Check-in' and route to 'Contractor Sign-off'.

## 3. Senior Interview Q&A (15 mins)

**Question:** How does a Business Process Flow store its active stage, and can you trigger Power Automate when a stage changes?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Every BPF has a corresponding backing Dataverse table that stores Active Stage, Traversed Path, and Process instance. You can trigger a Power Automate flow using the Dataverse 'When a row is added, modified or deleted' trigger on the BPF table filtering on `activestageid`.

</details>

## 4. Quick Self-Check

- **Can a single BPF span multiple related tables?**  
  *Answer:* Yes, up to 5 related tables in a single BPF.
- **Do BPF required fields enforce validation at the API level?**  
  *Answer:* No—BPF stage-gate requirements are form/UI-enforced; use Business Rules or Plugins for API-level enforcement.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
