# Day 50: SPFx Refresher & Microsoft Graph API

**Topic:** Topic 5 — ALM, Governance & Pro-Code (Week 10)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 49 completed

---

## 1. Concept Guide (From Scratch)

### Your Secret Weapon: 10 Years of SharePoint + Modern Power Platform
Most Power Platform developers don't understand SharePoint internals, SPFx, or Microsoft Graph. Combining your **SharePoint Online / SPFx** background with **Dataverse + Copilot Studio** makes you a rare hybrid **M365 Solution Architect**!

### SPFx vs. Power Apps in SharePoint Intranets
- **Use SPFx (TypeScript/React Web Parts):** When the UI lives natively on a SharePoint Intranet home page, needs **zero extra Power Apps per-user licensing** for 5,000 casual intranet readers, or needs deep SharePoint page context / `MSGraphClientV3`.
- **Use Power Apps (Canvas / Model-Driven / Custom Pages):** When building transactional Dataverse CRUD, multi-connector workflows, Business Process Flows, or offline mobile apps.

### Essential Microsoft Graph Endpoints for Onboarding & Offboarding
Microsoft Graph (`https://graph.microsoft.com/v1.0`) is the unified API for Entra ID, Teams, SharePoint, and Outlook:
- **Onboarding:**
  - `POST /users` → Create Entra ID account
  - `POST /groups/{id}/members/$ref` → Add New Hire to Department M365 Group / Teams
- **Offboarding (Security Critical!):**
  - `PATCH /users/{id}` (`{"accountEnabled": false}`) → Disable sign-in
  - `POST /users/{id}/revokeSignInSessions` → Immediately invalidate all active refresh tokens across laptops/phones!

---

## 2. Common Beginner Mistakes to Avoid

1. **Disabling an Entra ID user during offboarding without calling `revokeSignInSessions`:** Existing OAuth refresh tokens can remain valid for up to ~1 hour unless explicitly revoked!
2. **Storing client secrets inside client-side SPFx TypeScript code:** Browser code is public—use `MSGraphClientV3` or `AadHttpClient` (Entra ID delegated permissions) instead.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Test Graph Onboarding/Offboarding Queries in Graph Explorer
1. Open [Microsoft Graph Explorer](https://developer.microsoft.com/en-us/graph/graph-explorer) and sign in with your M365 Dev account (or use the built-in sample tenant).
2. Run these read-only queries to inspect the JSON structures:
   - `GET https://graph.microsoft.com/v1.0/me`
   - `GET https://graph.microsoft.com/v1.0/me/memberOf`
   - `GET https://graph.microsoft.com/v1.0/users?$select=id,displayName,mail,accountEnabled&$top=5`
3. Document in your Capstone notes how an Azure Function (from Topic 4) or SPFx Web Part would call `POST /users/{id}/revokeSignInSessions` during `New Hire.Status = Offboarding`.

**Expected Outcome:** You can bridge SharePoint Intranets (SPFx), Microsoft Graph identity automation, and Dataverse/Power Platform cleanly.

---

## 4. Quick Self-Check

1. **Which Microsoft Graph endpoint immediately invalidates active sessions during employee offboarding?**  
   *Answer:* `POST /users/{id}/revokeSignInSessions`.
2. **Does an SPFx Web Part require Power Apps per-user licensing for intranet viewers?**  
   *Answer:* No—SPFx runs under standard Microsoft 365 / SharePoint Online licensing.

---

## 5. Senior Interview Q&A

**Q:** *When would you build an SPFx Web Part vs. embedding a Power Apps Canvas App on a SharePoint Intranet page?*

> **Model Answer:**  
> "Use **SPFx** when the component sits on a high-traffic SharePoint Intranet page viewed by thousands of employees who shouldn't require Power Apps Premium licenses, or when you need native SharePoint theme/page context and `MSGraphClientV3`. Use **Power Apps** when the workload is transactional Dataverse/connector CRUD with rapid low-code iteration."
