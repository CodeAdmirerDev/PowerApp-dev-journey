# Day 25: Generative Answers & Moderation

**Track:** Month 2 · Module 3: Copilot Studio & AI Agents (Days 21–30)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Generative Answers synthesize grounded responses from Knowledge Sources with inline citations. Architects tune Content Moderation levels (Low/Medium/High) and custom system instructions to control tone, fallback behavior, and strictness.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Never deploy an unmoderated LLM. Architects configure High/Medium moderation for HR/Legal bots and instruct the model to say 'I don't have that policy on file—let me connect you to HR' rather than guessing.

## 2. Hands-On Practice Task (45–60 mins)

1. Configure the Conversational Boosting / Generative Answers node to cite SharePoint sources explicitly.
2. Set Content Moderation to 'Medium' or 'High' for HR policy accuracy.
3. Test asking an out-of-scope question (e.g., 'What is the stock price of Microsoft?') and verify the agent politely declines and stays grounded.

## 3. Senior Interview Q&A (15 mins)

**Question:** How do you prevent an HR Copilot Studio agent from hallucinating company leave policies?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Disable general web knowledge, restrict Knowledge Sources strictly to approved SharePoint HR libraries, set Content Moderation to High, add system instructions forbidding speculation, and enable source citations so employees can click through to the official PDF.

</details>

## 4. Quick Self-Check

- **What does Content Moderation control?**  
  *Answer:* The trade-off between answer completeness and strict grounding/safety filtering.
- **Why disable 'Allow the AI to use its own general knowledge' for HR bots?**  
  *Answer:* To ensure answers come strictly from verified internal policies, not generic internet training data.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
