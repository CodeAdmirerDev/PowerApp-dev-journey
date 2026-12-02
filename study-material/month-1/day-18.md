# Day 18: Client-Side Scripting Basics (Xrm Client API)

**Track:** Month 1 · Module 2: Model-Driven Apps & Power Pages (Days 11–20)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Model-Driven forms expose the JavaScript Client API (`executionContext.getFormContext()`) for `OnLoad`, `OnChange`, and `OnSave` events. It handles dynamic field formatting, regex validation, and calling `Xrm.WebApi`.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Avoid heavy DOM manipulation (`document.getElementById` is unsupported). Always use `formContext.getAttribute()` and `formContext.getControl()`, and reserve JS for what Business Rules and Power Fx Commanding cannot do.

## 2. Hands-On Practice Task (45–60 mins)

1. Write a small JS web resource `obh_newhire_form.js` with an `onLoad(executionContext)` function that reads `formContext.getAttribute('obh_status').getValue()`.
2. Add an `onSave(executionContext)` check that prevents saving if a personal email domain is entered in the Corporate Email field (`eventArgs.preventDefault()`).
3. Upload the JS Web Resource to your solution and bind it to the 'New Hire' Main Form.

## 3. Senior Interview Q&A (15 mins)

**Question:** Why is `Xrm.Page` deprecated, and what should you use instead?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

`Xrm.Page` relied on a global context that breaks when multiple forms or dialogs are open simultaneously. Always check 'Pass execution context as first parameter' and call `executionContext.getFormContext()`.

</details>

## 4. Quick Self-Check

- **What checkbox must be enabled when binding a JS function to a form event?**  
  *Answer:* 'Pass execution context as first parameter'.
- **Which method stops a form from saving during OnSave?**  
  *Answer:* executionContext.getEventArgs().preventDefault().

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
