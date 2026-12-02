# Day 32: JSON & OData Queries (`$select`, `$filter`, `$expand`)

**Topic:** Topic 4 — Azure & Custom Integrations (Week 7)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 31 completed

---

## 1. Concept Guide (From Scratch)

### Why OData Optimization Matters
In Power Automate, a naive Dataverse **List rows** action with blank fields pulls **all 50+ columns** and **up to 5,000 rows** over the network—wasting memory, slowing flows, and burning Power Platform API requests.

Dataverse uses **OData v4** query options built right into **List rows**:
- **`$select` (Select columns):** `obh_name,obh_fullname,obh_employeeemail` — returns ONLY the columns you need.
- **`$filter` (Filter rows):** `obh_status eq 850000000` — filters on the SQL server before sending data. *(Note: Choice columns filter by integer value, strings use single quotes `'value'`.)*
- **`$expand` (Expand Query):** `obh_Department($select=obh_name,obh_costcenter)` — pulls parent lookup columns in the **same** API call instead of doing an extra `Get a row by ID` inside an `Apply to each` loop!
- **`$top` (Row count):** `1` or `10` when you only need a single match.

### `Parse JSON` Action
When an HTTP action returns raw JSON text, add **Parse JSON** (paste a sample payload into *Generate from sample*) so downstream Power Automate actions get strongly typed Dynamic Content!

---

## 2. Common Beginner Mistakes to Avoid

1. **Filtering a Dataverse Choice column by text (`obh_status eq 'Pre-boarding'`):** Dataverse OData requires the **integer** value (`obh_status eq 850000000`).
2. **Putting `Get a row by ID` inside an `Apply to each` loop to fetch `Department.Name`:** Use **Expand Query** on `List rows` to eliminate the extra loop calls!

---

## 3. Hands-On Practice (45–60 mins)

### Task: Build an Optimized OData Query Flow
1. In **Employee Onboarding Hub**, create an Instant Cloud Flow `OBH - Test OData Query` (Manual trigger).
2. Add Dataverse **List rows**:
   - **Table name:** `New Hires`
   - **Select columns:** `obh_name,obh_fullname,obh_employeeemail`
   - **Filter rows:** `obh_status eq 850000000` *(verify your exact integer for `Pre-boarding` in your Global Choice!)*
   - **Expand Query:** `obh_Department($select=obh_name,obh_costcenter)` *(verify your exact Navigation Property schema name—usually `obh_Department` or `obh_department`)*
   - **Sort by:** `obh_startdate asc`
3. Add a **Compose** action referencing `outputs('List_rows')?['body/value']` and **Test** the flow.
4. Inspect the **Outputs** in Run History—notice how small and clean the JSON payload is, including the nested `Department` object!

**Expected Outcome:** A single fast Dataverse query returning projected columns, server-filtered rows, and expanded parent Department details.

---

## 4. Quick Self-Check

1. **Which OData parameter fetches related parent table columns in the same `List rows` call?**  
   *Answer:* `$expand` (Expand Query).
2. **In Dataverse OData `$filter`, do you filter Choice columns by display label or integer value?**  
   *Answer:* Integer value (e.g., `850000000`).

---

## 5. Senior Interview Q&A

**Q:** *Why is specifying `$select` and `$filter` in Dataverse `List rows` critical for enterprise performance?*

> **Model Answer:**  
> "Without `$select`, Dataverse returns every column on the table (including OData formatting annotations), inflating payload size and slowing flow execution. Without `$filter`, Power Automate pulls unnecessary rows across the network and wastes API calls iterating in `Apply to each` loops."
