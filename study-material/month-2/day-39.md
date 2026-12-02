# Day 39: Azure Key Vault Integration

**Track:** Month 2 · Module 4: Azure & Custom Integrations (Days 31–40)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Azure Key Vault securely stores API keys, connection strings, and certificates. Power Platform Environment Variables of type 'Secret' can reference Azure Key Vault secrets directly—so secrets are never hardcoded in flows or Custom Connectors.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Hardcoding an API key inside an HTTP action or Environment Variable text field exposes it to every maker who exports the solution. Key Vault keeps secrets encrypted and auditable.

## 2. Hands-On Practice Task (45–60 mins)

1. Review the prerequisites for Dataverse -> Azure Key Vault integration (Resource Provider `Microsoft.PowerPlatform`, Key Vault Secrets User role for the Dataverse service principal).
2. Create a Secret Environment Variable in your 'EmployeeOnboardingHub' solution pointing to a Key Vault secret (or document the exact ARM/Key Vault URI format).
3. Reference the Secret Environment Variable inside a Power Automate flow (note: enable 'Secure Inputs' and 'Secure Outputs' on the action!).

## 3. Senior Interview Q&A (15 mins)

**Question:** Even when using an Azure Key Vault Environment Variable in Power Automate, how do you stop the secret from showing up in Flow Run History?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Enable 'Secure Inputs' and 'Secure Outputs' in the Settings of the Power Automate actions that read or pass the secret. Otherwise, the plaintext secret will be visible in the run history logs to anyone with flow run access.

</details>

## 4. Quick Self-Check

- **What two action settings hide secrets in Power Automate run history?**  
  *Answer:* Secure Inputs and Secure Outputs.
- **Why use Key Vault Environment Variables instead of plain Text Environment Variables?**  
  *Answer:* Key Vault centralizes rotation, access auditing, and keeps secrets out of solution ZIP files.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
