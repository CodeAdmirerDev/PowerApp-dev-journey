# Topic 1: Dataverse Architecture (Weeks 1–2 · Days 1–10 + Weekend Lab 1)

**Level:** Beginner (From Scratch) → Enterprise Data Architect  
**Duration:** 2 Weeks (1.5–2 hours/weekday + 4-hour Weekend Lab)  
**Capstone Milestone:** Design and build the normalized, security-hardened Dataverse database for the **Employee Onboarding & Offboarding Hub**.

---

## Why This Topic Matters (Especially Coming from SharePoint)

If you have built Canvas Apps on SharePoint Lists, **Dataverse is the single biggest mindset shift** on your path to Senior Developer / Solution Architect:
- SharePoint Lists are **flat collaboration lists** (great for team documents and simple lists, weak for relational integrity, row-level security, and >5,000-item delegation).
- **Microsoft Dataverse** is a **full relational cloud database + API + security engine** built on Azure SQL, Azure Blob Storage, and Cosmos DB. Model-Driven Apps, Power Pages, Copilot Studio, and Enterprise ALM all sit on top of Dataverse.

---

## How to Prepare Before Starting Day 1

1. **Get Your Free Practice Environment (15 mins):**
   - Sign up for the free [Power Apps Developer Plan](https://www.microsoft.com/en-us/power-platform/products/power-apps/free).
   - Open [make.powerapps.com](https://make.powerapps.com) and confirm you see a **Developer** environment in the top-right environment picker.
2. **Understand 4 Core Database Terms (Zero Prior SQL Needed):**
   - **Table (Entity):** Like a SharePoint List or Excel sheet (e.g., `New Hire`).
   - **Column (Field/Attribute):** A typed property on a table (e.g., `Start Date`, `Email`).
   - **Row (Record):** One item in a table (e.g., *Alice Smith*).
   - **Relationship (1:N, N:1, N:N):** A strict foreign-key link connecting rows across tables (e.g., one `Department` has many `New Hires`).
3. **Daily Study Routine (90–120 mins/day):**
   - **0–20 min:** Read the *From-Scratch Concept Guide* and *Common Beginner Mistakes*.
   - **20–85 min:** Follow the *Step-by-Step Hands-On Lab* directly in `make.powerapps.com`. Do not just read—click and build every table, column, and rule yourself.
   - **85–105 min:** Answer the *Self-Check* questions and read the *Senior Interview Q&A* out loud.

---

## 2-Week Schedule

| Day | Focus Area | Capstone Deliverable |
|---|---|---|
| [Day 1](./day-01.md) | Dataverse vs. SharePoint Lists & Hybrid Architecture | Architecture Decision Matrix + Hybrid Plan |
| [Day 2](./day-02.md) | Environments, Publishers & Solutions | Custom Publisher (`obh_`) + `EmployeeOnboardingHub` Solution |
| [Day 3](./day-03.md) | Tables & Ownership Models (`User/Team` vs. `Organization`) | `Department`, `New Hire`, `Onboarding Task`, `Equipment Request` tables |
| [Day 4](./day-04.md) | Column Data Types, Global Choices & Power Fx Formulas | Typed columns, `obh_onboardingstatus` Choice, `Days Until Start` formula |
| [Day 5](./day-05.md) | Table Relationships (`1:N`, `N:1`, `N:N`) & Cascade Behaviors | `Parental` vs. `Referential Restrict Delete` vs. `Configurable` links |
| [Day 6](./day-06.md) | Keys, Auto-Number & Indexing | `ONB-{SEQNUM:4}` Auto-Number + `Employee Email` Alternate Key |
| [Day 7](./day-07.md) | Business Rules (Server-Side `Entity` vs. Form-Level) | Offboarding date validation & Laptop OS conditional rule |
| [Day 8](./day-08.md) | Calculated & Rollup Columns | `Total Tasks` & `Completed Tasks` Rollups on `New Hire` |
| [Day 9](./day-09.md) | Security Architecture (Business Units, Roles, `Append`/`Append To`) | `HR Operations` & `IT Provisioning` BUs + Custom Security Roles |
| [Day 10](./day-10.md) | Granular Security & Auditing (Column-Level Security) | Auditing enabled + Field Security Profile on `Base Salary` |
| [Weekend Lab 1](./weekend-lab-1.md) | End-to-End Dataverse Schema Build & Verification | Complete, seeded, security-tested Dataverse schema |

---

## Topic 1 Mastery Checklist (Verify Before Moving to Topic 2)

- [ ] You never create tables in the **Default** environment or without a **Custom Publisher**.
- [ ] You can explain why `User/Team` vs. `Organization` ownership cannot be changed after table creation.
- [ ] You know the exact difference between **Append** and **Append To**.
- [ ] You can configure **Alternate Keys**, **Rollup Columns**, **Entity-scoped Business Rules**, and **Column-Level Security** from scratch.
