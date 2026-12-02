# Day 23: Designing Topics (Triggers, Questions, Conditions)

**Track:** Month 2 · Module 3: Copilot Studio & AI Agents (Days 21–30)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Topics are structured conversation flows using Trigger descriptions, Question nodes (capturing typed user input into Variables), Condition branches, and Message/Action nodes.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Think of a Topic like a conversational Power Automate flow—with local Topic variables and Global variables shared across the conversation session.

## 2. Hands-On Practice Task (45–60 mins)

1. Create a Topic 'Check Onboarding Status' with a clear description so Generative Orchestration routes status questions to it.
2. Add a Question node asking for the New Hire's Employee Email (or Auto-Number ONB-XXXX) and store it in `Topic.EmployeeEmail`.
3. Add a Condition node checking if the email ends with your company domain before proceeding.

## 3. Senior Interview Q&A (15 mins)

**Question:** How do Global Variables differ from Topic Variables in Copilot Studio?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Topic variables are scoped to a single topic execution, whereas Global variables persist across the entire user session (e.g., `Global.UserEmail` or `Global.EmployeeRecordId`) so the user isn't asked for their ID repeatedly across different topics.

</details>

## 4. Quick Self-Check

- **What happens if a variable already has a value before a Question node runs?**  
  *Answer:* By default, Copilot Studio skips asking the question unless 'Always ask' is configured.
- **What makes a good Topic description under Generative Orchestration?**  
  *Answer:* A concise, action-oriented sentence explaining what the topic handles and when to use it.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
