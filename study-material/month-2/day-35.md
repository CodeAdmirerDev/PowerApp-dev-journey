# Day 35: Custom Connectors (OpenAPI / Swagger)

**Track:** Month 2 · Module 4: Azure & Custom Integrations (Days 31–40)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Custom Connectors wrap any REST API (internal HRIS, Workday, Azure Function, third-party SaaS) into a reusable Power Platform connector using an OpenAPI (Swagger) definition, complete with typed inputs, outputs, and policies.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Instead of pasting raw HTTP actions with hardcoded URLs into 10 different flows, build one Custom Connector inside your Solution so makers get IntelliSense-like actions in both Power Automate and Canvas Apps.

## 2. Hands-On Practice Task (45–60 mins)

1. In your Solution, create a new Custom Connector (from blank or by importing an OpenAPI JSON/URL, e.g., a mock HRIS or Petstore/JSONPlaceholder API).
2. Define one Action (`GetEmployeeProfile` or `CreateITAccount`) with Request URL, Headers, and Sample Response.
3. Test the action directly in the Custom Connector Test tab and verify HTTP 200.

## 3. Senior Interview Q&A (15 mins)

**Question:** What are the advantages of a Custom Connector over using the built-in HTTP action in Power Automate?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Custom Connectors provide strongly-typed schemas (dynamic content), reusable authentication/connection references, DLP policy governance (can be classified as Business data), and work across Power Automate, Canvas Apps, and Copilot Studio.

</details>

## 4. Quick Self-Check

- **What specification format defines a Custom Connector?**  
  *Answer:* OpenAPI (Swagger) 2.0 / 3.0.
- **Do Custom Connectors require a Power Apps / Power Automate Premium license?**  
  *Answer:* Yes, Custom Connectors are Premium (unless using Dataverse for Teams with specific Azure API Management exemptions).

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
