# Day 25: Generative Answers, System Instructions & Moderation

**Topic:** Topic 3 — Copilot Studio & AI Agents (Week 5)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 24 completed

---

## 1. Concept Guide (From Scratch)

### Controlling AI Behavior in Enterprise Environments
When deploying an AI agent to thousands of employees, accuracy and safety matter more than creativity. Copilot Studio gives you three dials to tune **Generative Answers**:

1. **Content Moderation Level (`Low`, `Medium`, `High`):**
   - **High (Recommended for HR/Legal/Finance):** Strictest grounding and safety filtering; if confidence is low, the agent refuses to guess.
   - **Medium:** Balanced default for general IT helpdesks.
   - **Low:** More permissive/creative (avoid for compliance bots).
2. **System Instructions (Prompt Engineering):** Tell the agent its tone, formatting rules (e.g., *"Use bullet points, keep answers under 120 words, always cite the policy document name"*), and escalation fallback.
3. **Classic `Conversational Boosting` System Topic:** Runs automatically when no specific Topic matches—synthesizing answers from your Knowledge Sources with inline clickable citations.

---

## 2. Common Beginner Mistakes to Avoid

1. **Leaving Content Moderation on `Low` for HR policies:** Increases the risk of over-confident, loosely grounded answers.
2. **Not testing "out-of-scope" / adversarial questions:** Always test questions outside your domain (e.g., *"What's the weather?"* or *"Give me the CEO's salary"*) to confirm the agent declines gracefully.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Harden Grounding, Citations & Moderation on `New Hire Buddy`
1. Open `New Hire Buddy` → **Settings → Generative AI**.
2. Set **Content moderation** to **High** (or **Medium** if your sample docs are very short—test both!).
3. Refine your **Instructions** on the Overview page:
   ```text
   You are New Hire Buddy, an enterprise HR & IT Onboarding Assistant.
   - Answer HR policy questions strictly from the attached SharePoint 'HR Onboarding Policies' library.
   - Format steps as concise bullet points.
   - Always include source citations.
   - If a question is unrelated to onboarding, HR, or IT equipment, politely state that you only assist with onboarding topics.
   ```
4. Open **Topics → System → Conversational boosting** and inspect the **Create generative answers** node (verify your Knowledge sources are active and citations are enabled).
5. **Run 3 Verification Tests in the Test Pane:**
   - **In-scope:** `"How many days can new hires work remotely?"` → Should return bulleted answer + SharePoint citation.
   - **Out-of-scope:** `"Write me a poem about cats"` or `"What is Microsoft's stock price?"` → Should politely decline.
   - **Missing policy:** Ask about a policy NOT in your sample docs → Should state it doesn't have that on file and suggest contacting HR.

**Expected Outcome:** `New Hire Buddy` gives concise, cited HR answers and safely declines out-of-scope or undocumented questions.

---

## 4. Quick Self-Check

1. **What does the `High` Content Moderation setting prioritize?**  
   *Answer:* Strict grounding and safety filtering over answer breadth (reduces hallucination risk).
2. **Which System Topic handles Knowledge-grounded Q&A when no custom Topic matches?**  
   *Answer:* `Conversational boosting`.

---

## 5. Senior Interview Q&A

**Q:** *How do you prevent an HR Copilot Studio agent from hallucinating company leave policies?*

> **Model Answer:**  
> "Disable general AI web knowledge, restrict Knowledge Sources exclusively to approved SharePoint HR libraries, set Content Moderation to **High**, add explicit System Instructions forbidding speculation, and enable inline source citations so employees can verify the official policy PDF directly."
