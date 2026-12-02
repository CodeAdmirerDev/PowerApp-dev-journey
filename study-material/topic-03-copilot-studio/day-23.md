# Day 23: Designing Topics (Triggers, Question Nodes, Conditions & Variables)

**Topic:** Topic 3 — Copilot Studio & AI Agents (Week 5)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 22 completed

---

## 1. Concept Guide (From Scratch)

### When You Need a Topic (Even with Generative Orchestration)
Knowledge Sources are great for Q&A, but when you need a **guided multi-step conversation** (e.g., collecting an employee's email, validating it, calling a Dataverse flow, and displaying a formatted status), you build a **Topic**.

### Core Topic Building Blocks
- **Trigger:** Under Generative Orchestration, the Trigger is a **description** of *when* the orchestrator should enter this topic.
- **Question Node:** Asks the user a question, validates the response against an **Entity** (Text, Email, Choice, Date), and saves the answer into a **Variable**.
- **Variables:**
  - **Topic Variable** (`Topic.EmployeeEmail`): Exists only while this Topic is running.
  - **Global Variable** (`Global.EmployeeEmail`): Persists across the entire chat session so other Topics don't ask the user for their email again!
  - **System Variable** (`System.User.Email`): Automatically populated when Entra ID auth is enabled.
- **Condition Node:** `If / Else` branching based on variable values.

---

## 2. Common Beginner Mistakes to Avoid

1. **Asking the user for their email in 3 different Topics:** Save it in a **Global Variable** (or read `System.User.Email`) so the agent remembers it for the entire session.
2. **Leaving Question node Behavior on "Skip if variable already has a value" when you actually want a fresh value:** Check the Question node's **Question behavior** properties if a loop or re-check needs to re-prompt.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Build the `Check Onboarding Status` Topic
1. Open `New Hire Buddy` → **Topics → + Add a topic → From blank**.
2. Name the Topic: `Check Onboarding Status`.
3. Click the **Trigger** node → set **Describe what the topic does**:
   `"Use this topic when a user asks to check the onboarding progress, status, or task count for a New Hire."`
4. Add a **Question** node:
   - **Prompt:** `"Sure! What is the New Hire's corporate email address?"`
   - **Identify:** Select **Email** (built-in entity).
   - **Save user response as:** Click the variable → rename to `EmployeeEmail` and set Usage to **Global** (`Global.EmployeeEmail`).
5. Add a **Condition** node below the Question:
   - Check if `Global.EmployeeEmail` **ends with** `@gmail.com` (or `@yahoo.com`):
     - **True Branch:** Send Message: `"Please provide a corporate email address rather than a personal email."` → **Clear variable values** (`Global.EmployeeEmail`) → **Redirect** or end.
     - **All Other Conditions:** Send Message: `"Thanks! Looking up onboarding status for {Global.EmployeeEmail}..."` *(We will wire the live Dataverse Action + Adaptive Card here on Days 26–27!)*
6. **Save** and test in the Test Pane by typing `"Can you check Alice's onboarding progress?"`.

**Expected Outcome:** Generative Orchestration routes status queries into `Check Onboarding Status`, captures a validated email in `Global.EmployeeEmail`, and branches cleanly on personal vs. corporate domains.

---

## 4. Quick Self-Check

1. **What is the difference between `Topic.` variables and `Global.` variables?**  
   *Answer:* `Topic.` variables reset when the topic finishes; `Global.` variables persist across all topics in the user's conversation session.
2. **What happens by default if a Question node's variable already has a value?**  
   *Answer:* Copilot Studio skips asking the question and uses the existing value (slot filling).

---

## 5. Senior Interview Q&A

**Q:** *How do Global Variables and `System.User` variables improve enterprise chatbot UX?*

> **Model Answer:**  
> "By storing verified context (such as `Global.NewHireId` or reading `System.User.Email` from Entra ID) at the session level, the agent never forces employees to re-enter their email or employee ID across multiple topics. Combined with Question node slot-skipping, conversations feel intelligent and frictionless."
