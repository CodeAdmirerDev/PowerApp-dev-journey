# Day 16: Modern Commanding with Power Fx

**Track:** Month 1 · Module 2: Model-Driven Apps & Power Pages (Days 11–20)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Modern Commanding lets you add custom buttons to the Model-Driven Command Bar (Main Form, Main Grid, Subgrid) using Power Fx formulas for both Action (OnSelect) and Visibility—replacing legacy Ribbon Workbench XML.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Your Canvas App Power Fx skills transfer directly here! Instead of writing complex JavaScript + Ribbon XML, you use Power Fx Patch(), Notify(), and Self.Selected.Item.

## 2. Hands-On Practice Task (45–60 mins)

1. Open the Model-Driven App Designer and edit the Command Bar for the 'New Hire' Main Form.
2. Add a custom button 'Mark Ready for Day 1' that uses Power Fx Patch() to update Status = 'Day 1' and calls Notify('New Hire marked ready!', NotificationType.Success).
3. Set the Visibility formula so the button only appears when `Self.Selected.Item.Status = 'Pre-boarding'`.

## 3. Senior Interview Q&A (15 mins)

**Question:** How do you migrate a legacy Ribbon Workbench button into Modern Commanding, and when would you still need JavaScript?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Recreate simple Patch, Navigate, or Visibility rules using Power Fx in the Command Designer (which stores a Component Library in the solution). You still use JavaScript when you need complex DOM/dialog interactions (`Xrm.Navigation.navigateTo`), synchronous web API calls, or custom external integrations.

</details>

## 4. Quick Self-Check

- **Which object references the current record in a Power Fx command button?**  
  *Answer:* Self.Selected.Item.
- **Where are Power Fx command bar customizations stored?**  
  *Answer:* Inside a Command Component Library inside your Solution.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
