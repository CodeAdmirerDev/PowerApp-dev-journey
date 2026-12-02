# Day 51: PL-400 Drill 1 — Dataverse Event Pipeline, Plugins & Client API

**Topic:** Topic 6 — PL-400 / PL-600 Certification & Capstone Polish (Week 11)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Topics 1–5 completed

---

## 1. Concept Guide (Exam & Architect Essentials)

### The Dataverse Event Execution Pipeline (Heavily Tested in PL-400)
When a row is created or updated in Dataverse, it passes through 4 pipeline stages:
1. **Stage 10 — Pre-Validation (Synchronous, Outside Transaction):** Runs *before* security checks and *before* the DB transaction starts. Ideal for fast validation errors that shouldn't even open a SQL transaction.
2. **Stage 20 — Pre-Operation (Synchronous, Inside Transaction):** Runs *before* the data hits SQL. **Best stage to modify column values on the current record** (`Target` entity)—no extra `Update()` API call needed!
3. **Stage 30 — Main Operation (Internal Dataverse SQL Write):** Platform-managed.
4. **Stage 40 — Post-Operation (Synchronous or Asynchronous, Inside/After Transaction):** Runs *after* the row has a GUID in SQL. **Best stage to create child records** (`Onboarding Tasks`) or call external Webhooks/Service Bus.

### Synchronous C# Plugin (`IPlugin`) vs. Power Automate
- **Use a Synchronous Plugin (Pre/Post-Operation):** When you need **atomic database rollback** (if child creation fails, parent save rolls back!), sub-second validation before save, or high-throughput bulk operations.
- **Use Power Automate:** Asynchronous, multi-connector (Teams, Outlook, SharePoint), low-code maintainability.

---

## 2. Common Exam Traps to Avoid

1. **Calling `service.Update(target)` inside a `Pre-Operation` Plugin:** Triggers an unnecessary extra update (or infinite loop!). Just set `target["obh_field"] = value` directly on the `Target` entity in `Pre-Operation`.
2. **Thinking a `Post-Operation` Async Plugin can roll back the user's Save:** Only **Synchronous** plugins inside the transaction (Stages 20 & 40 Sync) roll back on `InvalidPluginExecutionException`.

---

## 3. Hands-On Practice (45–60 mins)

### Task: PL-400 Dataverse & Extensibility Drill
1. Open Microsoft Learn's free [PL-400 Practice Assessment](https://learn.microsoft.com/en-us/credentials/certifications/power-platform-developer-associate/) and complete 25 questions focusing on Dataverse, Client API (`formContext`, `Xrm.WebApi`), and Plugins.
2. Write a 10-line **Plugin vs. Power Automate vs. Business Rule** cheat sheet in your notes:
   - *UI-only show/hide field* → Business Rule (`All Forms`)
   - *Hide entire Form Tab or regex email check* → Client API JS (`executionContext.getFormContext()`)
   - *Atomic rollback / sub-second server-side calculation* → Synchronous C# Plugin (`Pre-Operation`)
   - *Send Teams approval + call Azure Function* → Power Automate (`Try/Catch/Finally`)
3. Log every missed practice question in an **Exam Error Log** (Topic, Why I missed it, 1-sentence rule).

**Expected Outcome:** You can map any PL-400 requirement to the exact right extensibility stage and tool.

---

## 4. Quick Self-Check

1. **In which Plugin stage can you modify a field on the current record without calling `service.Update()`?**  
   *Answer:* Stage 20 (**Pre-Operation**).
2. **Which stage is best for creating child `Onboarding Tasks` when a `New Hire` is created?**  
   *Answer:* Stage 40 (**Post-Operation**), because the parent `New Hire` GUID now exists.

---

## 5. Senior Interview Q&A

**Q:** *When should you write a synchronous Dataverse C# Plugin instead of a Power Automate flow?*

> **Model Answer:**  
> "Use a synchronous Dataverse Plugin when the requirement demands **atomic database transactions** (rolling back the parent save if validation or child creation fails), **sub-second UI feedback** before the save completes, or **API-level enforcement** that cannot be bypassed by bulk imports."
