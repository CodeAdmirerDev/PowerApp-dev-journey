# Day 34: Flow Performance & Throttling (Pagination, Concurrency, Trigger Conditions)

**Topic:** Topic 4 — Azure & Custom Integrations (Week 7)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 33 completed

---

## 1. Concept Guide (From Scratch)

### Power Platform Request (PPR) Limits & Speed
Every action inside a Power Automate loop counts toward daily **Power Platform API Request limits** (and Dataverse service protection limits). Architects optimize flows with 4 levers:

1. **Trigger Conditions:** Prevent the flow from even starting unless a condition is met (e.g., `@equals(triggerOutputs()?['body/obh_status'], 850000001)`). Saves thousands of wasted runs!
2. **Trigger `Select columns` & `Filter rows`:** On Dataverse triggers, specify *only* the columns whose changes should fire the flow.
3. **Pagination:** By default, `List rows` returns max 5,000 rows. Turn on **Settings → Pagination** and set a threshold (e.g., `10000`) when processing larger datasets.
4. **Concurrency Control on `Apply to each`:** By default, `Apply to each` runs sequentially (`1` item at a time). Under **Settings → Concurrency Control**, turn it ON and set **Degree of Parallelism** (e.g., `10`–`20` threads) for 10x faster processing!

> **CRITICAL RULE:** **NEVER** use `Set variable` or `Append to array variable` inside a parallel `Apply to each` loop! Variables are global to the flow run—parallel threads will overwrite each other (race condition). Use **`Compose`** instead!

---

## 2. Common Beginner Mistakes to Avoid

1. **Triggering a flow on EVERY `New Hire` update without `Select columns`:** Updating `Total Tasks` or `Last Modified` fires the flow in an infinite loop! Always set **Select columns** and **Trigger Conditions**.
2. **Turning on Concurrency = 20 while mutating a Variable inside the loop:** Causes random, impossible-to-debug data corruption.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Harden Trigger Conditions & Parallelize Safe Task Creation
1. Open your `OBH - Provision New Hire Tasks` flow (or create a copy).
2. Click the Dataverse trigger (`When a row is added, modified or deleted`):
   - **Change type:** `Added or Modified`
   - **Select columns:** `obh_status`
   - **Filter rows:** `obh_status eq 850000001` *(only fires when Status = `Day 1`!)*
   - *(Alternative)* Under **Settings → Trigger Conditions**, add: `@equals(triggerOutputs()?['body/obh_status'], 850000001)`.
3. Inside `Scope - Try`, add a **Compose** with an array of 3 standard Day 1 tasks: `["IT Laptop Setup", "Security Badge Pickup", "HR Orientation"]`.
4. Add an **Apply to each** over that array:
   - Open **Settings → Concurrency Control** → **ON** → **Degree of Parallelism:** `3` (or `10`).
   - Inside the loop, use **Compose** (never `Set variable`!) + Dataverse **Add a new row** to create all 3 `Onboarding Tasks` in parallel.
5. Test updating a `New Hire` to `Day 1` and observe how fast all 3 tasks are created simultaneously!

**Expected Outcome:** Your flow only fires on exact `Day 1` transitions and creates child tasks in parallel with zero variable race conditions.

---

## 4. Quick Self-Check

1. **Why is `Set variable` inside a parallel `Apply to each` loop a bug?**  
   *Answer:* Variables are global to the flow run, so parallel threads overwrite each other simultaneously. Use `Compose` instead.
2. **How do you prevent a Dataverse update trigger from firing on unrelated column edits?**  
   *Answer:* Set **Select columns** and **Filter rows** (or **Trigger Conditions**) on the trigger.

---

## 5. Senior Interview Q&A

**Q:** *A flow runs `Apply to each` over 1,000 rows with Concurrency = 20 and updates a `Counter` variable inside the loop, resulting in wrong counts. What happened and how do you fix it?*

> **Model Answer:**  
> "Power Automate variables are scoped to the entire flow run, not per loop iteration. With Concurrency = 20, threads overwrite `Counter` concurrently (race condition). To fix it, either replace the variable with `Compose` (which is scoped per iteration) and aggregate afterward, or set Concurrency = 1 if sequential mutation is strictly required."
