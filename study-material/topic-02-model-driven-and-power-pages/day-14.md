# Day 14: Charts & Interactive Dashboards

**Topic:** Topic 2 — Model-Driven Apps & Power Pages (Week 3)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 13 completed (Views created)

---

## 1. Concept Guide (From Scratch)

### Built-In Dataverse Charts
Every Dataverse table can have **Charts** (Bar, Column, Pie, Funnel, Doughnut). Unlike static screenshots, Dataverse Charts:
- Automatically obey the **signed-in user's Security Roles** (an HR Coordinator only sees their Business Unit's numbers).
- Dynamically update when the user switches the **View** (`All New Hires` vs. `Starting This Month`).

### Interactive Dashboards vs. Standard Dashboards
- **Standard Dashboard:** Static grid of up to 6 charts/lists.
- **Interactive Dashboard:** Built for operational managers! Features a **Global Filter** (e.g., Date timeframe), **Visual Filters** (clicking the `Pre-boarding` bar in a chart filters every list stream on the dashboard), and **Multi-stream / Single-stream** queues.

---

## 2. Common Beginner Mistakes to Avoid

1. **Building Power BI reports for simple real-time operational queues:** Power BI Scheduled Refresh has latency and requires Pro/Capacity licensing. Use **Model-Driven Interactive Dashboards** for live Dataverse queues.
2. **Forgetting to add the Dashboard to the Site Map:** Create the Dashboard inside your Solution, then add a **Dashboard Subarea** in the App Designer.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Build Charts & an `HR Operations Dashboard`
1. **Chart 1 (`New Hires by Status`):**
   - Open **Tables → New Hire → Charts → + New chart**.
   - Type: **Column** (or **Bar**).
   - **Legend Entries (Series):** `New Hire` (**Count: All**).
   - **Horizontal (Category) Axis:** `Status`.
   - **Save and Publish**.
2. **Chart 2 (`Tasks by Category`):**
   - Open **Tables → Onboarding Task → Charts → + New chart**.
   - Type: **Pie** or **Doughnut**.
   - Series: `Onboarding Task` (Count) · Category: `Category`.
   - **Save and Publish**.
3. **Create the Dashboard:**
   - In **Employee Onboarding Hub** solution → **+ New → Dashboard → 2-Column Overview** (or **Interactive experience dashboard**).
   - Name: `HR Operations Dashboard`.
   - Add your `New Hires by Status` chart, `Starting This Month` list, `Tasks by Category` chart, and `My Overdue Tasks` list.
   - **Save and Publish**.
4. **Add to Site Map:**
   - Open **Employee Onboarding Hub** Model-Driven App Designer → under `HR Onboarding` Area, add a Subarea → **Dashboard** → `HR Operations Dashboard` (drag it to the top so it's the landing page!).
   - **Save and Publish** → **Play**.

**Expected Outcome:** Opening the Model-Driven App lands on `HR Operations Dashboard` with live charts and actionable queues.

---

## 4. Quick Self-Check

1. **Do Dataverse Charts bypass Security Roles?**  
   *Answer:* No—they respect the signed-in user's Security Roles and selected View.
2. **What is the key advantage of an Interactive Dashboard?**  
   *Answer:* Global date filters and click-to-filter visual charts tied directly to live action streams.

---

## 5. Senior Interview Q&A

**Q:** *When would you recommend a Model-Driven Interactive Dashboard vs. an embedded Power BI report?*

> **Model Answer:**  
> "Use a **Model-Driven Interactive Dashboard** for real-time, actionable operational queues on current Dataverse data where users need to click straight into a record and act on it—with zero extra licensing. Use **Power BI** when you need cross-system aggregation (Dataverse + SAP + SQL), historical trend snapshots, or complex DAX calculations."
