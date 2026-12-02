# Day 49: PCF (Power Apps Component Framework — TypeScript/React)

**Topic:** Topic 5 — ALM, Governance & Pro-Code (Week 10)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 48 completed (`pac CLI` + Node.js LTS)

---

## 1. Concept Guide (From Scratch)

### When Low-Code UI Hits a Wall → Build a PCF Control
Out-of-the-box Model-Driven fields are great for text, dates, and lookups. But what if HR wants an **interactive visual Onboarding Progress Stepper**, a **signature pad**, or a **masked SSN input** directly bound to a Dataverse column?

**PCF (Power Apps Component Framework)** lets pro-code developers build custom UI controls in **TypeScript + React** that:
- Bind natively to Dataverse fields or datasets (views/subgrids).
- Package cleanly inside your **Dataverse Solution** (just like a Web Resource or Form!).
- Work in both **Model-Driven Apps** and **Canvas Apps / Custom Pages**.

### The 4 PCF Lifecycle Methods (`index.ts`)
1. `init(context, notifyOutputChanged, state, container)`: Runs once on load; initializes state and subscribes to DOM/React events.
2. `updateView(context)`: Runs whenever Dataverse data, form mode (read-only/edit), or container size changes.
3. `getOutputs()`: Returns the updated value back to the Dataverse form when `notifyOutputChanged()` is called.
4. `destroy()`: Cleans up React roots / event listeners when the user navigates away.

---

## 2. Common Beginner Mistakes to Avoid

1. **Ignoring `context.mode.isControlDisabled` in `updateView`:** If a user lacks Write permissions or the record is Read-Only, your PCF control must render disabled!
2. **Bundling massive external libraries without Fluent UI / Virtual Controls:** Use **React Virtual Controls** (`--framework react`) so PCF reuses Power Apps' built-in React & Fluent UI runtime—cutting bundle size by 80%!

---

## 3. Hands-On Practice (45–60 mins)

### Task: Scaffold & Preview a React PCF Control (`OnboardingStepper`)
1. In a scratch folder (outside `solutions/` or in `pcf/OnboardingStepper`), run:
   ```powershell
   mkdir pcf-onboarding-stepper; cd pcf-onboarding-stepper
   pac pcf init --namespace obh --name OnboardingStepper --template field --framework react
   npm install
   ```
2. Open the generated files in VS Code:
   - **`ControlManifest.Input.xml`:** Notice `<property name="sampleProperty" of-type="SingleLine.Text" usage="bound" required="true" />`.
   - **`index.ts`:** Inspect `init`, `updateView`, `getOutputs`, and `destroy`.
3. Run the local **PCF Test Harness**:
   ```powershell
   npm start
   ```
   A browser tab opens showing your live React control with a right-hand property panel where you can test changing bound values and container widths!

**Expected Outcome:** You have scaffolded, inspected, and tested a React PCF control in the local PCF Test Harness.

---

## 4. Quick Self-Check

1. **What are the 4 lifecycle methods of a PCF control?**  
   *Answer:* `init`, `updateView`, `getOutputs`, `destroy`.
2. **Which file defines a PCF control's bound Dataverse properties and required features?**  
   *Answer:* `ControlManifest.Input.xml`.

---

## 5. Senior Interview Q&A

**Q:** *What is the difference between a standard PCF control and a React Virtual PCF control (`--framework react`), and why do Architects prefer Virtual controls?*

> **Model Answer:**  
> "Standard PCF controls bundle their own copy of React and UI libraries into every control, bloating form load times. React Virtual PCF controls share the Power Apps platform's built-in React and Fluent UI runtime—drastically reducing bundle size and improving Model-Driven and Canvas App performance."
