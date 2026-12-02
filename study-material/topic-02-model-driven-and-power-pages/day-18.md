# Day 18: Client-Side Scripting Basics (`executionContext`, `OnLoad`, `OnSave`)

**Topic:** Topic 2 — Model-Driven Apps & Power Pages (Week 4)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 17 completed

---

## 1. Concept Guide (From Scratch)

### When to Use JavaScript on Model-Driven Forms
Follow the **Low-Code First** hierarchy:
1. **Business Rules** for simple show/hide, required, and field validation.
2. **Power Fx Commanding** for Command Bar buttons.
3. **JavaScript Client API** when you need: regex/format validation, showing/hiding entire **Tabs/Sections**, calling `Xrm.WebApi`, or opening a **Custom Page modal dialog** (`Xrm.Navigation.navigateTo`).

### The Golden Rule: `executionContext.getFormContext()`
Never use `document.getElementById()` (unsupported DOM manipulation) or `Xrm.Page` (deprecated). Always pass **Execution Context as first parameter** and use:
```javascript
var OBH = OBH || {};
OBH.NewHireForm = {
  onLoad: function (executionContext) {
    const formContext = executionContext.getFormContext();
    const emailAttr = formContext.getAttribute("obh_employeeemail");
    // Example: log current email in DevTools console
    console.log("Loaded New Hire:", emailAttr ? emailAttr.getValue() : null);
  },

  onSave: function (executionContext) {
    const formContext = executionContext.getFormContext();
    const email = formContext.getAttribute("obh_employeeemail")?.getValue() || "";
    const blockedDomains = ["@gmail.com", "@yahoo.com", "@hotmail.com"];

    if (blockedDomains.some((d) => email.toLowerCase().endsWith(d))) {
      formContext.ui.setFormNotification(
        "Please enter a corporate email address, not a personal Gmail/Yahoo/Hotmail account.",
        "ERROR",
        "corporate_email_check"
      );
      executionContext.getEventArgs().preventDefault();
    } else {
      formContext.ui.clearFormNotification("corporate_email_check");
    }
  }
};
```

---

## 2. Common Beginner Mistakes to Avoid

1. **Forgetting to check "Pass execution context as first parameter":** Your script will throw `Cannot read properties of undefined (reading 'getFormContext')`.
2. **Using `alert()` instead of `formContext.ui.setFormNotification()` or `Xrm.Navigation.openAlertDialog()`:** Native browser `alert()` blocks the thread and breaks accessibility.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Add `obh_newhire_form.js` Web Resource to `New Hire` Main Form
1. Save the JavaScript snippet above locally as `obh_newhire_form.js` (make sure `obh_employeeemail` matches your exact schema name from Day 4!).
2. Open **Employee Onboarding Hub → + New → More → Web resource**.
   - Upload `obh_newhire_form.js`
   - **Display name:** `New Hire Form Script` · **Name:** `obh_newhire_form.js` · **Type:** `JavaScript (JS)` → **Save**.
3. Open **Tables → New Hire → Forms → Information (Main)**.
4. In the left **Form libraries** pane → **+ Add library** → select `obh_newhire_form.js`.
5. Click **Events** (right pane, with the Form selected):
   - **On Load → + Event handler:** Library = `obh_newhire_form.js`, Function = `OBH.NewHireForm.onLoad`, **Check "Pass execution context as first parameter"** → **Done**.
   - **On Save → + Event handler:** Library = `obh_newhire_form.js`, Function = `OBH.NewHireForm.onSave`, **Check "Pass execution context as first parameter"** → **Done**.
6. **Save and Publish** the form, then **Play** the Model-Driven App and try saving a New Hire with `test@gmail.com`.

**Expected Outcome:** Saving with `@gmail.com` is blocked cleanly with a red Model-Driven form notification banner!

---

## 4. Quick Self-Check

1. **What checkbox must be enabled when binding a JS function to `OnLoad` or `OnSave`?**  
   *Answer:* `Pass execution context as first parameter`.
2. **Which method cancels a form save inside `OnSave`?**  
   *Answer:* `executionContext.getEventArgs().preventDefault()`.

---

## 5. Senior Interview Q&A

**Q:** *Why is `Xrm.Page` deprecated in Dataverse Client Scripting, and what replaces it?*

> **Model Answer:**  
> "`Xrm.Page` relied on a single global form reference, which breaks when multiple forms, Quick Create panels, or modal dialogs are open simultaneously. It is replaced by `executionContext.getFormContext()`, which scopes every script cleanly to the exact form instance that fired the event."
