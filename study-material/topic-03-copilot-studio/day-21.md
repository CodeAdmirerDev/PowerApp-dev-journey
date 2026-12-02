# Day 21: Copilot Studio Architecture (Generative vs. Classic)

**Topic:** Topic 3 — Copilot Studio & AI Agents (Week 5)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Copilot Studio access in your Developer environment (`copilotstudio.microsoft.com`)

---

## 1. Concept Guide (From Scratch)

### What is Microsoft Copilot Studio?
Copilot Studio is Microsoft's low-code platform for building **conversational and autonomous AI agents**. Think of it as the AI orchestration layer sitting in front of your SharePoint documents, Dataverse tables, and Power Automate flows.

### Classic Orchestration vs. Generative Orchestration
| Mode | How It Works | Best Used For |
|---|---|---|
| **Classic (Deterministic)** | You manually list 5–10 trigger phrases per Topic. An NLU classifier matches exact phrases to a fixed decision tree. | Strict, regulated workflows (e.g., legal offboarding consent) where zero LLM improvisation is allowed. |
| **Generative Orchestration** | An LLM reads the **Description** of your Agent, Topics, Knowledge Sources, and Tools, then dynamically decides *which* tool/topic to call—and can even chain multiple tools in one user turn! | Modern enterprise assistants handling multi-intent questions, natural phrasing, and dynamic tool calling. |

> **Architect Tip:** In Generative Orchestration, **Descriptions are your new code**. If a Topic or Power Automate Action has a vague description, the LLM won't know when to invoke it!

---

## 2. Common Beginner Mistakes to Avoid

1. **Creating an agent outside your Solution / Developer environment:** Always verify the top-right environment matches `EmployeeOnboardingHub`, and add the Agent to your Solution for ALM.
2. **Writing 1-word descriptions like `"Status"` on Topics or Tools:** Write clear instructions: `"Use this topic when an employee or manager asks to check the onboarding progress or task completion status of a New Hire."`

---

## 3. Hands-On Practice (45–60 mins)

### Task: Create `New Hire Buddy` with Generative Orchestration
1. Open [copilotstudio.microsoft.com](https://copilotstudio.microsoft.com) and switch to your **Developer** environment.
2. Click **Create → New agent** (or **Skip to configure** if a wizard opens).
3. Configure the Agent's core identity:
   - **Name:** `New Hire Buddy`
   - **Description:** `Enterprise HR and IT Onboarding Assistant for new employees and hiring managers.`
   - **Instructions (System Prompt):**
     ```text
     You are New Hire Buddy, a helpful, concise HR & IT Onboarding Assistant.
     Always answer HR policy questions strictly using approved company Knowledge sources and include citations.
     Never invent company policies or salary details. If you cannot find an answer, politely advise the user to contact HR Operations.
     ```
4. Click **Create**.
5. Go to **Settings → Generative AI** and confirm **Generative (preview/orchestration)** is selected (rather than Classic).
6. In the **Test your agent** pane on the right, say `"Hi, who are you?"` and observe how the Agent responds using your System Instructions.

**Expected Outcome:** You have a live `New Hire Buddy` agent running Generative Orchestration in your Developer environment.

---

## 4. Quick Self-Check

1. **What replaces manual trigger-phrase lists when using Generative Orchestration?**  
   *Answer:* Natural-language **Descriptions** on Topics, Tools/Actions, and Knowledge Sources.
2. **Why keep Classic deterministic Topics for certain compliance flows?**  
   *Answer:* When exact, auditable, step-by-step wording is legally required with zero LLM variation.

---

## 5. Senior Interview Q&A

**Q:** *When should an enterprise choose Generative Orchestration vs. Classic deterministic Topics in Copilot Studio?*

> **Model Answer:**  
> "Use **Generative Orchestration** for open-ended employee Q&A, multi-intent queries, and dynamic tool/knowledge routing. Use **Classic deterministic Topics** for regulated, auditable, or exact-sequence workflows (such as legal offboarding acknowledgments or PII verification) where you cannot risk LLM phrasing drift."
