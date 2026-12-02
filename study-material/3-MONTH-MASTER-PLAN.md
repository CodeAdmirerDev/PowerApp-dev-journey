# Power Platform Senior Architect — 3-Month Expert Master Plan

**Target Profile:** 10 Years IT (SharePoint 2013 / Online) + 5 Years Power Apps (Canvas) & Power Automate → **Senior Power Platform Developer / Tech Lead / Solution Architect**  
**Daily Commitment:** 1.5–2 hours (Weekdays, Days 1–60) + 4-hour Weekend Hands-On Labs (Labs 1–5)  
**Unified Capstone:** *Employee Onboarding & Offboarding Hub*

---

## What You Must Master to Reach Expert / Architect Level

To move beyond mid-level Canvas + SharePoint List builds into **Senior Architect / Tech Lead** roles (and pass **PL-400** & **PL-600**), you must master six core pillars:

1. **Dataverse Data & Security Architecture (Instead of SharePoint Lists)**
   - Normalized relational modeling (`1:N`, `N:1`, `N:N`), Immutable Ownership (`User/Team` vs. `Organization`), and Cascade Behaviors (`Parental` vs. `Referential Restrict Delete` vs. `Configurable`).
   - Performance & integrity: Alternate Keys (unique constraints & Upserts), Auto-Number, Calculated vs. Rollup columns, Power Fx Formula columns, and Entity-scoped Business Rules.
   - Enterprise Security: Business Units, Security Roles (`Append` vs. `Append To`), Field Security Profiles (Column-Level Security), and Dataverse Auditing.
2. **Converged App Surfaces (Model-Driven + Custom Pages + Power Pages)**
   - Rapid back-office delivery with Model-Driven Apps: Site Maps, Main/Quick Create/Quick View/Card Forms, Views, Interactive Dashboards, and Business Process Flows (BPF).
   - Extending Model-Driven Apps: Modern Commanding with Power Fx, Custom Pages (Canvas UI inside Model-Driven), and `Xrm` Client API (`executionContext.getFormContext()`).
   - External Portals: Power Pages with Web Roles, Contact/Account-scoped Table Permissions, and Entra External ID.
3. **Enterprise AI Agents with Copilot Studio**
   - Generative Orchestration vs. Deterministic Classic Topics.
   - Permission-trimmed Knowledge Grounding (SharePoint Online libraries & Dataverse tables) with Microsoft Entra ID authentication.
   - Entities & Slot Filling, Adaptive Cards (Power Fx-bound JSON), Power Automate Agent Flows (Tools), Autonomous Event-Driven Agents, and Teams Analytics.
4. **Azure & Resilient Pro-Code Integrations**
   - REST APIs, HTTP status codes (`401`, `403`, `429`, `5xx`), and OData v4 (`$select`, `$filter`, `$expand`).
   - Resilient Power Automate: `Try / Catch / Finally` Scopes, `result()`, `Terminate (Failed)`, Trigger Conditions, Pagination, and Concurrency Control.
   - Custom Connectors (OpenAPI/Swagger + OAuth 2.0 Entra ID), Azure Functions (offloading heavy loops/PDFs), Logic Apps vs. Power Automate trade-offs, Azure Key Vault Environment Variables, and Webhooks / Azure Service Bus.
5. **Enterprise ALM, Governance & Pro-Code**
   - Unmanaged (Dev) vs. Managed (Test/Prod) Solutions, Solution Layers (eliminating Active unmanaged layers in Prod), Environment Variables, and Connection References.
   - Automated CI/CD: Power Platform Pipelines, `pac CLI` (`auth`, `solution export/unpack/pack/import`), and GitHub Actions / Azure DevOps with Service Principals.
   - Tenant Governance: Environment Strategy (locking down Default), DLP Policies (Business / Non-Business / Blocked + Endpoint Filtering), and CoE Starter Kit.
   - Pro-Code Awareness: PCF (TypeScript/React custom controls), C# Plugins (Pre-Validation / Pre-Operation / Post-Operation), and SPFx + Microsoft Graph API.
