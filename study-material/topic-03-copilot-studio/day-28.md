# Day 28: Autonomous Agents (Event-Driven Triggers)

**Topic:** Topic 3 — Copilot Studio & AI Agents (Week 6)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 27 completed

---

## 1. Concept Guide (From Scratch)

### Conversational Agents vs. Autonomous Agents
Until Day 27, your agent only woke up when a human typed a message. **Autonomous Agents** wake up automatically from **background events** (triggers)—without any human typing `"Hi"`!
- **Example Triggers:**
  - *When a row is added* in Dataverse (`New Hire` created)
  - *When a new email arrives* in a shared HR inbox
  - *When a file is created* in SharePoint
- When triggered, the Autonomous Agent reads its **Instructions**, searches **Knowledge Sources**, invokes **Tools**, and logs every reasoning step in the **Activity Map**.

### Power Automate vs. Autonomous Agent (Architect Decision)
| Use **Power Automate** when... | Use an **Autonomous Agent** when... |
|---|---|
| Steps are 100% deterministic (`If A → Create B → Email C`) | Input is unstructured (messy email, ambiguous ticket) |
| Predictable per-run cost & millisecond latency matter | The agent must reason, look up policies, and choose tools dynamically |

---

## 2. Common Beginner Mistakes to Avoid

1. **Giving an Autonomous Agent permission to delete or approve financial records without Human-in-the-Loop:** Always require human approval (e.g., a Teams Adaptive Card approval) before destructive or high-risk writes.
2. **Using an Autonomous Agent for simple deterministic CRUD:** Don't burn AI credits for a 3-step `When row created → Send email` flow—use Power Automate!

---

## 3. Hands-On Practice (45–60 mins)

### Task: Add an Event Trigger & Inspect the Activity Map
1. Open `New Hire Buddy` → **Overview → Triggers → + Add trigger**.
2. Choose **Dataverse → When a row is added, modified or deleted** (or **When a row is added**).
   - **Table:** `New Hires` · **Change type:** `Added` · **Scope:** `Organization`.
3. Configure the **Trigger Instructions** (what the agent should do when a new hire row appears):
   ```text
   When a new New Hire row is added:
   1. Read the New Hire's Full Name, Department, and Start Date from the trigger payload.
   2. Look up the First Week Checklist in the 'HR Onboarding Policies' SharePoint knowledge source.
   3. Draft a concise 3-bullet welcome summary and onboarding preparation note for the Hiring Manager.
   ```
4. **Test the Trigger:** Create a new `New Hire` row in your Model-Driven App (or Dataverse grid).
5. Open Copilot Studio → **Activity** tab → click the latest run to inspect the **Activity Map** (see the exact sequence of Trigger → Knowledge Lookup → Output).

**Expected Outcome:** Your agent reacts autonomously to new Dataverse rows and you can audit its reasoning in the Activity Map.

---

## 4. Quick Self-Check

1. **What is the Copilot Studio `Activity Map` used for?**  
   *Answer:* Auditing and debugging every trigger, knowledge retrieval, and tool call an agent executed.
2. **When should you choose Power Automate over an Autonomous Agent?**  
   *Answer:* Whenever the workflow is 100% deterministic with structured inputs and no semantic reasoning is needed.

---

## 5. Senior Interview Q&A

**Q:** *How do you decide between building a standard Power Automate flow vs. an Autonomous Agent in Copilot Studio?*

> **Model Answer:**  
> "Use **Power Automate** for deterministic, structured `if-this-then-that` processes where predictable cost, speed, and auditability matter. Use an **Autonomous Agent** when the incoming trigger contains unstructured data (like free-text HR emails or support tickets) that requires semantic classification, SharePoint policy grounding, and dynamic tool selection—with human-in-the-loop approval for high-impact actions."
