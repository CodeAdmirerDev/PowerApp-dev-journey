# Day 26: Agent Actions / Tools (Power Automate + Dataverse)

**Track:** Month 2 · Module 3: Copilot Studio & AI Agents (Days 21–30)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Actions (Tools) let the agent read and write live enterprise data—by invoking Power Automate Agent Flows, Dataverse connectors, or REST APIs—and return structured outputs back to the conversation.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> In Canvas Apps, you call `Flow.Run()` on button click. In Copilot Studio, the LLM itself decides when to call your Power Automate flow and supplies the input parameters extracted from the chat!

## 2. Hands-On Practice Task (45–60 mins)

1. Build a Power Automate flow triggered by 'When an agent calls a flow' that accepts `EmployeeEmail` and `EquipmentType`, looks up the New Hire in Dataverse, and creates an 'Equipment Request' row.
2. Return the generated Request ID and Status back to Copilot Studio.
3. Register the flow as an Agent Action in 'New Hire Buddy' with clear input/output descriptions.

## 3. Senior Interview Q&A (15 mins)

**Question:** What makes a Power Automate flow eligible to be called as a Copilot Studio Agent Action, and what latency limit must you watch?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

It must use the 'When an agent calls a flow' (or Skills/Copilot Studio) trigger and 'Respond to the agent' action, live in the same Dataverse environment/solution, and complete synchronously within the ~100-second connector timeout (ideally <10s for good chat UX).

</details>

## 4. Quick Self-Check

- **Why are clear parameter descriptions critical on Agent Actions?**  
  *Answer:* The Generative Orchestrator uses them to map chat context into the right flow inputs.
- **What should you do if an action takes >30 seconds?**  
  *Answer:* Acknowledge immediately, run the heavy work asynchronously, and notify the user in Teams later.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
