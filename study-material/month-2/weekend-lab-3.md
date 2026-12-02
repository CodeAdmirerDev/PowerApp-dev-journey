# Weekend Lab 3: Build the 'New Hire Buddy' AI Agent (SharePoint + Dataverse)

**Track:** Month 2 · Module 3: Copilot Studio & AI Agents (Days 21–30)  
**Estimated Time:** 4 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Deliver an end-to-end AI Agent grounded in SharePoint HR policy documents that can check onboarding status and log IT Equipment Requests directly into Dataverse, deployed to Microsoft Teams.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> You've bridged SharePoint knowledge, Dataverse transactional data, Power Automate actions, and Generative AI into one unified employee experience.

## 2. Hands-On Practice Task (4 Hours)

1. Verify SharePoint 'HR Onboarding Policies' library is connected as a Knowledge Source with Entra ID auth.
2. Verify the 'Log Equipment Request' Power Automate Agent Flow creates a real row in your Dataverse 'Equipment Request' table linked to the New Hire.
3. Verify the 'Check Onboarding Status' topic renders an Adaptive Card with live Rollup task counts from Dataverse.
4. Publish to Microsoft Teams, test 3 scenarios (HR policy Q&A, Status Adaptive Card, Equipment Request creation), and verify the new row appears in your Model-Driven App.

## 3. Senior Interview Q&A (15 mins)

**Question:** Describe how your 'New Hire Buddy' agent combines unstructured SharePoint knowledge with structured Dataverse actions.

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

SharePoint document libraries serve as permission-trimmed Knowledge Sources for policy Q&A via Generative Answers, while Power Automate Agent Flows connect the Generative Orchestrator to Dataverse for real-time status lookups (rendered as Adaptive Cards) and transactional Equipment Request creation.

</details>

## 4. Quick Self-Check

- **Does asking an HR policy question return a citation to your SharePoint doc?**  
  *Answer:* Test in Teams / Test Pane.
- **Does requesting a laptop via chat create a row in Dataverse visible in your Model-Driven App?**  
  *Answer:* Verify in the Equipment Requests view.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
