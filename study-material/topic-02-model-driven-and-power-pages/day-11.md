# Day 11: Model-Driven App Architecture & Site Map Navigation

**Topic:** Topic 2 — Model-Driven Apps & Power Pages (Week 3)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Topic 1 completed (`EmployeeOnboardingHub` solution with 4 Dataverse tables)

---

## 1. Concept Guide (From Scratch)

### Canvas App vs. Model-Driven App (Why Model-Driven Exists)
In a **Canvas App**, you start with a blank rectangle and design every pixel, gallery, sort icon, search bar, and responsive formula yourself. That gives maximum branding freedom—but takes weeks for complex back-office apps.

A **Model-Driven App** is **metadata-driven**:
- You point the app at your **Dataverse tables, Forms, Views, and Dashboards**.
- Power Platform automatically generates a responsive, accessible, enterprise UI with built-in grid search, column filtering, sorting, Excel export, Audit History, and security trimming.

### Understanding the Site Map Hierarchy
The left-hand navigation of a Model-Driven App is controlled by the **Site Map**, which has 3 levels:
1. **Area** (Bottom-left switcher—e.g., `HR Onboarding` vs. `IT & Admin`): Separates major functional personas.
2. **Group** (Collapsible section heading—e.g., `People`, `Operations`, `Setup`).
3. **Subarea** (Clickable item—links to a Dataverse **Table**, **Dashboard**, **Custom Page**, or **URL**).

---

## 2. Common Beginner Mistakes to Avoid

1. **Dumping all 15 tables into one giant Area:** Group tables by persona (`HR Onboarding` vs. `IT & Admin`) so users aren't overwhelmed.
2. **Forgetting to Publish the App after editing:** Saving the Model-Driven App designer only saves a draft—always click **Save and Publish** before clicking **Play**.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Create the `Employee Onboarding Hub` Model-Driven App & Site Map
1. Open [make.powerapps.com](https://make.powerapps.com) → **Solutions → Employee Onboarding Hub**.
2. Click **+ New → App → Model-driven app**.
   - **Name:** `Employee Onboarding Hub`
   - **Description:** `Unified HR & IT Onboarding Portal`
   - Click **Create**.
3. In the Modern App Designer, enable **Areas** in the Navigation settings (click **Navigation** → gear icon or **Show Areas** if hidden).
4. Configure **Area 1: `HR Onboarding`**:
   - **Group:** `Operations`
     - **Subarea 1:** Table → **New Hire**
     - **Subarea 2:** Table → **Onboarding Task**
5. Add **Area 2: `IT & Admin`**:
   - **Group:** `Provisioning`
     - **Subarea 1:** Table → **Equipment Request**
   - **Group:** `Reference Data`
     - **Subarea 2:** Table → **Department**
6. Click **Save** → **Publish** → **Play**.
7. Explore the live app: switch Areas in the bottom-left, search for `Alice`, sort columns, and click **Export to Excel** to see what Model-Driven gives you for free.

**Expected Outcome:** A live, published Model-Driven App with two persona Areas (`HR Onboarding` and `IT & Admin`) displaying your Dataverse tables.

---

## 4. Quick Self-Check

1. **What are the 3 hierarchy levels of a Model-Driven Site Map?**  
   *Answer:* Area → Group → Subarea.
2. **Do you need to write responsive container formulas (`App.Width`) in a Model-Driven App?**  
   *Answer:* No—Model-Driven UI is automatically responsive across desktop, tablet, and mobile.

---

## 5. Senior Interview Q&A

**Q:** *When should an enterprise choose a Model-Driven App over a Canvas App?*

> **Model Answer:**  
> "Choose a Model-Driven App for data-dense, process-driven back-office workloads on Dataverse (HR onboarding, case management, CRM) where rapid delivery, multi-tab forms, complex views, Business Process Flows, and built-in accessibility/security matter more than custom consumer branding. If a specific screen needs bespoke UX, embed a Custom Page inside the Model-Driven App."
