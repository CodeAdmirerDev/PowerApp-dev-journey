# Day 28: Autonomous Agents (Event-Driven Triggers)

**Track:** Month 2 · Module 3: Copilot Studio & AI Agents (Days 21–30)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Autonomous Agents don't wait for a user to type 'Hi'. They wake up on background events—such as a new Dataverse row, an incoming email, or a SharePoint file upload—reason over instructions, and execute actions or escalate for human approval.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Power Automate handles deterministic 'if-this-then-that' automation. Autonomous Agents handle unstructured events (e.g., parsing a messy vendor onboarding email, checking Dataverse, and drafting an action plan).

## 2. Hands-On Practice Task (45–60 mins)

1. Configure an Event Trigger on your agent: 'When a row is added' on the Dataverse 'New Hire' table.
2. Write agent instructions: when triggered, check the New Hire's Department, look up standard onboarding policies in SharePoint, and post a welcome summary + checklist to the Hiring Manager in Teams.
3. Review the Activity Map in Copilot Studio to inspect how the agent reasoned through the event.

## 3. Senior Interview Q&A (15 mins)

**Question:** How do you decide between building a standard Power Automate flow vs. an Autonomous Agent?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Use Power Automate when the logic is 100% deterministic, structured, and requires predictable cost/latency. Use an Autonomous Agent when the trigger involves unstructured text (emails, PDFs, tickets) requiring semantic classification, knowledge lookup, and dynamic tool orchestration.

</details>

## 4. Quick Self-Check

- **What is the Copilot Studio 'Activity Map' used for?**  
  *Answer:* Tracing every step, knowledge lookup, and tool call an agent made for a trigger or conversation.
- **Should autonomous agents perform destructive actions without human-in-the-loop?**  
  *Answer:* No—use approval steps or Teams adaptive cards for high-impact writes.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
