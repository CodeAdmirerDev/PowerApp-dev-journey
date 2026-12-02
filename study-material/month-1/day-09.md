# Day 9: Security Architecture (BU, Roles, Append/Append To)

**Track:** Month 1 · Module 1: Dataverse Architecture (Days 1–10)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Dataverse security combines Business Units (organizational hierarchy), Security Roles (privileges: Create, Read, Write, Delete, Append, Append To, Assign, Share), and Access Levels (User, Business Unit, Parent:Child BU, Organization).

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> SharePoint uses site/list groups (Read/Contribute/Full Control). Dataverse requires understanding Append vs. Append To: to link an Onboarding Task (child) to a New Hire (parent), the user needs 'Append' on Onboarding Task AND 'Append To' on New Hire.

## 2. Hands-On Practice Task (45–60 mins)

1. Design a Business Unit hierarchy: Root BU -> 'HR Operations' BU and 'IT Provisioning' BU.
2. Create two custom Security Roles: 'HR Coordinator' (Org-level Read on Departments, BU-level CRUD on New Hires, Append To on New Hires) and 'IT Technician' (User/BU-level Read/Write on Equipment Requests, Append on Equipment Requests).
3. Verify how Append vs. Append To privileges behave when linking a task to a New Hire.

## 3. Senior Interview Q&A (15 mins)

**Question:** An IT Technician can create an Equipment Request and can read New Hire records, but gets a privilege error when trying to select a New Hire in the Lookup field. What privilege is missing?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

They are missing 'Append' on the Equipment Request table and/or 'Append To' on the New Hire table. In Dataverse, setting a lookup requires Append on the source (child) record and Append To on the target (parent) record.

</details>

## 4. Quick Self-Check

- **To link Child -> Parent via a Lookup, which privilege goes on the Parent?**  
  *Answer:* Append To.
- **What are the 4 depth levels of a User/Team-owned table privilege?**  
  *Answer:* User (Basic), Business Unit (Local), Parent: Child Business Units (Deep), Organization (Global).

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
