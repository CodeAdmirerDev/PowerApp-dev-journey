# Weekend Lab 1: Build the Dataverse Schema for Employee Onboarding Hub

**Track:** Month 1 · Module 1: Dataverse Architecture (Days 1–10)  
**Estimated Time:** 4 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Synthesize Days 1–10 by building the complete, production-grade relational data model for the Employee Onboarding & Offboarding Hub inside your Dev environment and Unmanaged Solution.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> You are moving from ad-hoc SharePoint list creation to solution-first, relational, security-hardened enterprise data modeling.

## 2. Hands-On Practice Task (4 Hours)

1. Verify your 'EmployeeOnboardingHub' solution with publisher 'obh_' is active.
2. Finalize all 4 core tables: Department (Org-owned), New Hire (User/Team, Auto-Number ONB-{SEQNUM:4}, Email Alternate Key), Onboarding Task (User/Team, Parental to New Hire), Equipment Request (User/Team, Configurable Cascading).
3. Configure Rollup columns (Total Tasks, Completed Tasks) on New Hire and Entity-scoped Business Rules for Offboarding validation.
4. Enable Auditing on New Hire and Column-Level Security on Base Salary, plus configure HR Coordinator & IT Technician Security Roles.
5. Seed 3 sample Departments and 2 sample New Hires to verify keys, rollups, and relationships.

## 3. Senior Interview Q&A (15 mins)

**Question:** Walk me through the ERD and security model you built for your Employee Onboarding Hub.

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Department is Organization-owned reference data with Restrict Delete to New Hire. New Hire is User/Team-owned with an Alternate Key on Email, Auto-Number primary name, Rollup task counters, Auditing, and Column-Level Security on Salary. Onboarding Tasks use Parental cascade for cleanup, while Equipment Requests use Configurable Cascading so IT retains ownership.

</details>

## 4. Quick Self-Check

- **Are all 4 tables inside the 'EmployeeOnboardingHub' solution with 'obh_' prefix?**  
  *Answer:* Verify in make.powerapps.com -> Solutions.
- **Did you test duplicate Email rejection via the Alternate Key?**  
  *Answer:* Confirm Dataverse throws a duplicate key error.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
