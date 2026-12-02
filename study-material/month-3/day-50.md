# Day 50: SPFx Refresher & Microsoft Graph API

**Track:** Month 3 · Module 5: ALM, Governance & Pro-Code (Days 41–50)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

SharePoint Framework (SPFx) builds modern SharePoint/Teams web parts in TypeScript/React and calls Microsoft Graph API (`/users`, `/groups`, `/sites`) via `MSGraphClientV3`. Knowing how SPFx, Graph, and Power Platform coexist makes you a rare hybrid M365 Architect.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> You already have 10 years of SharePoint! Positioning SPFx + Graph alongside Power Platform lets you design solutions that span Intranet portals, Teams tabs, and Dataverse seamlessly.

## 2. Hands-On Practice Task (45–60 mins)

1. Review how SPFx `AadHttpClient` and `MSGraphClientV3` authenticate without storing secrets.
2. Design an integration pattern: an SPFx 'My Onboarding' web part on the SharePoint Intranet that embeds your Copilot Studio agent or queries Dataverse/Graph.
3. Write out the Graph API endpoints needed during onboarding/offboarding (`POST /users`, `POST /groups/{id}/members/$ref`, `POST /users/{id}/revokeSignInSessions`).

## 3. Senior Interview Q&A (15 mins)

**Question:** When would you build an SPFx web part vs. a Power Apps Canvas/Custom Page embedded in SharePoint?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Use SPFx when the UI lives natively inside a SharePoint Intranet page, requires anonymous/unlicensed SharePoint viewer access without Power Apps licensing, or needs deep SharePoint page context/Graph integration. Use Power Apps when rapid CRUD, connectors, and mobile offline/Dataverse workflows are primary.

</details>

## 4. Quick Self-Check

- **Which Microsoft Graph endpoint revokes all active user tokens during offboarding?**  
  *Answer:* POST /users/{id}/revokeSignInSessions.
- **Does SPFx require Power Apps per-user licensing?**  
  *Answer:* No, SPFx runs under standard SharePoint Online / M365 licensing.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
