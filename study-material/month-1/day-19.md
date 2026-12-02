# Day 19: Power Pages Fundamentals (External Portals)

**Track:** Month 1 · Module 2: Model-Driven Apps & Power Pages (Days 11–20)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Power Pages lets external users (candidates, vendors, customers) securely view and submit data directly into Dataverse without needing internal M365/Power Apps licenses—reusing Dataverse Forms, Views, and Lists.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> In SharePoint, sharing externally is clunky and insecure for structured workflows. Power Pages gives you a branded external web portal backed directly by your Dataverse tables.

## 2. Hands-On Practice Task (45–60 mins)

1. Provision a Power Pages developer site in your environment.
2. Create a 'Candidate Pre-Boarding Portal' page that embeds a Dataverse Basic Form on 'New Hire' (or 'Equipment Request') for candidates to confirm their shipping address and laptop preference.
3. Style the page with your portal theme and preview it.

## 3. Senior Interview Q&A (15 mins)

**Question:** How does Power Pages licensing differ from internal Canvas/Model-Driven licensing?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Internal apps require per-user or per-app Power Apps licenses. Power Pages uses capacity-based licensing based on Authenticated Users per month or Anonymous Users per month, making it cost-effective for thousands of external candidates or vendors.

</details>

## 4. Quick Self-Check

- **Does Power Pages store data in its own database?**  
  *Answer:* No, it reads and writes directly to Dataverse tables.
- **Can Power Pages reuse Dataverse Main/Basic Forms?**  
  *Answer:* Yes, Basic Forms and Multistep Forms are built directly from Dataverse table forms.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
