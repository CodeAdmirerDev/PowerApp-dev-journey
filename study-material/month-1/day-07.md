# Day 7: Business Rules (Server vs. Form-Level)

**Track:** Month 1 · Module 1: Dataverse Architecture (Days 1–10)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Business Rules provide no-code conditional logic (show/hide fields, set required, set default values, show error messages). Setting Scope to 'Entity' runs validation server-side (even via API/Canvas/Flows), whereas 'All Forms' or specific forms run client-side in Model-Driven forms.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> In Canvas Apps, validation lives in formula properties on screens, meaning a Flow or Excel import can bypass it. In Dataverse, Entity-scoped Business Rules enforce data rules regardless of how the record is created.

## 2. Hands-On Practice Task (45–60 mins)

1. Create a Business Rule on 'New Hire' scoped to 'Entity': if Status = 'Offboarding', require 'Last Working Day' and show an error if Last Working Day < Start Date.
2. Create a Form-scoped Business Rule on 'Equipment Request': if Request Type = 'Laptop', show and require 'OS Preference' (Windows/Mac).
3. Test both rules in a Model-Driven form and verify Entity-scope enforcement.

## 3. Senior Interview Q&A (15 mins)

**Question:** You built a Business Rule to hide a 'Termination Reason' field, but users can still see it in an Export to Excel or Power Automate. Why?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Show/Hide and Enable/Disable actions in Business Rules are UI-only and only execute on Model-Driven forms—they do not restrict data access. To truly protect sensitive fields across all channels (API, Excel, Canvas), you must use Column-Level Security (Field Security Profiles).

</details>

## 4. Quick Self-Check

- **Which Business Rule scope runs server-side during API/Flow writes?**  
  *Answer:* Entity scope (for validation, setting values, and default values).
- **Can Business Rules access fields on a related parent table?**  
  *Answer:* No—Business Rules only evaluate columns on the current table (and cannot traverse lookups).

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
