# Day 24: Entities & Slot Filling

**Track:** Month 2 · Module 3: Copilot Studio & AI Agents (Days 21–30)  
**Estimated Time:** 1.5–2 Hours  
**Capstone:** Employee Onboarding & Offboarding Hub

---

## 1. Concept Overview (15 mins)

Entities (Email, DateTime, Number, or Custom Closed Lists/Regex) let Copilot Studio extract structured data from natural-language sentences (slot filling) rather than forcing rigid one-word answers.

> **SharePoint & Canvas → Senior Architect Mindset Shift:**  
> Instead of forcing users through 5 separate form dropdowns, slot filling extracts 'I need a MacBook Pro delivered by next Monday' into `EquipmentType=Laptop` and `NeededBy=2026-12-07` in one turn.

## 2. Hands-On Practice Task (45–60 mins)

1. Create a Custom Closed-List Entity 'Equipment Category' with values: Laptop, Monitor, Security Badge, Headset (plus synonyms like 'MacBook', 'PC', 'Keycard').
2. Create a Topic 'Request Equipment' with Question nodes bound to 'Equipment Category' and 'Date' entities.
3. Test typing 'I need a MacBook by Friday' in the Test Pane and verify slot filling skips redundant prompts.

## 3. Senior Interview Q&A (15 mins)

**Question:** How does slot filling improve UX in enterprise agents compared to traditional form-based chatbots?

<details>
<summary><strong>Reveal Architect Model Answer</strong></summary>

Slot filling parses multiple entities from a single user utterance and populates corresponding variables automatically, only prompting for missing required slots—cutting conversation turns in half.

</details>

## 4. Quick Self-Check

- **What are the two types of Custom Entities in Copilot Studio?**  
  *Answer:* Closed List (with synonyms) and Regular Expression (Regex, e.g., ONB-\d{4}).
- **What happens when a user provides an unrecognized value for a Closed List entity?**  
  *Answer:* The agent re-prompts up to the configured retry limit before escalating.

---
*Back to [Study Material Index](../README.md) · [3-Month Master Plan](../3-MONTH-MASTER-PLAN.md)*
