# Day 42: Environment Variables & Connection References

**Topic:** Topic 5 — ALM, Governance & Pro-Code (Week 9)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 41 completed

---

## 1. Concept Guide (From Scratch)

### Why Parameterize Everything Before Deployment?
Suppose your Power Automate flow points to `https://contoso.sharepoint.com/sites/HR-Dev` and uses *your personal* Microsoft 365 connection. When you deploy to **Production**:
- If the URL is hardcoded, Prod will write to the **Dev** SharePoint site!
- If you edit the flow in Prod to change the URL, you create an **Active Unmanaged Layer** (breaking ALM!).

Power Platform solves this with two solution components:
1. **Environment Variables:** Store environment-specific config (`SharePoint Site URL`, `IT Alerts Teams Channel ID`, `API Base URL`, or `Azure Key Vault Secret`). When importing into Test/Prod, you supply the Test/Prod value **without editing the flow**.
2. **Connection References:** A pointer inside your Solution (`OBH - Dataverse Connection`, `OBH - SharePoint Connection`). Flows and Apps bind to the Connection Reference, and during deployment you map it to a **Service Account / Service Principal connection** in Test/Prod.

---

## 2. Common Beginner Mistakes to Avoid

1. **Leaving a Dev `Current Value` inside an Environment Variable when exporting:** Always click **`...` → Remove from this solution** on the **Current Value** before exporting so Test/Prod prompts for (or uses) its own value instead of inheriting Dev's!
2. **Creating 10 duplicate Connection References for Dataverse:** Keep **1 Connection Reference per connector type** per solution so deployment mapping stays clean.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Parameterize `EmployeeOnboardingHub`
1. Open **Solutions → Employee Onboarding Hub → + New → More → Environment variable**.
   - **Display name:** `HR Policy SharePoint Site`
   - **Name:** `obh_HRPolicySharePointSite`
   - **Data type:** `Text` (or `Data source` → SharePoint)
   - Set **Current Value** to your Dev SharePoint URL → **Save**.
2. Create a second Environment Variable: `obh_ITAlertsTeamsChannelId` (`Text`).
3. Inspect **Connection References** inside your solution:
   - Verify you have clean, named Connection References (e.g., `OBH - Dataverse`, `OBH - SharePoint`, `OBH - Teams`).
   - Open your flows (`OBH - Provision IT Profile`, `OBH - Agent: Get Onboarding Status`) and verify every action uses those Connection References and references your Environment Variable instead of hardcoded URLs.
4. *(Crucial ALM habit)* Before exporting, open `obh_HRPolicySharePointSite` → under **Current Value**, click **`...` → Remove from this solution** (leave Default Value blank or generic).

**Expected Outcome:** Your solution is 100% environment-agnostic—ready for automated Dev → Test → Prod deployment.

---

## 4. Quick Self-Check

1. **What should you do with an Environment Variable's `Current Value` before exporting a solution from Dev?**  
   *Answer:* Remove the Current Value from the solution (`Remove from this solution`) so Test/Prod isn't accidentally pointed at Dev.
2. **Who should own production Connection References?**  
   *Answer:* A dedicated **Service Principal** or **Service Account**, never a personal employee account.

---

## 5. Senior Interview Q&A

**Q:** *Why do Connection References fail or become messy during enterprise deployments if a solution has 15 different connections to the same connector?*

> **Model Answer:**  
> "Every Connection Reference must be bound to an active connection in the target environment during deployment. Having 15 redundant Connection References for Dataverse or SharePoint creates operational overhead and risks hitting connector/flow limits. Standardize on **one Connection Reference per connector** (owned by a Service Principal) across the solution."
