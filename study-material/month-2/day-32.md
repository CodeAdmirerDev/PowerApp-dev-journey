# Day 32: JSON & OData Queries ($select, $filter, $expand)

**Track:** Month 2 · Module 4: Azure & Custom Integrations (Days 31–40)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Dataverse and SharePoint REST APIs use OData v4. Using `$select` (only needed columns), `$filter` (server-side filtering), `$top` (row limit), and `$expand` (fetching parent/child fields in one call) drastically reduces payload size and flow runtimes.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Never use 'List rows' in Power Automate with no `$select` or `$filter` and then loop with Condition actions! Push filtering and column projection down to OData.

## 2. Hands-On Practice Task (45–60 mins)

1. In Power Automate, add a Dataverse 'List rows' action on 'New Hire'.
2. Set Select columns to `obh_name,obh_employeeemail,obh_startdate` and Filter rows to `obh_status eq 850000000` (your Pre-boarding integer value).
3. Use Expand Query (`obh_Department($select=obh_name)`) to pull the Department name in the same query, then parse a sample JSON payload with 'Parse JSON'.

## 3. Senior Interview Q&A (15 mins)

**Question:** Why is specifying `$select` and `$filter` in Dataverse 'List rows' critical for enterprise performance?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Without `$select`, Dataverse returns all 50+ columns (including lookup formatting annotations), bloating memory and slowing JSON parsing. Without `$filter`, Power Automate pulls thousands of rows over the network and wastes Power Platform API requests looping through them.

</details>

## 4. Quick Self-Check

- **What OData parameter retrieves related parent table columns in one call?**  
  *Answer:* $expand.
- **In Dataverse OData `$filter`, do you filter Choice columns by label text or integer value?**  
  *Answer:* By integer value (e.g., obh_status eq 850000000).

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
