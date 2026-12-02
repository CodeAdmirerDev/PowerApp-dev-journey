# Day 54: PL-600 Mock Drill: Security, ALM & Data Migration

**Track:** Month 3 · Phase 6: Certification & Capstone Polish (Days 51–60)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

PL-600 heavily tests Business Unit restructuring, Team types (Owner vs. Access Teams), Data Migration sequencing (Parent tables before Child tables, disabling plugins/flows during bulk load), and ALM governance.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> During a SharePoint-to-Dataverse migration, leaving onboarding notification flows turned ON will spam 10,000 employees! Always disable automated flows/plugins during initial data migration.

## 2. Hands-On Practice Task (45–60 mins)

1. Write a Data Migration Runbook for migrating legacy SharePoint Onboarding Lists into Dataverse (Order: Departments -> Users/Managers -> New Hires -> Tasks -> Equipment).
2. Review Owner Teams vs. Access Teams (when ad-hoc record sharing is needed for thousands of records).
3. Complete a timed 30-question PL-600 mock exam.

## 3. Senior Interview Q&A (15 mins)

**Question:** You are migrating 200,000 legacy records from SharePoint into Dataverse. What steps do you take to maximize speed and prevent side effects?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Disable non-essential Power Automate flows and async plugins before migration, load parent tables before child tables, use Alternate Keys for idempotent Upserts, batch requests via Azure Data Factory or KingswaySoft/SSIS, and re-enable automation afterward.

</details>

## 4. Quick Self-Check

- **When should you use Access Teams instead of Owner Teams?**  
  *Answer:* When users need ad-hoc dynamic sharing on specific records without creating thousands of permanent Owner Teams.
- **Why load Departments before New Hires during migration?**  
  *Answer:* To satisfy foreign-key Lookup integrity.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
