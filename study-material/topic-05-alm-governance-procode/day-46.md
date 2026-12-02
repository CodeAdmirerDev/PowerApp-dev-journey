# Day 46: DLP Policies (Data Loss Prevention & Endpoint Filtering)

**Topic:** Topic 5 — ALM, Governance & Pro-Code (Week 10)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 45 completed

---

## 1. Concept Guide (From Scratch)

### How Power Platform DLP Policies Work
A **Data Loss Prevention (DLP)** policy stops sensitive enterprise data from accidentally leaking to unapproved services (e.g., an employee building a flow that reads `New Hire` salaries from Dataverse and tweets them or saves them to personal Dropbox).

Every DLP policy sorts connectors into **3 buckets**:
1. **Business:** Trusted internal data (`Dataverse`, `SharePoint`, `Microsoft Teams`, `Approvals`, `OBH IT Profile Connector`).
2. **Non-Business:** General/low-sensitivity connectors.
   - **Rule:** Connectors in **Business** CANNOT be used in the same app or flow as connectors in **Non-Business**!
3. **Blocked:** Completely banned in the environment (`Twitter/X`, `Dropbox`, `Gmail`, `Facebook`).

### Connector Endpoint Filtering (Pro Architect Control)
Even if you allow the **HTTP** or **SQL Server** connector in `Business`, you can restrict *which URLs* it can call (`Allow: https://*.contoso.com/*`, `Deny: *`) so makers cannot exfiltrate data to `https://evil-site.com`!

---

## 2. Common Beginner Mistakes to Avoid

1. **Putting `Microsoft Dataverse` in `Business` and leaving `Microsoft Teams` or `Approvals` in `Non-Business`:** Every onboarding approval flow will instantly break! Keep all core M365 + Dataverse connectors together in `Business`.
2. **Applying a brand-new strict DLP policy directly to Production without testing:** Always test new DLP policies in a Sandbox/Dev environment or run a **DLP Impact Analysis** first.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Design & Inspect a Strict HR Production DLP Policy
1. Open [admin.powerplatform.microsoft.com](https://admin.powerplatform.microsoft.com) → **Policies → Data policies**.
2. Click **+ New policy** (or inspect an existing policy; you can scope it ONLY to your **Test** environment so you don't disrupt other sandboxes!).
   - **Name:** `OBH - Strict HR Production DLP`
   - **Business group:** Move `Microsoft Dataverse`, `SharePoint`, `Microsoft Teams`, `Approvals`, `Office 365 Outlook`, and your `OBH` Custom Connector here.
   - **Blocked group:** Move `Twitter`, `Dropbox`, `Google Drive`, `Gmail` here.
   - **Endpoint filtering:** Click `HTTP` connector → **Configure connector → Connector endpoints** and observe how `Allow` / `Deny` URL patterns work.
   - **Scope:** Select **Add specific environments** → choose your **Test** environment (or cancel before saving if on a shared org tenant).

**Expected Outcome:** You can architect multi-tier DLP policies with Business/Non-Business isolation and HTTP Endpoint Filtering.

---

## 4. Quick Self-Check

1. **Can a connector in `Business` share data with a connector in `Non-Business` inside the same Power Automate flow?**  
   *Answer:* No—Power Platform blocks/suspends the flow.
2. **How do you allow the `HTTP` connector to call your company API while blocking arbitrary internet URLs?**  
   *Answer:* **Connector Endpoint Filtering** (`Allow: https://api.company.com/*`, `Deny: *`).

---

## 5. Senior Interview Q&A

**Q:** *A maker builds a flow that reads from Dataverse (`Business`) and posts to Slack (`Non-Business`). What happens when you apply the DLP policy?*

> **Model Answer:**  
> "The flow is immediately **suspended/blocked** because Power Platform enforces strict isolation between the `Business` and `Non-Business` data groups within any single app or flow. To unblock an approved integration, the admin must move the approved connector into the same `Business` group (or keep it blocked if unapproved)."
