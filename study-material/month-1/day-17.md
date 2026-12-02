# Day 17: Custom Pages (Canvas UI inside Model-Driven)

**Track:** Month 1 · Module 2: Model-Driven Apps & Power Pages (Days 11–20)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Custom Pages are single-screen (or multi-screen) Canvas experiences embedded natively inside a Model-Driven App—as a full Site Map page, a side pane, or a modal dialog—giving you pixel-perfect UI where Model-Driven forms fall short.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> You don't choose 'Canvas OR Model-Driven' anymore. Modern Enterprise Architects build a Model-Driven shell (Converged App) and embed Custom Pages for rich wizards, visual seat maps, or multi-step equipment pickers.

## 2. Hands-On Practice Task (45–60 mins)

1. In your Model-Driven App, add a new Custom Page called 'Quick Equipment Wizard'.
2. Design a clean gallery/form that lets HR select a New Hire and bulk-create 3 standard Equipment Requests (Laptop, Badge, Headset) in one click using ForAll + Patch.
3. Open the Custom Page from a Command Bar button on the New Hire form using `Xrm.Navigation.navigateTo` (or a Site Map link).

## 3. Senior Interview Q&A (15 mins)

**Question:** What is the difference between embedding a Canvas App on a form vs. using a Custom Page in a Model-Driven App?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Custom Pages are first-class converged components inside the Model-Driven App solution: they load faster, support responsive containers natively, can open as modal dialogs or side panes via `navigateTo`, and share the app's session without separate Canvas App licensing/sharing overhead.

</details>

## 4. Quick Self-Check

- **How many screens should a Custom Page ideally have?**  
  *Answer:* Typically 1–3 focused screens for a specific dialog or wizard.
- **Can a Custom Page connect to non-Dataverse connectors (like SharePoint or SQL)?**  
  *Answer:* Yes, Custom Pages support standard Power Apps connectors.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
