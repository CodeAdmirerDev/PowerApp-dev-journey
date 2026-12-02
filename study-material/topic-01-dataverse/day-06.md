# Day 6: Keys, Auto-Number & Indexing

**Topic:** Topic 1 — Dataverse Architecture (Week 2)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 5 completed (relationships wired across the 4 tables)

---

## 1. Concept Guide (From Scratch)

### 1. Primary Key (GUID) vs. Primary Name
Every Dataverse row has **two** built-in identifiers:
- **Primary Key (GUID):** A system-generated 128-bit UUID (e.g., `a3f1c8d2-...`). Used internally by APIs and Lookups.
- **Primary Name:** A human-readable text column (e.g., `ONB-0001` or `Alice Smith`) displayed in Lookup dropdowns and page headers.

### 2. Auto-Number Columns
Instead of writing a Power Automate flow to generate `ONB-0001`, `ONB-0002` (which causes race conditions in SharePoint!), Dataverse has native, thread-safe **Auto-Number** formatting on Single line of text columns:
- **String prefixed number:** `ONB-{SEQNUM:4}` → `ONB-0001`, `ONB-0002`
- **Date prefixed number:** `REQ-{DATETIMEUTC:yyyyMMdd}-{SEQNUM:3}`
- **Custom:** Combine prefix + sequence + random string `{RANDSTRING:4}`

### 3. Alternate Keys (Uniqueness + Fast Upserts)
In SharePoint, preventing two rows with the same `Employee Email` requires fragile flow checks. In Dataverse, you define an **Alternate Key** on `Employee Email`:
1. **Enforces uniqueness at the database level** across UI, Excel import, Power Automate, and APIs.
2. **Automatically creates a SQL index** for fast lookups.
3. **Enables Upsert (`PATCH`)** in integrations—external HRIS systems can update a New Hire using their Email without querying for the GUID first!

### 4. Indexing in Dataverse
Dataverse automatically indexes Primary Keys (GUID), Primary Names, Lookup columns, and Alternate Keys. You can also configure **Quick Find** search columns on views so Dataverse indexes columns users search frequently.

---

## 2. Common Beginner Mistakes to Avoid

1. **Creating an Alternate Key on a table that already has duplicate rows:** Key creation runs an asynchronous SQL index job—if duplicates already exist, the Alternate Key status will show **Failed**. Clean duplicates first!
2. **Building custom Power Automate counters for IDs (`Max(ID) + 1`):** Two simultaneous submissions will get the same ID. Always use Dataverse **Auto-Number**.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Configure Auto-Number & Alternate Key on `New Hire`
1. Open **Employee Onboarding Hub** → **Tables → New Hire → Columns**.
2. Click the Primary Name column (usually `Name` / `obh_name`).
   - Change **Data type** from *Single line of text* to **Autonumber**.
   - **Autonumber type:** `String prefixed number`
   - **Prefix:** `ONB` · **Minimum number of digits:** `4` · **Seed value:** `1`
   - Preview should show `ONB-0001`. Click **Save**.
3. Go to **Tables → New Hire → Keys** (under *Schema*).
4. Click **+ New key**:
   - **Display name:** `Unique Employee Email`
   - Check the **Employee Email** (`obh_employeeemail`) column.
   - Click **Save**.
   - Refresh after ~30 seconds until **Status** = **Active**.
5. **Test It:**
   - Go to **New Hire → Edit** (or **New row** in the table data grid).
   - Create a row with `Full Name = Alice Test`, `Employee Email = alice@contoso.com`, `Start Date = 2026-12-15`, `Department = <any>`. Notice `ONB-0001` auto-generates!
   - Try creating a **second** row with the exact same `Employee Email = alice@contoso.com` and verify Dataverse rejects it with a duplicate key error.

**Expected Outcome:** `New Hire` auto-generates `ONB-0001` IDs and strictly rejects duplicate `Employee Email` entries at the database layer.

---

## 4. Quick Self-Check

1. **What is the difference between the Primary Key and Primary Name?**  
   *Answer:* Primary Key is the internal GUID; Primary Name is the human-readable label displayed in Lookups and titles.
2. **What happens if you create an Alternate Key when duplicate values already exist in the table?**  
   *Answer:* The background index creation job fails, and the Key remains inactive until duplicates are removed.

---

## 5. Senior Interview Q&A

**Q:** *How do Alternate Keys improve performance and reliability in Power Automate or Azure integrations?*

> **Model Answer:**  
> "Alternate Keys create a unique SQL index and allow external systems to perform an HTTP `PATCH` (Upsert) directly using the business identifier (e.g., `obh_newhires(obh_employeeemail='alice@contoso.com')`) instead of executing a `GET` query first to find the GUID. This cuts API calls in half and eliminates duplicate-record race conditions."
