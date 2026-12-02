# Day 7: Business Rules (Server-Side `Entity` vs. Form-Level)

**Topic:** Topic 1 — Dataverse Architecture (Week 2)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 6 completed (`New Hire` keys & auto-number active)

---

## 1. Concept Guide (From Scratch)

### What are Dataverse Business Rules?
In Canvas Apps, you write `If(Dropdown.Selected.Value = "Offboarding", DisplayMode.Edit, DisplayMode.Disabled)` on individual screens. The problem? If a Power Automate flow, Excel import, or another app writes to the table, **your Canvas App validation is completely bypassed**.

**Dataverse Business Rules** provide no-code, visual `If / Else` logic directly on the table. You can:
- **Show an error message** (blocks saving!)
- **Set field value** or **Set default value**
- **Set business required** (conditionally require a column)
- **Set visibility** (Show/Hide on Model-Driven forms)
- **Lock / Unlock** a field on Model-Driven forms

### Scope: The Crucial Difference (`Entity` vs. `All Forms`)
In the top-right corner of the Business Rule designer, there is a **Scope** dropdown:
- **`Entity` (Server-Side):** Runs on the Dataverse server for **data actions** (Validation errors, Set value, Set default value). Even Power Automate, APIs, and Canvas Apps obey `Show error message`! *(Note: UI-only actions like Show/Hide or Lock/Unlock still only affect Model-Driven forms.)*
- **`All Forms` / Specific Form (Client-Side):** Runs **only** inside Model-Driven App forms in the browser.

### Limitations to Know
- Business Rules **cannot** read columns from a related parent table (e.g., `Department.CostCenter`)—they only see columns on the current table.
- Business Rules **cannot** show/hide entire Form Tabs or Sections (you need JavaScript for that).

---

## 2. Common Beginner Mistakes to Avoid

1. **Forgetting to click `Activate` after `Save`:** A saved Business Rule is just a Draft and does nothing until you click **Activate**.
2. **Using `Show/Hide` in a Business Rule to "secure" sensitive data:** Hiding a field on a form does NOT hide it in Views, Export to Excel, or Power Automate. Use **Column-Level Security** (Day 10) for real data protection.
3. **Leaving Scope on `All Forms` for data validation:** Always switch Scope to **`Entity`** for validation rules so APIs and flows cannot insert bad data.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Build 2 Business Rules (1 Server-Side Validation, 1 Form-Level UI)
1. **Rule 1 — Offboarding Date Validation (`Entity` Scope):**
   - Open **Employee Onboarding Hub → Tables → New Hire → Business rules → + Add business rule**.
   - Set **Scope** (top right) to **Entity**.
   - Name it: `Validate Offboarding Last Working Day`.
   - **Condition:** `Status` **Equals** `Offboarding` AND `Last Working Day` **Does not contain data**.
     - **True Branch Action:** Drag **Set Business Required** → `Last Working Day` = `Required`.
     - **True Branch Action 2:** Add **Show Error Message** on `Last Working Day`: `"Last Working Day is required when Status is Offboarding."`
   - Add an **Else If** branch: `Last Working Day` **Contains data** AND `Last Working Day` **Is less than** `[Field] Start Date`.
     - **Action:** **Show Error Message** on `Last Working Day`: `"Last Working Day cannot be earlier than Start Date."`
   - Click **Validate** → **Save** → **Activate**.
2. **Rule 2 — Laptop OS Requirement (`All Forms` Scope):**
   - Open **Tables → Equipment Request → Business rules → + Add business rule**.
   - Leave **Scope** = **All Forms**.
   - Name it: `Require OS for Laptop Requests`.
   - **Condition:** `Request Type` **Equals** `Laptop`.
     - **True:** **Set Visibility** (`OS Preference` = `Show`) + **Set Business Required** (`OS Preference` = `Required`).
     - **False (Else):** **Set Visibility** (`OS Preference` = `Hide`) + **Set Business Required** (`OS Preference` = `Not Required`).
   - **Validate** → **Save** → **Activate**.

**Expected Outcome:** Both Business Rules are **Activated**; `New Hire` rejects invalid offboarding dates server-side, and `Equipment Request` dynamically shows/requires `OS Preference` only for Laptops.

---

## 4. Quick Self-Check

1. **What must you click after saving a Business Rule for it to take effect?**  
   *Answer:* **Activate**.
2. **Which Scope makes a Business Rule's validation error execute even when a Power Automate flow creates a row?**  
   *Answer:* **Entity** scope.

---

## 5. Senior Interview Q&A

**Q:** *You built a Business Rule to hide a 'Termination Reason' field, but users can still see it in Export to Excel and Power Automate. Why?*

> **Model Answer:**  
> "Business Rule `Set Visibility` actions only execute client-side on Model-Driven forms—they do not enforce security at the Dataverse API or query layer. To protect sensitive columns across Views, Excel exports, Canvas Apps, and Power Automate, you must enable Column-Level Security and assign a Field Security Profile."
