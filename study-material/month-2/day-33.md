# Day 33: Resilient Power Automate (Try/Catch/Finally)

**Track:** Month 2 · Module 4: Azure & Custom Integrations (Days 31–40)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Enterprise flows use 3 Scope actions: **Try** (main logic), **Catch** (configured to run after Try has failed/timed out/skipped, logging errors via `result('Try')`), and **Finally** (runs regardless, for cleanup/notifications).

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Ad-hoc flows fail silently in someone's personal run history. Architect-grade flows always wrap critical logic in Try/Catch/Finally, log failures to a Dataverse Error Log table or Teams channel, and use `Terminate (Failed)` so monitoring catches it.

## 2. Hands-On Practice Task (45–60 mins)

1. Create a Power Automate flow 'Provision New Hire Tasks' triggered when a New Hire is created.
2. Add 3 Scopes: `Scope - Try`, `Scope - Catch` (Configure run after -> Try: has failed, has timed out), and `Scope - Finally` (Configure run after -> Catch: is successful, is skipped, has failed).
3. Inside Catch, use `result('Scope_-_Try')` to capture the exact failing action and error message, and post it to an IT Alerts Teams channel (or log table) before calling Terminate(Failed).

## 3. Senior Interview Q&A (15 mins)

**Question:** If your Catch scope logs the error and succeeds, why should you still add a Terminate (Failed) action at the end of Catch?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Without Terminate (Failed), Power Automate marks the overall flow run as 'Succeeded' even though Try failed—hiding failures from the Power Platform Admin Center, CoE Starter Kit, and automated alerting.

</details>

## 4. Quick Self-Check

- **Which expression extracts the error details from a failed Scope?**  
  *Answer:* result('Scope_Name').
- **Which 'Configure run after' options should Catch have?**  
  *Answer:* Has failed, Has timed out (and optionally Is skipped).

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
