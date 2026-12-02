# Day 13: Views (System, Public, Associated, Lookup & Custom Filters)

**Topic:** Topic 2 — Model-Driven Apps & Power Pages (Week 3)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 12 completed

---

## 1. Concept Guide (From Scratch)

### What are Dataverse Views?
In Canvas Apps, every gallery needs its own `Filter(SortByColumns(...))` formula. In Model-Driven Apps, **Views** are reusable, server-side queries saved directly on the table:
- **Public View:** Appears in the main view dropdown (`Active New Hires`, `Starting This Month`).
- **Associated View:** Used when viewing child records from a parent record's **Related** tab.
- **Lookup View:** Controls which columns and search results appear when a user clicks a Lookup dropdown.
- **Quick Find View:** Controls which columns are indexed and searched when typing into the grid search box.

### Why Views Are Architect-Friendly
- Views execute **100% server-side** (zero 500/2,000 delegation headaches).
- Views support **relative date filters** (`This Month`, `Next 30 Days`, `Older than Today`) and **relative user filters** (`Owner = Current User`).
- Views can pull columns from **related parent tables** (e.g., show `Department.Cost Center` right inside the `New Hire` grid!).

---

## 2. Common Beginner Mistakes to Avoid

1. **Adding 20 columns to a Public View:** Keep views to 5–8 high-value columns so horizontal scrolling isn't needed.
2. **Forgetting to add new views to the Model-Driven App Designer:** By default, if you select "All views" in the App Designer, new views appear automatically; if you selected specific views, you must check the new view in the App Designer and **Publish**.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Build Role-Specific Views for HR & IT
1. **Public View 1 — `Starting This Month` (on `New Hire`):**
   - Open **Tables → New Hire → Views → + New view**.
   - Name: `Starting This Month`.
   - Add columns: `Name` (`ONB-xxxx`), `Full Name`, `Employee Email`, `Department`, `Start Date`, `Status`, `Total Tasks`, `Completed Tasks`.
   - Click **Edit filters** → Add: `Start Date` **This month** (or **Next X days = 30**).
   - **Save and Publish**.
2. **Public View 2 — `My Overdue Tasks` (on `Onboarding Task`):**
   - Open **Tables → Onboarding Task → Views → + New view**.
   - Name: `My Overdue Tasks`.
   - Add columns: `Name`, `New Hire`, `Category`, `Due Date`, `Task Status`.
   - **Edit filters:**
     - `Owner` **Equals current user**
     - AND `Due Date` **Before Today** (or `Older than Today`)
     - AND `Task Status` **Does not equal** `Completed`
   - **Save and Publish**.
3. **Customize the `New Hire` Lookup View:**
   - Open **New Hire Lookup View** and add `Full Name`, `Employee Email`, and `Department` so IT Technicians see who `ONB-0001` is when picking a Lookup!
   - **Save and Publish**, then verify all views in your Model-Driven App.

**Expected Outcome:** HR sees `Starting This Month` with rollup counts, staff see `My Overdue Tasks` filtered dynamically to the signed-in user, and Lookup dropdowns show meaningful employee details.

---

## 4. Quick Self-Check

1. **Which View type controls what columns appear when a user clicks a Lookup field?**  
   *Answer:* The **Lookup View**.
2. **Do Dataverse Views suffer from the 500/2,000 Canvas App delegation limit?**  
   *Answer:* No—Views execute server-side with paging.

---

## 5. Senior Interview Q&A

**Q:** *How do you restrict which records appear in a Lookup dropdown (e.g., only `Pre-boarding` New Hires) without writing JavaScript?*

> **Model Answer:**  
> "Open the Lookup field's properties on the Main Form, disable 'View all views' if needed, and point **Default view** to a custom filtered Public View (e.g., `Pre-boarding New Hires`)—or enable **Related Records Filtering** if the dropdown depends on another lookup like `Department`."
