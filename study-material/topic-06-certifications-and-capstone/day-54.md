# Day 54: PL-600 Drill 2 — Security Modeling, Teams & Data Migration Runbook

**Topic:** Topic 6 — PL-400 / PL-600 Certification & Capstone Polish (Week 11)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 53 completed

---

## 1. Concept Guide (Exam & Architect Essentials)

### Owner Teams vs. Access Teams (PL-600 Classic Question)
- **Owner Team:** Owns records directly and holds Security Roles (great for static departments like `HR Operations` or `IT Tier 2`).
- **Access Team:** Does **not** own records or hold Security Roles—instead, users are dynamically added/removed to share a **single specific record** (great when 50,000 records each need ad-hoc cross-BU collaboration without creating 50,000 Owner Teams!).

### Enterprise Data Migration Runbook (SharePoint → Dataverse)
When migrating 200,000 legacy records into Dataverse, **order and throttling** are everything:
1. **Pre-Migration:** **Disable** non-essential Power Automate flows and async plugins! *(Otherwise, migrating 50,000 legacy `New Hires` will send 50,000 welcome emails!)*
2. **Load Sequence (Parent → Child):**
   - Step 1: Reference tables (`Departments`)
   - Step 2: `Users` / `Contacts`
   - Step 3: Parent transactional tables (`New Hires`)
   - Step 4: Child tables (`Onboarding Tasks`, `Equipment Requests`)
3. **Use Alternate Keys + Batching:** Upsert via Azure Data Factory / SSIS KingswaySoft / `pac data` using Alternate Keys for idempotent re-runs.
4. **Post-Migration:** Re-enable flows/plugins, trigger Rollup recalculations, and run row-count + checksum validation.

---

## 2. Common Exam Traps to Avoid

1. **Leaving onboarding notification flows enabled during historical data migration:** Always disable automation during bulk load!
2. **Loading child `Onboarding Tasks` before `New Hires`:** Fails foreign-key Lookup resolution.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Complete PL-600 Security/Migration Drill & Write Your Runbook
1. Complete 25–30 PL-600 questions on **Security Architecture (BUs, Owner vs. Access Teams, Field Security)** and **Data Migration**.
2. Write a **SharePoint-to-Dataverse Migration Runbook** (5 steps) for a legacy SharePoint Onboarding List moving into your `EmployeeOnboardingHub` tables (`Department` → `New Hire` → `Onboarding Task` / `Equipment Request`), explicitly listing which flows must be turned OFF during the cutover window.

**Expected Outcome:** You can design multi-BU security models and zero-incident enterprise data migrations.

---

## 4. Quick Self-Check

1. **When should you use an Access Team instead of an Owner Team?**  
   *Answer:* When users need ad-hoc, record-by-record sharing across Business Units without creating thousands of permanent Owner Teams.
2. **Why must you disable Power Automate flows before a bulk historical data migration into Dataverse?**  
   *Answer:* To prevent triggering thousands of unwanted emails/approvals and hitting API throttling limits.

---

## 5. Senior Interview Q&A

**Q:** *You are migrating 200,000 legacy records from SharePoint Lists into Dataverse. What steps do you take to maximize speed and prevent side effects?*

> **Model Answer:**  
> "First, disable non-essential Power Automate flows and async plugins during the cutover window. Second, load tables in strict dependency order (Parents like `Department` before Children like `New Hire` and `Tasks`). Third, use **Alternate Keys** for idempotent Upserts and batch writes via Azure Data Factory or SSIS. Finally, re-enable automation and validate row counts."
