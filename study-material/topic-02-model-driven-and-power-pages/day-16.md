# Day 16: Modern Commanding with Power Fx

**Topic:** Topic 2 — Model-Driven Apps & Power Pages (Week 4)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 15 completed

---

## 1. Concept Guide (From Scratch)

### Replacing Legacy Ribbon XML with Power Fx
Every Model-Driven form and grid has a **Command Bar** at the top (`+ New`, `Delete`, `Refresh`, `Export to Excel`). Historically, adding a custom button required editing complex XML in third-party *Ribbon Workbench* and writing JavaScript.

With **Modern Commanding**, you can add custom buttons directly in the Model-Driven App Designer using **Power Fx**—the exact same formula language you already know from Canvas Apps!
- **Action (`OnSelect`):** Uses `Patch()`, `Notify()`, `Navigate()`, `Launch()`.
- **Visibility (`Visible`):** Uses `Self.Selected.Item` to show/hide buttons dynamically based on record status or user permissions.
- **Locations:** Main Form, Main Grid (supports multi-select via `Self.Selected.AllItems`), Subgrid View, and Associated View.

---

## 2. Common Beginner Mistakes to Avoid

1. **Editing the Command Bar outside your Solution's App Designer:** Modern Commanding creates a **Command Component Library** inside your Solution. Always launch the Command Editor from inside your Solution's Model-Driven App Designer.
2. **Hardcoding Choice integers instead of using the Choice enum:** Use `'Onboarding Status'.'Day 1'` in Power Fx rather than raw `850000001`.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Add a `Mark Ready for Day 1` Power Fx Button
1. Open **Employee Onboarding Hub** → edit your **Employee Onboarding Hub** Model-Driven App.
2. In the left **Pages** pane, hover over **New Hire** → click **`...` → Edit command bar → Edit**.
3. Choose **Main form** → click **Edit**.
4. Click **+ New → Command** (choose **Power Fx** if prompted).
5. Configure the button:
   - **Label:** `Mark Ready for Day 1`
   - **Icon:** Choose a checkmark or rocket icon.
   - **Action (`OnSelect`):**
     ```powerfx
     Patch(
         'New Hires',
         Self.Selected.Item,
         { Status: 'Onboarding Status'.'Day 1' }
     );
     Notify("New Hire marked Ready for Day 1!", NotificationType.Success)
     ```
   - **Visibility (`Show on condition from formula`):**
     ```powerfx
     Self.Selected.Item.Status = 'Onboarding Status'.'Pre-boarding'
     ```
6. Click **Save and Publish** (in the Command Designer), then **Save and Publish** in the App Designer.
7. **Test It:** Open a `Pre-boarding` New Hire → verify the button appears → click it → verify Status changes to `Day 1`, the green toast appears, and the button automatically hides!

**Expected Outcome:** A working, conditional Power Fx Command Bar button that updates Dataverse in one click.

---

## 4. Quick Self-Check

1. **Which Power Fx object references the currently open record in a Main Form command?**  
   *Answer:* `Self.Selected.Item` (and `Self.Selected.AllItems` on a Main Grid).
2. **Where are Modern Commanding Power Fx definitions stored for ALM?**  
   *Answer:* In a Component Library inside your Solution.

---

## 5. Senior Interview Q&A

**Q:** *How do you migrate a legacy Ribbon Workbench button into Modern Commanding, and when would you still choose JavaScript?*

> **Model Answer:**  
> "Simple record updates (`Patch`), notifications, and status-based visibility rules should be rebuilt in Modern Commanding using Power Fx so they are easier to maintain inside the Solution. Keep JavaScript when you need modal/side-pane navigation (`Xrm.Navigation.navigateTo`), complex synchronous validation, or `Xrm.WebApi` calls."
