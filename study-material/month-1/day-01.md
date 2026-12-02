# Day 1: Dataverse vs. SharePoint Lists

**Track:** Month 1 · Module 1: Dataverse Architecture (Days 1–10)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Dataverse is a cloud-native, metadata-driven relational data platform built on Azure SQL, Cosmos DB, and Azure Blob Storage, enforcing ACID-like referential integrity, server-side security, and enterprise delegation. SharePoint Lists are flat collaboration containers with a 5,000-item list view threshold and limited security granularity.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> In SharePoint, you denormalize data or store lookup IDs loosely and filter in Canvas Apps. As a Dataverse Architect, you model normalized tables with enforced foreign keys, server-side security, and hybrid storage (Dataverse for relational state + SharePoint/Blob for unstructured HR PDFs).

## 2. Hands-On Practice Task (45–60 mins)

1. Document the data architecture split for the Employee Onboarding & Offboarding Hub: relational entities (New Hires, Onboarding Tasks, Departments, Equipment Requests) in Dataverse; signed offer letters and policy PDFs in a SharePoint Document Library.
2. Create a 1-page architecture decision matrix comparing Licensing (Standard M365 vs. Power Apps Premium), Delegation, Row-Level Security, and ALM.
3. Identify 3 anti-patterns from your past SharePoint Canvas Apps (e.g., item-level permission breaking at 50k items) and write how Dataverse solves each.

## 3. Senior Interview Q&A (15 mins)

**Question:** A client has 80,000 employee records and asks to keep using SharePoint Lists to avoid Power Apps Premium licensing. How do you advise them?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Acknowledge the licensing driver, then quantify the technical risk: SharePoint's 5,000-item list view threshold, lack of true relational integrity, weak row-level security at scale (unique permissions limit), and poor ALM. Propose a hybrid architecture if budget is tight, or demonstrate TCO savings of Dataverse (built-in RBAC, auditing, Model-Driven Apps, and zero delegation workarounds) for sensitive HR/enterprise workloads.

</details>

## 4. Quick Self-Check

- **Why is SharePoint item-level security an anti-pattern at scale?**  
  *Answer:* Breaking inheritance on >5,000–50,000 items degrades list performance and hits SharePoint permission scope limits.
- **Where should large unstructured files (e.g., 20MB onboarding PDFs) live in a hybrid architecture?**  
  *Answer:* SharePoint Document Libraries or Azure Blob Storage, linked via metadata/URL to Dataverse.
- **What backs Dataverse storage under the hood?**  
  *Answer:* Azure SQL (relational), Azure Blob (files/attachments), and Azure Cosmos DB (logs/elastic tables).

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
