# Day 20: Power Pages Security (Table Permissions, Web Roles & External Auth)

**Topic:** Topic 2 — Model-Driven Apps & Power Pages (Week 4)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 19 completed (Power Pages site created)

---

## 1. Concept Guide (From Scratch)

### Internal Security Roles ≠ Power Pages Security
External portal users are stored in Dataverse's standard **`Contact`** table—they do **not** have internal Dataverse Security Roles. Instead, Power Pages enforces security through two layers:

1. **Web Roles:** Groups assigned to portal users:
   - `Anonymous Users` (unauthenticated visitors)
   - `Authenticated Users` (any signed-in Contact)
   - Custom Web Roles (e.g., `External Candidate`)
2. **Table Permissions:** Define what rows a Web Role can `Read / Write / Create / Delete` on a Dataverse table, using **Access Type (Scope)**:
   - **Global:** All rows in the table *(DANGEROUS for PII—only use for public reference lists like `Job Openings` or `Departments`)*.
   - **Contact:** Only rows linked to the signed-in user's `Contact` record!
   - **Account:** Only rows linked to the signed-in user's parent `Account` (great for B2B vendor portals).
   - **Parent:** Inherits access from a parent Table Permission (e.g., `Equipment Request` via `New Hire`).
   - **Self:** Allows the user to read/update their own `Contact` profile.

---

## 2. Common Beginner Mistakes to Avoid

1. **Granting `Global` Read permission to `Anonymous Users`:** Anyone on the internet can query the Power Pages OData endpoint and scrape all employee/candidate emails!
2. **Forgetting to check `Table Permissions` on a new Basic Form:** Without a matching Table Permission, the portal shows `"You don't have permissions to view these records"`.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Lock Down Your Candidate Portal with Least-Privilege Security
1. Open **Power Pages Design Studio → Set up → Table permissions**.
2. Create a **Table Permission** for `Equipment Request`:
   - **Name:** `Candidate Own Equipment Requests`
   - **Table:** `Equipment Request`
   - **Access type:** **Contact** (or **Global** *Create-only* if using an anonymous intake form with Read/Write unchecked—let's configure **Contact** scope for authenticated candidates, and link `Equipment Request` → `Contact` lookup if testing Contact scope!).
   - **Permissions:** Check **Create**, **Read**, **Write** (leave **Delete** unchecked).
   - **Roles:** Assign ONLY **Authenticated Users** (or a custom `External Candidate` Web Role—**NOT** `Anonymous Users`).
3. **Verify Page Permissions:**
   - Go to **Pages → Pre-Boarding Equipment → Page settings → Permissions**.
   - Select **"I want to choose who can see this page"** → check **Authenticated Users** (hides the page from anonymous internet visitors).
4. **Review Authentication Providers:**
   - Under **Set up → Identity providers**, inspect **Microsoft Entra External ID** (recommended for production external portals) vs. local sign-in.

**Expected Outcome:** Your portal page requires authentication and enforces `Contact`-scoped Table Permissions—blocking anonymous access and cross-candidate data leaks.

---

## 4. Quick Self-Check

1. **What are the two building blocks of Power Pages data security?**  
   *Answer:* **Web Roles** + **Table Permissions**.
2. **Which Table Permission scope ensures a signed-in candidate can only see their own records?**  
   *Answer:* **Contact** scope (or **Parent** scope derived from a Contact-scoped parent).

---

## 5. Senior Interview Q&A

**Q:** *A consultant built a Power Pages list of New Hires, and anyone on the internet can see all employees' emails. What went wrong and how do you fix it?*

> **Model Answer:**  
> "They assigned a Table Permission with **Global** Read access to the **Anonymous Users** Web Role. To fix it immediately: remove `Anonymous Users` from the Table Permission, require page authentication (Entra External ID), and change the Table Permission scope from `Global` to **Contact** (or **Parent**) assigned only to the `External Candidate` Web Role."
