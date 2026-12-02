# Day 19: Power Pages Fundamentals (External Candidate Portal)

**Topic:** Topic 2 — Model-Driven Apps & Power Pages (Week 4)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 18 completed

---

## 1. Concept Guide (From Scratch)

### Why Power Pages Exists
Your Model-Driven App is for **internal licensed employees** (HR and IT). What if **external job candidates** (who do not have your company's Microsoft 365 account or Power Apps license) need to confirm their shipping address and laptop preference before Day 1?

- In SharePoint, external sharing is clunky and awkward for structured forms.
- **Power Pages** is Microsoft's external-facing web portal platform. It reads and writes **directly to your Dataverse tables** by reusing Dataverse **Forms** and **Views**—no sync jobs required!

### Licensing Mindset (Architect Key Point)
- Internal users (Canvas / Model-Driven) use **Per-User** or **Per-App** licensing.
- External Power Pages users use **Capacity-based licensing** (Authenticated Users/month or Anonymous Users/month)—making it affordable for thousands of candidates, vendors, or citizens.

---

## 2. Common Beginner Mistakes to Avoid

1. **Exposing the full internal `Information` Main Form on Power Pages:** Never put internal-only fields like `Base Salary` or `Manager Notes` on an external portal! Create a dedicated **`Portal Pre-Boarding Form`** on the table with only the safe fields.
2. **Creating a Power Pages site outside your Solution:** Add the site (or configure Enhanced Data Model) inside your `EmployeeOnboardingHub` solution for clean ALM later.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Build the `Candidate Pre-Boarding Portal` Page
1. Open [make.powerpages.microsoft.com](https://make.powerpages.microsoft.com) and select your **Developer** environment.
2. Create a new site (choose **Blank page** or **Starter layout** template) named `Candidate Pre-Boarding Portal`.
3. **First, create a safe Dataverse Form for candidates:**
   - In `make.powerapps.com` → **Tables → Equipment Request → Forms → + New form → Main Form** named `Portal Equipment Form`.
   - Include ONLY: `Name` (Request Title), `Request Type`, `OS Preference`. **Save and Publish**.
4. Back in **Power Pages Design Studio**:
   - Create a new page named `Pre-Boarding Equipment`.
   - Click **+ Component → Form → + New form**.
   - **Table:** `Equipment Request` · **Form:** `Portal Equipment Form` · **Mode:** `Insert` (creates new record).
   - Click **Permissions** (we will lock this down properly in Day 20!).
5. Click **Preview → Desktop** to view your live external portal page.

**Expected Outcome:** You have a live Power Pages website rendering a Dataverse Form backed directly by `Equipment Request`.

---

## 4. Quick Self-Check

1. **Does Power Pages replicate data into a separate portal database?**  
   *Answer:* No—it reads and writes directly to Dataverse tables in real time.
2. **Why should you create a dedicated Dataverse Form for Power Pages instead of reusing the internal HR Main Form?**  
   *Answer:* To ensure sensitive internal fields (`Base Salary`, internal notes) are never exposed on the external page.

---

## 5. Senior Interview Q&A

**Q:** *How does Power Pages licensing differ from internal Canvas or Model-Driven App licensing?*

> **Model Answer:**  
> "Internal apps require per-user or per-app Power Apps licenses. Power Pages uses monthly capacity packs based on **Authenticated Users** (signed-in external users) or **Anonymous Users**, allowing enterprises to serve thousands of external candidates or customers without buying M365/Power Apps user licenses for each one."
