# Day 27: Adaptive Cards in Agent Chats

**Track:** Month 2 · Module 3: Copilot Studio & AI Agents (Days 21–30)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Adaptive Cards are platform-agnostic JSON UI cards rendered natively inside Copilot Studio, Microsoft Teams, and Web Chat—perfect for structured intake forms, confirmation summaries, and status cards.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Instead of 6 back-and-forth text questions for an Equipment Request, send one Adaptive Card with dropdowns and a Submit button directly inside the chat.

## 2. Hands-On Practice Task (45–60 mins)

1. Design an Adaptive Card JSON (using adaptivecards.io/designer) showing a New Hire's Onboarding Progress (Total Tasks, Completed Tasks, Status badge).
2. Add an Adaptive Card node in your 'Check Onboarding Status' topic bound dynamically via Power Fx to the Dataverse flow outputs.
3. Test rendering the card in the Copilot Studio Test Pane.

## 3. Senior Interview Q&A (15 mins)

**Question:** Why use Adaptive Cards in Copilot Studio instead of plain Markdown messages?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Adaptive Cards provide rich structured layouts (columns, badges, action buttons, input forms) that render natively in MS Teams and web chat, reducing multi-turn friction and capturing validated inputs in a single submission.

</details>

## 4. Quick Self-Check

- **What language is used to bind dynamic variables inside Copilot Studio Adaptive Cards?**  
  *Answer:* Power Fx (Formula mode in the Adaptive Card JSON editor).
- **Where do Adaptive Cards render best?**  
  *Answer:* Microsoft Teams, Copilot Studio web chat, and Outlook Actionable Messages.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
