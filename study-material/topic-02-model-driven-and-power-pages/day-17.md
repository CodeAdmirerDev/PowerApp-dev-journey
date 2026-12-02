# Day 17: Custom Pages (Canvas UI Inside Model-Driven Apps)

**Topic:** Topic 2 — Model-Driven Apps & Power Pages (Week 4)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 16 completed

---

## 1. Concept Guide (From Scratch)

### The Converged App Pattern
Previously, teams argued: *"Should we build a Canvas App or a Model-Driven App?"* Today, Microsoft's flagship architecture is the **Converged App**:
- Use a **Model-Driven App** as the enterprise shell (Site Map, Forms, Views, BPF, Security).
- Embed **Custom Pages** (Canvas-style screens built with responsive containers and Power Fx) wherever you need bespoke UX—such as a multi-step wizard, visual seat map, or 1-click bulk equipment generator!

### Custom Page vs. Embedded Canvas App
- **Custom Pages** live inside the Model-Driven App's own solution/session, load significantly faster, support responsive containers natively, and can open as **full Site Map pages**, **modal dialogs**, or **side panes**.
- Keep Custom Pages focused (**1–3 screens max** per page).

---

## 2. Common Beginner Mistakes to Avoid

1. **Building a 15-screen Canvas App inside a single Custom Page:** That defeats the purpose of Model-Driven speed. Use Custom Pages only for targeted UX gaps.
2. **Forgetting to turn on Responsive Layout containers:** Use Horizontal/Vertical Containers so the Custom Page scales cleanly inside both desktop dialogs and tablet screens.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Build `Quick Equipment Wizard` Custom Page
1. Open your **Employee Onboarding Hub** Model-Driven App Designer.
2. Click **+ Add page → Custom page → Create a new custom page**.
   - **Name:** `Quick Equipment Wizard`
3. In the Custom Page Canvas studio:
   - Add a **Dropdown** (`drpNewHire`) bound to `'New Hires'` (displaying `Full Name`).
   - Add 3 **Checkboxes**: `chkLaptop` ("Standard Laptop"), `chkBadge` ("Security Badge"), `chkHeadset` ("USB Headset").
   - Add a **Primary Button** ("Provision Selected Equipment") with `OnSelect`:
     ```powerfx
     If(
         chkLaptop.Value,
         Patch('Equipment Requests', Defaults('Equipment Requests'), {
             Name: drpNewHire.Selected.'Full Name' & " - Laptop",
             'New Hire': drpNewHire.Selected,
             'Request Type': 'Request Type (Equipment Requests)'.Laptop,
             'Approval Status': 'Approval Status (Equipment Requests)'.Pending
         })
     );
     If(
         chkBadge.Value,
         Patch('Equipment Requests', Defaults('Equipment Requests'), {
             Name: drpNewHire.Selected.'Full Name' & " - Badge",
             'New Hire': drpNewHire.Selected,
             'Request Type': 'Request Type (Equipment Requests)'.'Security Badge',
             'Approval Status': 'Approval Status (Equipment Requests)'.Pending
         })
     );
     If(
         chkHeadset.Value,
         Patch('Equipment Requests', Defaults('Equipment Requests'), {
             Name: drpNewHire.Selected.'Full Name' & " - Headset",
             'New Hire': drpNewHire.Selected,
             'Request Type': 'Request Type (Equipment Requests)'.Headset,
             'Approval Status': 'Approval Status (Equipment Requests)'.Pending
         })
     );
     Notify("Equipment requests provisioned!", NotificationType.Success)
     ```
4. **Save** and **Publish** the Custom Page, return to the App Designer, verify `Quick Equipment Wizard` appears under **IT & Admin** in the Site Map, then **Save and Publish** the Model-Driven App.
5. **Play** the app, open `Quick Equipment Wizard`, select `Alice Smith`, check all 3 boxes, click **Provision**, and verify the 3 rows appear in `Equipment Requests`!

**Expected Outcome:** A converged Model-Driven App featuring a responsive Canvas-powered `Quick Equipment Wizard` Custom Page.

---

## 4. Quick Self-Check

1. **How many screens should a well-designed Custom Page have?**  
   *Answer:* 1–3 focused screens for a specific dialog, wizard, or dashboard.
2. **Can a Custom Page connect to non-Dataverse data sources (like SharePoint or SQL)?**  
   *Answer:* Yes—Custom Pages support standard Power Apps connectors alongside Dataverse.

---

## 5. Senior Interview Q&A

**Q:** *What is the architectural advantage of a Custom Page over embedding a standalone Canvas App on a Model-Driven form?*

> **Model Answer:**  
> "Custom Pages are native converged components inside the Model-Driven App: they share the app's runtime session (faster load), support `Xrm.Navigation.navigateTo` modal dialogs and side panes, inherit app-level sharing/ALM cleanly, and avoid maintaining a separate standalone Canvas App."
