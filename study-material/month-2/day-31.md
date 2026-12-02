# Day 31: REST API Fundamentals

**Track:** Month 2 · Module 4: Azure & Custom Integrations (Days 31–40)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Enterprise integrations rely on HTTP REST APIs: Methods (GET, POST, PUT, PATCH, DELETE), Headers (`Authorization`, `Content-Type: application/json`), and Status Codes (`200 OK`, `201 Created`, `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `429 Too Many Requests`, `500/502/503`).

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Canvas/SharePoint makers rarely look past standard connectors. Senior Architects read API docs, understand `PATCH` vs `PUT` (partial vs full update), and design flows that handle `429` throttling and `5xx` transient errors.

## 2. Hands-On Practice Task (45–60 mins)

1. Use Postman or PowerShell (`Invoke-RestMethod`) to call a public REST API (e.g., JSONPlaceholder or Microsoft Graph `/me`) and inspect headers and status codes.
2. Call the Dataverse Web API (`https://<org>.crm.dynamics.com/api/data/v9.2/obh_newhires?$top=5`) or inspect its OData endpoint structure.
3. Document the difference between `PUT` and `PATCH` in Dataverse Web API updates.

## 3. Senior Interview Q&A (15 mins)

**Question:** What is the difference between HTTP 401 and HTTP 403, and how does HTTP 429 affect Power Automate?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

401 Unauthorized means missing/invalid authentication credentials (expired token). 403 Forbidden means authenticated, but lacking permissions/roles. 429 Too Many Requests means API rate-limit throttling—Power Automate honors the `Retry-After` header with exponential backoff if retry policies are configured.

</details>

## 4. Quick Self-Check

- **Which HTTP method updates only specific fields of an existing Dataverse row?**  
  *Answer:* PATCH.
- **What does HTTP 429 indicate?**  
  *Answer:* Rate limiting / throttling—slow down and retry after the Retry-After interval.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
