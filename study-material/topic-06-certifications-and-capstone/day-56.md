# Day 56: Capstone Architecture Diagram & Portfolio Documentation

**Topic:** Topic 6 — PL-400 / PL-600 Certification & Capstone Polish (Week 12)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 55 completed

---

## 1. Concept Guide (From Scratch)

### Why Your GitHub Portfolio Matters
In Senior Developer and Solution Architect interviews, saying *"I built an onboarding app"* is forgettable. Showing a clean GitHub repository with an **Architecture Diagram, ERD, Security Matrix, unpacked Dataverse Solution, and sanitized screenshots** immediately separates you from 90% of applicants.

### Security Hygiene Before Pushing Screenshots
**NEVER** push screenshots or XML containing:
- Real tenant GUIDs, personal/work email addresses, or client names
- Function keys (`?code=...`), Client Secrets, or connection strings

---

## 2. Common Beginner Mistakes to Avoid

1. **Uploading raw `.png` screenshots with your real tenant URL or email visible in the browser bar:** Crop the browser bar or blur personal emails!
2. **Writing a 2-line README (`"My Power Apps project"`):** Structure your portfolio README like an Architecture Decision Record (Problem → Architecture Diagram → Data & Security Model → AI & Azure Integrations → ALM).

---

## 3. Hands-On Practice (45–60 mins)

### Task: Document & Sanitize Your Capstone Portfolio
1. Capture 5 clean, cropped screenshots of your live `Employee Onboarding Hub`:
   - Model-Driven App (`HR Operations Dashboard` + `New Hire` form with BPF)
   - `Quick Equipment Wizard` Custom Page
   - Power Pages `Candidate Pre-Boarding Portal`
   - Copilot Studio `New Hire Buddy` in Teams showing an Adaptive Card + SharePoint citation
   - Power Automate `OBH - Provision IT Profile` `Try / Catch / Finally` run history
2. Save them in a `docs/images/` folder inside your Capstone repository (scrubbed of any real emails/tenant IDs).
3. Add a Mermaid or ASCII **Architecture Diagram** and **Dataverse ERD** to your Capstone `README.md` (you can copy the blueprint from the **Capstone Blueprint** tab in this portal!).

**Expected Outcome:** A recruiter- and CTO-ready GitHub architecture portfolio for your `Employee Onboarding & Offboarding Hub`.

---

## 4. Quick Self-Check

1. **What sensitive items must be scrubbed from screenshots before committing to a public GitHub repo?**  
   *Answer:* Tenant IDs, real user emails, client names, API keys, and connection strings.
2. **What 4 sections make a Solution Architect portfolio `README.md` stand out?**  
   *Answer:* Business Problem, End-to-End Architecture Diagram, Data & Security Matrix, and ALM/Governance Highlights.

---

## 5. Senior Interview Q&A

**Q:** *Can you walk us through an end-to-end enterprise architecture you personally designed and built?*

> **Model Answer:**  
> "In my **Employee Onboarding & Offboarding Hub**, I replaced flat SharePoint list tracking with a normalized **Dataverse** schema (Alternate Keys, Rollups, Column-Level Security on Salary). Internal HR/IT use a converged **Model-Driven App** with a conditional BPF, Power Fx Command Bar, and Custom Page, while external candidates use **Power Pages** with Contact-scoped Table Permissions. A **Copilot Studio** agent in Teams answers policy questions from SharePoint and logs Dataverse equipment requests, backed by an **Azure Function** inside a `Try/Catch` Power Automate flow and deployed via **Managed Solutions**."
