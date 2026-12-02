# Day 27: Adaptive Cards in Agent Chats

**Topic:** Topic 3 — Copilot Studio & AI Agents (Week 6)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 26 completed (Agent Flow `Get Onboarding Status` returning Dataverse fields)

---

## 1. Concept Guide (From Scratch)

### What is an Adaptive Card?
Plain text messages in chat look clunky when showing structured data like an employee's onboarding summary. **Adaptive Cards** are platform-agnostic **JSON UI templates** that render natively inside **Microsoft Teams**, **Copilot Studio Web Chat**, and **Outlook**—with headers, columns, color badges, and interactive buttons.

### Dynamic Binding with Power Fx
Inside Copilot Studio's **Message** node → **+ Add → Adaptive Card**, you can switch the JSON editor to **Formula** mode and bind your flow outputs directly using **Power Fx** (`Topic.FullName`, `Topic.CompletedTasks`, `Topic.TotalTasks`).

---

## 2. Common Beginner Mistakes to Avoid

1. **Using Adaptive Card Schema version `1.6` when Teams only supports up to `1.5`:** Always set `"version": "1.5"` in Adaptive Cards destined for Microsoft Teams.
2. **Forgetting to switch the Adaptive Card editor to `Formula` mode:** If you leave it in static JSON mode, `{Topic.FullName}` prints literally instead of substituting the variable!

---

## 3. Hands-On Practice (45–60 mins)

### Task: Render Live Onboarding Progress as an Adaptive Card
1. Open `New Hire Buddy` → **Topics → Check Onboarding Status**.
2. Below your `OBH - Agent: Get Onboarding Status` action, add a **Condition**: `Topic.Found` **is equal to** `true`.
3. In the **True** branch, add a **Send a message** node → click **+ Add → Adaptive Card**.
4. Switch the card editor dropdown from **Edit JSON** to **Edit formula**, and paste this Power Fx Adaptive Card:
   ```powerfx
   {
     type: "AdaptiveCard",
     '$schema': "http://adaptivecards.io/schemas/adaptive-card.json",
     version: "1.5",
     body: [
       {
         type: "TextBlock",
         text: "Onboarding Progress: " & Topic.FullName,
         weight: "Bolder",
         size: "Medium",
         wrap: true
       },
       {
         type: "FactSet",
         facts: [
           { title: "Record ID", value: Topic.AutoNumber },
           { title: "Days Until Start", value: Text(Topic.DaysUntilStart) },
           { title: "Tasks Completed", value: Text(Topic.CompletedTasks) & " / " & Text(Topic.TotalTasks) }
         ]
       }
     ]
   }
   ```
5. In the **False** branch, send a polite message: `"I couldn't find an onboarding record for that email."`
6. **Save** and test in the Test Pane with `alice@contoso.com`.

**Expected Outcome:** Asking for Alice's onboarding status returns a crisp, structured Adaptive Card with live Dataverse values!

---

## 4. Quick Self-Check

1. **Which Adaptive Card schema version should you target for Microsoft Teams compatibility?**  
   *Answer:* Version `1.5`.
2. **What mode must you select in the Copilot Studio Adaptive Card editor to bind `Topic.` variables?**  
   *Answer:* **Formula** mode (Power Fx).

---

## 5. Senior Interview Q&A

**Q:** *Why use Adaptive Cards in Copilot Studio instead of plain Markdown text messages?*

> **Model Answer:**  
> "Adaptive Cards render structured, responsive UI (FactSets, status badges, columns, and interactive input/submit buttons) natively across Microsoft Teams and web chat. They make status summaries scannable and can collect multi-field form submissions in a single turn."
