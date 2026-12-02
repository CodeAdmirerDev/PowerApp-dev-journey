# Day 15: Business Process Flows (BPF) & Branching

**Topic:** Topic 2 — Model-Driven Apps & Power Pages (Week 3)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 14 completed

---

## 1. Concept Guide (From Scratch)

### What is a Business Process Flow (BPF)?
A **Business Process Flow** is the guided stage bar at the top of a Model-Driven Main Form (`Pre-boarding → Day 1 Orientation → 30-Day Check-in`). It standardizes how HR and IT work through a lifecycle:
- **Stages:** Logical phases of the process.
- **Data Steps:** Specific fields surfaced inside the stage popup (can be marked **Required** before advancing to the next stage!).
- **Conditional Branching:** Dynamically changes the next stage based on data (e.g., if `Employment Type = Contractor`, route to `Contractor Sign-off` instead of `30-Day Check-in`).

### How BPFs Work Under the Hood (Architect Knowledge)
Every BPF you activate automatically creates its own **Dataverse table** behind the scenes (storing `Active Stage`, `Traversed Path`, `Process Status`, and duration). That means you can report on how long hires stay in `Pre-boarding` or trigger Power Automate when a BPF stage changes!

---

## 2. Common Beginner Mistakes to Avoid

1. **Assuming BPF "Required" steps enforce validation in Power Automate/API:** BPF stage-gate requirements are **form/UI-only**. For API-level enforcement, pair with an `Entity`-scoped Business Rule.
2. **Forgetting to include the BPF inside the Model-Driven App:** In the App Designer, verify your BPF is enabled/checked under **Business Process Flows** (or **Automation**), and **Activate** the BPF itself!

---

## 3. Hands-On Practice (45–60 mins)

### Task: Build the `New Hire Onboarding Process` BPF with Branching
1. Open **Employee Onboarding Hub → + New → Automation → Process → Business process flow**.
   - **Display name:** `New Hire Onboarding Process`
   - **Table:** `New Hire`
   - Click **Create**.
2. **Stage 1 — `Pre-boarding`:**
   - Add Data Steps: `Full Name`, `Employee Email`, `Department` (Required), `Manager` (Required).
3. **Stage 2 — `Day 1 Orientation`:**
   - Click **+ Add → Add Stage** after Stage 1.
   - Add Data Steps: `Start Date`, `Status`.
4. **Conditional Branching:**
   - Click **+ Add → Add Condition** after `Day 1 Orientation`.
   - Rule: `Employment Type` **Equals** `Contractor`.
   - **True Branch (Yes):** Add Stage `Contractor Sign-off` (Data Step: `Last Working Day`).
   - **False Branch (No):** Add Stage `30-Day Check-in` (Data Steps: `Completed Tasks`, `Is Onboarding Ready`).
5. Click **Validate** → **Save** → **Activate**.
6. Open your **Employee Onboarding Hub** Model-Driven App, open `Alice Smith`, and step through the BPF stages (test switching `Employment Type` to `Contractor` to watch the branch change live!).

**Expected Outcome:** A live, multi-stage BPF with conditional branching sits atop every `New Hire` record.

---

## 4. Quick Self-Check

1. **How many related tables can a single BPF span?**  
   *Answer:* Up to 5 related tables connected via `1:N` / `N:1` relationships.
2. **Are BPF required Data Steps enforced when a record is updated via Power Automate?**  
   *Answer:* No—BPF required steps only block advancing stages in the Model-Driven UI.

---

## 5. Senior Interview Q&A

**Q:** *How does a Business Process Flow store its active stage, and can you trigger Power Automate when a user advances to the next stage?*

> **Model Answer:**  
> "Activating a BPF generates a dedicated backing Dataverse table that tracks `Active Stage` (`activestageid`), `Traversed Path`, and `Status`. You can trigger a Power Automate flow using the Dataverse `When a row is added, modified or deleted` trigger on that BPF table, filtering on `activestageid` to automate actions (like sending a Day 1 welcome email) when a stage advances."