6. **Solution Architect Discovery, Certs & Executive Communication**
   - PL-400 (Developer) & PL-600 (Solution Architect) case-study reasoning: Fit-Gap analysis, NFRs (volume, compliance, concurrency), and Data Migration runbooks.
   - Executive storytelling: 5-minute architecture demo, system design whiteboarding, and reframing SharePoint + Canvas experience into enterprise modernization leadership.

---

## 3-Month Roadmap Overview

### Month 1: Data Core & Converged Apps
- **Module 1 — Dataverse Architecture (Days 1–10 + Weekend Lab 1):** [Browse Month 1 Files](./month-1/)
  - Dataverse vs. SharePoint, Publishers & Solutions, Tables & Ownership, Column Types & Power Fx Formulas, Relationships & Cascades, Keys & Indexing, Business Rules, Calculated & Rollup Columns, Security Roles & BUs, Column-Level Security & Auditing.
  - **Weekend Lab 1:** Build the normalized, security-hardened Dataverse schema for the *Employee Onboarding & Offboarding Hub*.
- **Module 2 — Model-Driven Apps & Power Pages (Days 11–20 + Weekend Lab 2):** [Browse Month 1 Files](./month-1/)
  - Site Maps, Forms (Main/Quick Create/Quick View/Card), Views, Interactive Dashboards, Business Process Flows, Modern Commanding (Power Fx), Custom Pages, `Xrm` Client Scripting, Power Pages Fundamentals, and Table Permissions/Web Roles.
  - **Weekend Lab 2:** Build the internal Onboarding Model-Driven App + External Candidate Pre-Boarding Portal.

### Month 2: AI Agents & Azure Integrations
- **Module 3 — Copilot Studio & AI Agents (Days 21–30 + Weekend Lab 3):** [Browse Month 2 Files](./month-2/)
  - Generative Orchestration vs. Classic Topics, SharePoint/Dataverse Knowledge Grounding, Topics & Variables, Entities & Slot Filling, Generative Answers & Moderation, Agent Actions (Power Automate), Adaptive Cards, Autonomous Event-Driven Agents, Entra ID Auth, and MS Teams Publishing & Analytics.
  - **Weekend Lab 3:** Build the *"New Hire Buddy"* AI Agent in Teams grounded on SharePoint HR policies that logs IT Equipment Requests in Dataverse.
- **Module 4 — Azure & Custom Integrations (Days 31–40 + Weekend Lab 4):** [Browse Month 2 Files](./month-2/)
  - REST APIs, JSON & OData (`$select`, `$filter`, `$expand`), Resilient `Try/Catch/Finally` Flows, Flow Performance & Throttling, Custom Connectors (OpenAPI), OAuth 2.0 / Entra ID Security, Azure Functions, Logic Apps vs. Power Automate, Azure Key Vault, and Webhooks / Service Bus.
  - **Weekend Lab 4:** Build an Azure Function + Custom Connector and call it from a resilient `Try/Catch` Power Automate flow.

### Month 3: Enterprise ALM, Governance, Pro-Code & Job Switch
- **Module 5 — ALM, Governance & Pro-Code (Days 41–50 + Weekend Lab 5):** [Browse Month 3 Files](./month-3/)
  - Managed vs. Unmanaged Solutions & Layers, Environment Variables & Connection References, Power Platform Pipelines, CI/CD (GitHub Actions / Azure DevOps), Environment Strategy, DLP Policies, CoE Starter Kit, `pac CLI`, PCF Controls, and SPFx + Graph API Refresher.
  - **Weekend Lab 5:** Package the *Employee Onboarding Hub* as a Managed Solution, unpack into Git, and deploy Dev → Test → Prod.
- **Phase 6 — Certification & Capstone Polish (Days 51–60):** [Browse Month 3 Files](./month-3/)
  - PL-400 & PL-600 Mock Drills, Architecture Diagram & GitHub Portfolio, 5-Minute Executive Demo Script, Resume Bullet Rewrite, System Design Interview Practice, and Months 4–6 Job Switch Launch.
