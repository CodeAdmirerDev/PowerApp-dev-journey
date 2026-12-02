# Day 21: Copilot Studio Architecture (Generative vs. Classic)

**Track:** Month 2 · Module 3: Copilot Studio & AI Agents (Days 21–30)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Microsoft Copilot Studio enables building enterprise AI agents that combine Generative Orchestration (LLM dynamically selecting tools, knowledge, and topics) with Classic deterministic Topic trees for compliance-critical workflows.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Earlier chatbots relied on rigid keyword triggers. Modern Copilot Studio uses Generative Orchestration to reason over user intent, chain multiple Actions/Knowledge sources, and fall back to deterministic Topics only when strict step-by-step control is required.

## 2. Hands-On Practice Task (45–60 mins)

1. Open copilotstudio.microsoft.com in your Developer/Trial environment and create a new agent named 'New Hire Buddy'.
2. Enable Generative Orchestration in Settings -> Generative AI.
3. Write a clear Agent Description and System Instructions defining its persona as an HR & IT Onboarding Assistant.

## 3. Senior Interview Q&A (15 mins)

**Question:** When should you use Generative Orchestration vs. Classic deterministic Topics in Copilot Studio?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Use Generative Orchestration for open-ended Q&A, multi-intent routing, and dynamic tool selection. Use deterministic Classic Topics for regulated, auditable, or exact-sequence flows (e.g., offboarding legal acknowledgments or PII verification) where you cannot risk LLM phrasing drift.

</details>

## 4. Quick Self-Check

- **What does Generative Orchestration replace?**  
  *Answer:* Manual NLU trigger-phrase matching for routing between topics, actions, and knowledge.
- **Why write a detailed Agent Description & Tool Description?**  
  *Answer:* The orchestrator LLM reads those descriptions to decide when to invoke each tool or topic.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
