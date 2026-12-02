# Day 37: Azure Functions Basics (Offloading Heavy Logic)

**Track:** Month 2 · Module 4: Azure & Custom Integrations (Days 31–40)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Azure Functions are serverless compute (C#, TypeScript, Python) ideal for logic that is too slow, complex, or expensive in Power Automate—such as heavy loops, PDF generation, regex parsing, cryptography, or complex data transformations.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Don't force Power Automate to do a 10,000-item nested loop that takes 45 minutes and burns 20,000 API calls. Offload it to an Azure Function that finishes in 800ms for fractions of a cent!

## 2. Hands-On Practice Task (45–60 mins)

1. Write a simple HTTP-triggered Azure Function (Node.js/TypeScript or C#) that accepts a New Hire JSON payload (`name`, `department`, `startDate`) and returns a standardized corporate username, email, and generated onboarding checklist JSON.
2. Test the function locally or deploy to Azure Functions (Consumption plan).
3. Call the Azure Function from a Power Automate flow or Custom Connector.

## 3. Senior Interview Q&A (15 mins)

**Question:** Give 3 scenarios where you should offload logic from Power Automate to an Azure Function.

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

1) Processing large arrays (>5,000 items) or nested loops that would burn Power Platform API limits; 2) Complex string/regex/XML/PDF manipulation or cryptographic signing; 3) Aggregating multiple external API calls into one fast payload for a Canvas App or Copilot Studio agent.

</details>

## 4. Quick Self-Check

- **Why is Azure Functions Consumption plan cost-effective for Power Platform extensions?**  
  *Answer:* You pay per execution (with a generous free grant) and it scales automatically.
- **How do you expose an Azure Function cleanly to makers?**  
  *Answer:* Wrap it in a Custom Connector or Azure API Management (APIM).

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
