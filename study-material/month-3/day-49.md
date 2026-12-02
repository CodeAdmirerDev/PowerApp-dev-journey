# Day 49: PCF (Power Apps Component Framework)

**Track:** Month 3 · Module 5: ALM, Governance & Pro-Code (Days 41–50)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

PCF lets pro-code developers build reusable custom UI controls in TypeScript + React (e.g., an interactive onboarding timeline, signature pad, or masked SSN input) that bind natively to Dataverse fields or datasets in Model-Driven and Canvas Apps.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> If you know React/TypeScript, PCF is how you overcome any UI limitation in Model-Driven or Canvas Apps—while keeping full ALM packaging inside your Solution.

## 2. Hands-On Practice Task (45–60 mins)

1. Scaffold a sample PCF control using `pac pcf init --namespace obh --name OnboardingStepper --template field --framework react`.
2. Inspect `ControlManifest.Input.xml` and `index.ts` (`init`, `updateView`, `getOutputs`).
3. Run `npm start` to preview the control in the local PCF Test Harness.

## 3. Senior Interview Q&A (15 mins)

**Question:** What are the 4 lifecycle methods of a standard PCF control?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

`init` (initializes state and subscribes to events), `updateView` (called whenever Dataverse data or container size changes), `getOutputs` (returns updated bound value back to the host form), and `destroy` (cleanup on unmount).

</details>

## 4. Quick Self-Check

- **What file defines a PCF control's bound properties and resources?**  
  *Answer:* ControlManifest.Input.xml.
- **Can PCF controls be used in both Model-Driven and Canvas Apps?**  
  *Answer:* Yes (though Canvas Apps require enabling the PCF feature and have minor dataset differences).

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
