# Weekend Lab 3: Build & Test the "New Hire Buddy" AI Agent

**Topic:** Topic 3 — Copilot Studio & AI Agents (Weekend Capstone Lab)  
**Estimated Time:** 4 Hours  
**Goal:** Deliver a production-style AI Agent in Microsoft Teams that bridges **SharePoint Knowledge**, **Dataverse transactional actions**, **Adaptive Cards**, and **Entra ID security**.

---

## Lab Architecture Checklist

- [ ] **Agent:** `New Hire Buddy` with **Generative Orchestration** enabled and strict HR System Instructions
- [ ] **Knowledge Sources:** SharePoint `HR Onboarding Policies` library + Dataverse `Department` table (general AI web knowledge **OFF**, Content Moderation **High/Medium**)
- [ ] **Entities:** `Equipment Category` Closed List (with synonyms like `MacBook`, `Keycard`) + `Onboarding ID` Regex (`ONB-\d{4}`)
- [ ] **Topics & Agent Flows:**
  - `Check Onboarding Status` → calls `OBH - Agent: Get Onboarding Status` → renders **Power Fx Adaptive Card**
  - `Request Equipment` → slot-fills `Equipment Category` + `Date` → calls `OBH - Agent: Log Equipment Request` → writes row to Dataverse
- [ ] **Autonomous Trigger:** Event trigger on `New Hire` row creation (verified in **Activity Map**)
- [ ] **Security & Channel:** **Authenticate with Microsoft (Entra ID)** enabled + **Published to Microsoft Teams**

---

## End-to-End Verification Script (Run All 5 Tests in Teams!)

1. **Policy Grounding Test:** Ask `"What is our remote work policy?"` in Teams → verify accurate answer + clickable SharePoint citation.
2. **Hallucination Guardrail Test:** Ask `"What is our company's crypto reimbursement policy?"` → verify the agent politely declines instead of inventing a policy.
3. **Adaptive Card Status Test:** Ask `"Check onboarding status for alice@contoso.com"` → verify the Adaptive Card displays Alice's `ONB-0001`, `Days Until Start`, and `Completed / Total Tasks`.
4. **Slot-Filling + Dataverse Write Test:** Type `"I need a MacBook Pro by next Friday"` → verify the agent skips redundant questions, creates a `Laptop` row in Dataverse `Equipment Requests`, and returns the confirmation. Open your **Model-Driven App** (Topic 2) to see the new row live!
5. **Autonomous Trigger Test:** Create a new `New Hire` row in your Model-Driven App and verify the trigger fires in Copilot Studio's **Activity Map**.

---

## Ready for Topic 4?
You now have **Dataverse + Model-Driven + Power Pages + Copilot Studio AI Agents** working together as one unified system. Next up: **Topic 4 — Azure & Custom Integrations** (REST/OData, Resilient `Try/Catch` Flows, Custom Connectors, Azure Functions, Key Vault, and Service Bus).
