# Day 29: Authentication & Security (Entra ID)

**Track:** Month 2 · Module 3: Copilot Studio & AI Agents (Days 21–30)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Copilot Studio supports 'No authentication' (public), 'Authenticate with Microsoft' (Teams/M365), and 'Authenticate manually' (Microsoft Entra ID OAuth2). Entra ID auth populates `System.User.Email` and `System.User.AccessToken` for delegated SharePoint/Dataverse access.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Never leave an internal HR or IT agent set to 'No authentication'—anyone with the web link could query internal data. Always enforce Entra ID authentication.

## 2. Hands-On Practice Task (45–60 mins)

1. Verify your agent's Authentication setting is configured for Microsoft Entra ID ('Authenticate with Microsoft' or manual App Registration).
2. Inspect `System.User.DisplayName` and `System.User.Email` inside a greeting topic.
3. Verify that SharePoint Knowledge Source queries respect the signed-in user's permissions.

## 3. Senior Interview Q&A (15 mins)

**Question:** Why is 'Authenticate with Microsoft' required when grounding an agent on internal SharePoint libraries?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

SharePoint knowledge grounding uses the signed-in user's Entra ID token to enforce document-level security trimming. Without user authentication, the agent cannot verify who the user is and cannot safely serve restricted SharePoint files.

</details>

## 4. Quick Self-Check

- **Which system variable holds the signed-in user's email?**  
  *Answer:* System.User.Email.
- **What is the risk of 'No authentication' on a custom website bot?**  
  *Answer:* Any anonymous visitor can invoke the agent's knowledge and actions.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
