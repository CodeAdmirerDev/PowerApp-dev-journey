# Day 6: Keys, Auto-Number & Indexing

**Track:** Month 1 · Module 1: Dataverse Architecture (Days 1–10)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Every Dataverse row has a GUID primary key, plus a Primary Name column. Alternate Keys enforce uniqueness on business identifiers (e.g., Employee ID or Email) and enable fast Upsert operations in integrations. Auto-number columns generate formatted IDs (ONB-0001). Dataverse indexes primary keys, lookups, and alternate keys automatically.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> In SharePoint, people rely on the integer ID column and write manual flow checks to prevent duplicate emails. In Dataverse, Alternate Keys enforce uniqueness at the database engine level and allow Power Automate/APIs to Upsert without a prior GET query.

## 2. Hands-On Practice Task (45–60 mins)

1. Configure the 'New Hire' Primary Name column as an Auto-Number format: ONB-{SEQNUM:4}.
2. Add an 'Employee Email' text column and create an Alternate Key on 'Employee Email' to block duplicate hires.
3. Test inserting two New Hires with the same email to verify Dataverse rejects the duplicate at the platform level.

## 3. Senior Interview Q&A (15 mins)

**Question:** How do Alternate Keys improve performance and reliability in Power Automate or Azure integrations?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Alternate Keys create a unique SQL index and allow external systems to perform an HTTP PATCH (Upsert) directly using the business key (e.g., EmployeeID='E1042') instead of querying for the Dataverse GUID first, eliminating race conditions and cutting API calls in half.

</details>

## 4. Quick Self-Check

- **What is the difference between Primary Key (GUID) and Primary Name?**  
  *Answer:* Primary Key is the internal unique GUID; Primary Name is the human-readable display label shown in lookups.
- **What does an Alternate Key enforce?**  
  *Answer:* Database-level uniqueness and indexed Upsert support.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
