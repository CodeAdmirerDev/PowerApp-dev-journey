# Day 24: Entities & Slot Filling

**Topic:** Topic 3 — Copilot Studio & AI Agents (Week 5)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 23 completed

---

## 1. Concept Guide (From Scratch)

### What are Entities & Slot Filling?
Imagine an employee types:  
> *"I need a MacBook Pro delivered by next Friday."*

A bad chatbot ignores what they just said and asks: *"What equipment do you need?"* followed by *"When do you need it?"*.  
With **Entities** and **Slot Filling**, Copilot Studio automatically extracts both values from that single sentence (`EquipmentCategory = Laptop`, `NeededBy = Friday`) and **skips** asking questions it already knows!

### Types of Entities
- **Prebuilt Entities:** `Email`, `Date and time`, `Number`, `City`, `Person name`, `URL`.
- **Custom Closed List Entities:** A fixed list of items **plus Synonyms** (e.g., `Laptop` with synonyms `MacBook`, `MacBook Pro`, `PC`, `ThinkPad`, `Notebook`).
- **Custom Regex Entities:** Pattern matching for structured IDs (e.g., `ONB-\d{4}` to extract `ONB-0001` from *"Check status for ONB-0001"*!).

---

## 2. Common Beginner Mistakes to Avoid

1. **Creating a Closed List entity with zero synonyms:** Users say `"MacBook"` or `"keycard"` instead of `"Laptop"` or `"Security Badge"`. Always add real-world synonyms!
2. **Using Plain Text (`Entire response`) on Question nodes:** Always bind Question nodes to a specific Entity so Copilot Studio validates and extracts clean values.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Build `Equipment Category` & `Onboarding ID` Entities + `Request Equipment` Topic
1. Open `New Hire Buddy` → **Settings → Entities → + Add an entity**.
2. **Entity 1 (Closed List):**
   - **Name:** `Equipment Category`
   - **Items & Synonyms:**
     - `Laptop` → Synonyms: `MacBook`, `MacBook Pro`, `PC`, `ThinkPad`, `Computer`
     - `Monitor` → Synonyms: `Screen`, `Display`, `27-inch monitor`
     - `Security Badge` → Synonyms: `Badge`, `Keycard`, `Access card`, `ID card`
     - `Headset` → Synonyms: `Headphones`, `Mic`, `Earphones`
   - **Save**.
3. **Entity 2 (Regex — Optional Bonus):**
   - **Name:** `Onboarding ID` · **Type:** `Regular expression` · **Pattern:** `ONB-\d{4}` → **Save**.
4. **Create Topic `Request Equipment`:**
   - **Trigger description:** `"Use when a user wants to request IT equipment such as a laptop, monitor, security badge, or headset."`
   - **Question 1:** `"What type of equipment do you need?"` → Identify: **Equipment Category** → Save as `Topic.EquipmentType`.
   - **Question 2:** `"By what date do you need it?"` → Identify: **Date** → Save as `Topic.NeededBy`.
   - **Message:** `"Got it—preparing a request for {Topic.EquipmentType} needed by {Topic.NeededBy}."`
5. **Test Slot Filling:** In the Test Pane, type `"I need a MacBook Pro by next Friday"` in one message. Watch Copilot Studio extract `Laptop` (via synonym!) and the date **without asking either question**!

**Expected Outcome:** Natural-language slot filling maps `"MacBook Pro"` → `Laptop` and skips redundant prompts.

---

## 4. Quick Self-Check

1. **What are the two types of Custom Entities in Copilot Studio?**  
   *Answer:* **Closed List** (with synonyms) and **Regular Expression (Regex)**.
2. **How do synonyms help in a Closed List entity?**  
   *Answer:* They normalize varied user phrasing (`MacBook`, `ThinkPad`) into your exact Dataverse Choice value (`Laptop`).

---

## 5. Senior Interview Q&A

**Q:** *How does slot filling improve UX in enterprise agents compared to traditional form-based chatbots?*

> **Model Answer:**  
> "Slot filling allows the agent to parse multiple entities (such as equipment type and target date) from a single natural-language utterance and populate the corresponding variables immediately, only prompting for missing required slots—cutting multi-turn friction in half."
