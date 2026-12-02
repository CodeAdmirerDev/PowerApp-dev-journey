# Day 26: Agent Actions / Tools (Power Automate + Dataverse)

**Topic:** Topic 3 — Copilot Studio & AI Agents (Week 6)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 25 completed

---

## 1. Concept Guide (From Scratch)

### Giving Your AI Agent Hands (Tools / Actions)
Knowledge Sources let an agent **read** documents. **Actions (Tools)** let an agent **take real action** in your systems—creating Dataverse records, checking live task counts, or updating statuses.

Because you already know **Power Automate**, building Agent Tools is straightforward:
1. Create a Power Automate flow inside your `EmployeeOnboardingHub` Solution using the **"When an agent calls a flow"** (or *Run a flow from Copilot*) trigger.
2. Define typed **Inputs** (e.g., `EmployeeEmail`, `EquipmentType`).
3. Perform Dataverse `List rows` / `Add a new row`.
4. End with **"Respond to the agent"** returning clean Outputs (e.g., `RequestName`, `Status`, `TotalTasks`).

### Performance & Timeout Rule
Copilot Studio waits synchronously for an Agent Flow to finish (~100-second connector timeout, though **<5 seconds** is ideal for chat UX). Always use Dataverse `$select` and `$filter` inside your Agent Flows so they return fast!

---

## 2. Common Beginner Mistakes to Avoid

1. **Creating the flow outside the same Environment/Solution as the Agent:** Copilot Studio can only discover Agent Flows in the **same Dataverse environment**.
2. **Leaving input/output descriptions blank:** Generative Orchestration reads each parameter's description to decide what chat text goes into `EmployeeEmail` vs. `EquipmentType`.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Build 2 Power Automate Agent Flows Connected to Dataverse
1. **Flow 1 — `OBH - Agent: Get Onboarding Status`:**
   - Open `EmployeeOnboardingHub` Solution → **+ New → Automation → Cloud flow → Instant** (or from Copilot Studio **Tools → + Add a tool → New Agent flow**).
   - Trigger: **When an agent calls a flow** → Input: `EmployeeEmail` (Text).
   - Action 1: Dataverse **List rows** on `New Hires`:
     - **Select columns:** `obh_name,obh_fullname,obh_status,obh_totaltasks,obh_completedtasks,obh_daysuntilstart`
     - **Filter rows:** `obh_employeeemail eq '@{triggerBody()?['text']}'`
     - **Row count:** `1`
   - Action 2: **Respond to the agent** with Outputs:
     - `Found` (Yes/No): `greater(length(outputs('List_rows')?['body/value']), 0)`
     - `FullName` (Text), `AutoNumber` (Text), `TotalTasks` (Number), `CompletedTasks` (Number), `DaysUntilStart` (Number).
   - **Save** and **Turn on** the flow.
2. **Flow 2 — `OBH - Agent: Log Equipment Request`:**
   - Trigger: **When an agent calls a flow** → Inputs: `EmployeeEmail` (Text), `EquipmentType` (Text).
   - Action 1: Dataverse **List rows** on `New Hires` filtered by `obh_employeeemail` (`Row count = 1`) to get the `New Hire` GUID.
   - Action 2: Dataverse **Add a new row** to `Equipment Requests`:
     - `Name`: `@{variables/EquipmentType} for @{EmployeeEmail}`
     - `New Hire (New Hires)`: `/obh_newhires(<GUID>)`
     - `Request Type`: Map `Laptop` / `Monitor` / `Security Badge` / `Headset` to their Choice integers (or `if()` expression).
     - `Approval Status`: `Pending`.
   - Action 3: **Respond to the agent** returning `CreatedRequestName` (Text).
3. **Wire Both Flows into Topics:**
   - In `Check Onboarding Status` (Day 23), call Flow 1 after collecting `Global.EmployeeEmail`.
   - In `Request Equipment` (Day 24), call Flow 2 and reply with the created request confirmation!

**Expected Outcome:** Typing `"I need a MacBook"` in Copilot Studio creates a **real row** in your Dataverse `Equipment Request` table!

---

## 4. Quick Self-Check

1. **Which two trigger/response actions make a Power Automate flow callable by Copilot Studio?**  
   *Answer:* `When an agent calls a flow` (trigger) and `Respond to the agent` (response).
2. **Why should you use `$select` and `Row count = 1` in Agent Flows?**  
   *Answer:* To keep chat latency under a few seconds and avoid the ~100-second synchronous timeout.

---

## 5. Senior Interview Q&A

**Q:** *What happens if a Power Automate Agent Flow takes 2 minutes to process a heavy batch before responding to Copilot Studio?*

> **Model Answer:**  
> "The synchronous connector call will time out (~100 seconds) and return an error to the user in chat. For long-running operations, the Agent Flow should validate inputs, trigger an asynchronous child flow/Azure Function, and immediately respond to the agent (`'Request queued—I will message you in Teams when complete'`), then send a proactive Teams Adaptive Card later."
