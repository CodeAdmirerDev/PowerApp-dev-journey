# Day 59: System Design Interview Practice

**Topic:** Topic 6 — PL-400 / PL-600 Certification & Capstone Polish (Week 12)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 58 completed

---

## 1. Concept Guide (The 5-Step Architect Whiteboarding Framework)

When an interviewer asks: *"Design an enterprise system on Power Platform for 20,000 users"*, **never jump straight into naming screens**. Follow this 5-step structure out loud:

1. **Step 1 — Clarify NFRs & Constraints (2 mins):** Ask about user count, internal vs. external users, data volume/growth, compliance/PII, and licensing budget.
2. **Step 2 — Data & Security Model (4 mins):** Tables, Ownership (`User/Team` vs. `Organization`), Relationships & Cascades, Business Units, Security Roles, Column-Level Security, and Hybrid storage (SharePoint/Blob for large files).
3. **Step 3 — App & AI Surfaces (3 mins):** Model-Driven + Custom Pages (internal back-office), Power Pages (external portal), Copilot Studio (Teams Q&A + actions), or SPFx (intranet).
4. **Step 4 — Integrations & Error Handling (3 mins):** Power Automate (`Try/Catch/Finally` + Concurrency) vs. Logic Apps (VNET/batch), Azure Functions, Custom Connectors (OAuth 2.0), Key Vault, and Service Bus (DLQ).
5. **Step 5 — ALM & Governance (3 mins):** Dev → Test → Prod Managed Solutions, Environment Variables, Connection References, `pac CLI`/CI/CD, DLP Policies, and CoE Starter Kit.

---

## 2. Common Beginner Mistakes to Avoid

1. **Designing without asking about external users or data volume:** You'll pick a Canvas App when Power Pages or Model-Driven is required.
2. **Forgetting error handling, DLP, and ALM at the end:** Always close with how you deploy and monitor it in Production.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Timed 15-Minute Whiteboarding Drills (2 Prompts)
Set a 15-minute timer for each prompt and speak/sketch your answer using the 5-Step Framework:
1. **Prompt A:** *"Design a Global Vendor Onboarding & Invoice Portal for 500 internal procurement staff and 3,000 external vendors, with 100MB PDF compliance certificates."*
   - *Key Check:* Power Pages (`Account`-scoped Table Permissions) + Dataverse + Azure Blob/SharePoint for 100MB PDFs + Model-Driven App for Procurement + Logic Apps/Service Bus for ERP invoice sync.
2. **Prompt B:** *"Design an Enterprise IT Incident & Asset Management System for 15,000 employees with an AI triage assistant in Teams."*
   - *Key Check:* Copilot Studio (Entra ID auth + SharePoint KB + Adaptive Cards) + Dataverse (`Incident`, `Asset`) + `Try/Catch` Flows + DLP + Managed ALM.

**Expected Outcome:** You can structure any open-ended Architect system design question calmly in 15 minutes.

---

## 4. Quick Self-Check

1. **What should you ALWAYS do in the first 2 minutes of a System Design interview?**  
   *Answer:* Ask clarifying questions about NFRs (volume, external users, compliance, latency, licensing).
2. **In Prompt A (3,000 external vendors), which Power Pages Table Permission scope isolates each vendor's invoices?**  
   *Answer:* **Account** scope (linked to the vendor's `Account` record).

---

## 5. Senior Interview Q&A

**Q:** *Design a multi-country Expense Approval system for 15,000 employees where regional managers must only see their own country's expenses and receipts must be retained for 7 years.*

> **Model Answer:**  
> "1) **NFRs:** 15k internal users, regional isolation, 7-year immutable receipt retention. 2) **Data & Security:** Dataverse `Expense` table (`User/Team`-owned) partitioned by Country-level **Business Units** with `Business Unit`-depth Read roles for Regional Managers; receipts stored in **SharePoint/Azure Blob** with 7-year retention policies. 3) **Apps:** Teams/Canvas or Custom Page mobile receipt capture + Model-Driven App for Finance/Managers. 4) **Automation:** `Try/Catch` Power Automate + Approvals; Azure Function for OCR/currency totals if needed. 5) **ALM:** Managed Solutions via Pipelines/CI-CD with Key Vault and DLP."
