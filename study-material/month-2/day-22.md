# Day 22: Knowledge Grounding (SharePoint & Dataverse)

**Track:** Month 2 · Module 3: Copilot Studio & AI Agents (Days 21–30)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Knowledge sources ground the agent's responses in your organization's real data—SharePoint document libraries (HR policies, handbooks), Dataverse tables, or public URLs—dramatically reducing hallucinations.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Your SharePoint Online expertise shines here! Instead of building a Canvas search screen over SharePoint HR libraries, you connect the SharePoint library directly as a Copilot Studio Knowledge Source.

## 2. Hands-On Practice Task (45–60 mins)

1. Create a SharePoint Document Library 'HR Onboarding Policies' and upload 2–3 sample policy docs (e.g., Remote Work Policy, Laptop Care Guide, Expense Policy).
2. Add that SharePoint URL as a Knowledge Source in your 'New Hire Buddy' agent.
3. Also add your Dataverse 'Department' table as a Knowledge Source so the agent can answer 'Who is the Engineering Department Head?'.

## 3. Senior Interview Q&A (15 mins)

**Question:** What happens if a user asks the agent about a confidential HR document stored in SharePoint that they don't have permission to view?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

When Microsoft Entra ID authentication is enabled, Copilot Studio uses delegated user permissions (Microsoft Graph / SharePoint search index) so the agent only retrieves and cites SharePoint documents the signed-in user is authorized to read.

</details>

## 4. Quick Self-Check

- **Do you need to manually chunk and embed SharePoint PDFs in Copilot Studio?**  
  *Answer:* No, Copilot Studio indexes and retrieves grounded snippets automatically.
- **Can Dataverse tables be used as Knowledge Sources?**  
  *Answer:* Yes, structured Dataverse tables can be added directly as knowledge.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
