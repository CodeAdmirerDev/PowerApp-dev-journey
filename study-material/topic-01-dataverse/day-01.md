# Day 1: Dataverse vs. SharePoint Lists & Hybrid Architecture

**Topic:** Topic 1 — Dataverse Architecture (Week 1)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Free Power Apps Developer Plan account ([make.powerapps.com](https://make.powerapps.com))

---

## 1. Concept Guide (From Scratch)

### What is Microsoft Dataverse?
When you build a Canvas App on **SharePoint Lists**, SharePoint is acting as a makeshift database. While SharePoint is great for storing files and simple team lists, it was designed for **document collaboration**, not enterprise transactional applications.

**Microsoft Dataverse** is a managed cloud data platform built specifically for business applications. Under the hood, Microsoft automatically provisions and manages:
- **Azure SQL Database** for structured relational tables and fast indexed queries.
- **Azure Blob Storage** for File and Image columns.
- **Azure Cosmos DB** for audit logs and high-volume elastic tables.
- **Built-in REST/OData API + Security Engine** so every app (Canvas, Model-Driven, Power Pages, Copilot Studio, Power Automate) talks to the same secured data layer.

### SharePoint Lists vs. Dataverse (Side-by-Side)

| Dimension | SharePoint Lists | Microsoft Dataverse |
|---|---|---|
| **Data Model** | Flat lists; Lookup columns are fragile and lack true cascade rules | True relational database (`1:N`, `N:1`, `N:N`) with Cascade Delete/Assign |
| **Delegation & Scale** | 5,000-item List View Threshold; many Power Fx formulas don't delegate | Server-side OData delegation; handles millions of rows cleanly |
| **Security** | List/Folder permissions; item-level permissions break down at scale | Business Units, Security Roles, Row Ownership, Column-Level Security |
| **Auditing** | Basic version history | Built-in field-level Audit log (who changed what, old → new value) |
| **ALM / Deployment** | Manual list recreation or PnP scripts | Packaged inside **Solutions** and deployed Dev → Test → Prod |
| **Licensing** | Included in standard Microsoft 365 | Requires Power Apps / Power Automate **Premium** (or Dynamics 365) |

### The Architect's Hybrid Pattern
Senior Architects rarely say *"Put 100% of everything in Dataverse"* or *"Never use SharePoint."* Instead, you use a **Hybrid Storage Architecture**:
- **Put in Dataverse:** Core business entities, statuses, approvals, relationships, and sensitive fields (`New Hires`, `Onboarding Tasks`, `Departments`, `Equipment Requests`).
- **Keep in SharePoint Document Libraries:** Large unstructured files (signed PDF offer letters, HR policy handbooks, laptop care guides) linked back to Dataverse via URL or SharePoint integration.

---

## 2. Common Beginner Mistakes to Avoid

1. **Storing 20MB PDFs inside Dataverse File columns for thousands of employees:** Dataverse file storage capacity is much more expensive per GB than SharePoint Online / Azure Blob. Keep large documents in SharePoint!
2. **Choosing SharePoint Lists for sensitive HR/Finance data just to save on licenses:** Breaking permissions on 10,000 SharePoint items creates severe performance and governance headaches.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Explore Dataverse & Design Your Capstone Hybrid Split
1. Sign in to [make.powerapps.com](https://make.powerapps.com).
2. In the top-right **Environment** selector, switch to your **Developer** environment (not `Default`).
3. On the left navigation, click **Tables** → switch the filter from *Recommended* to **All** and inspect standard out-of-the-box tables like **User**, **Contact**, and **Account**.
   - Click **Contact** → **Columns** to see how Dataverse types columns (`Email`, `Choice`, `Lookup`, `Owner`).
   - Click **Contact** → **Relationships** to see `1:N` and `N:1` links.
4. Create a file or note (in your own notes or repo) mapping the **Employee Onboarding & Offboarding Hub** data split:
   - **Dataverse Tables (4):** `Department`, `New Hire`, `Onboarding Task`, `Equipment Request`.
   - **SharePoint Document Libraries (2):** `HR Onboarding Policies` (read by Copilot Studio later) and `Signed Offer Letters` (linked per New Hire).

**Expected Outcome:** You can navigate `make.powerapps.com` → **Tables**, distinguish standard vs. custom tables, and clearly justify why each Capstone artifact lives in Dataverse vs. SharePoint.

---

## 4. Quick Self-Check

1. **Why does Dataverse scale better than SharePoint Lists for complex queries?**  
   *Answer:* Dataverse uses indexed Azure SQL under the hood with full server-side OData delegation, avoiding SharePoint's 5,000-item view threshold.
2. **In a hybrid architecture, where should HR policy PDFs live?**  
   *Answer:* In a SharePoint Document Library (cheaper storage, native version/co-authoring, and direct Copilot Studio knowledge grounding).

---

## 5. Senior Interview Q&A

**Q:** *A client has 80,000 employee records and asks to keep using SharePoint Lists to avoid Power Apps Premium licensing. How do you advise them?*

> **Model Answer:**  
> "I first acknowledge the licensing cost concern, then quantify the technical and security risks of 80,000 rows in SharePoint: hitting the 5,000-item list view threshold, delegation limits in Canvas Apps, lack of true relational integrity, and SharePoint's item-level permission limits for sensitive HR data. I recommend Dataverse for the structured employee and task records (with built-in RBAC, auditing, and Model-Driven App speed) while keeping large unstructured PDFs in SharePoint—and show how rapid Model-Driven delivery + fewer production incidents lowers 3-year Total Cost of Ownership."
