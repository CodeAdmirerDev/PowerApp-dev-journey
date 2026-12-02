# Day 30: Publishing & Analytics (MS Teams Deployment)

**Topic:** Topic 3 — Copilot Studio & AI Agents (Week 6)  
**Estimated Time:** 1.5–2 Hours  
**Prerequisites:** Day 29 completed

---

## 1. Concept Guide (From Scratch)

### Publishing to Channels
Editing Topics or Knowledge only updates your **Draft** in Copilot Studio. Users in **Microsoft Teams** or **Web Chat** will not see your changes until you click **Publish**!
- **Microsoft Teams Channel:** Makes `New Hire Buddy` installable directly inside Teams (available in 1:1 chat or group channels).
- **Demo Website / Custom Website:** Generates an embeddable iframe/Direct Line snippet.

### Measuring Success with Analytics
Senior Architects don't just launch an agent and walk away—they monitor the **Analytics** tab:
- **Total Sessions:** How many conversations occurred.
- **Resolution Rate (%):** Sessions where the user's need was met without escalating to a human or abandoning.
- **Escalation Rate (%):** Sessions that routed to a live agent / fallback.
- **Abandonment Rate (%):** Users who closed the chat mid-conversation.
- **CSAT:** Post-chat satisfaction score.

---

## 2. Common Beginner Mistakes to Avoid

1. **Testing in Teams after editing a Topic without clicking `Publish`:** Always click **Publish** after every change before testing in Teams!
2. **Ignoring `Unanswered` / `Escalated` transcripts:** Reviewing the top 10 unanswered questions each week is the fastest way to raise Resolution Rate from 50% to 85%+.

---

## 3. Hands-On Practice (45–60 mins)

### Task: Publish `New Hire Buddy` to Microsoft Teams & Inspect Analytics
1. Open `New Hire Buddy` → click **Publish** (top-right) and wait for the confirmation banner.
2. Go to **Channels → Microsoft Teams** → click **Turn on Teams**.
3. Click **Open agent** (or **Availability options → Show to my teammates** / **Copy link** to install in your own Teams client).
4. In **Microsoft Teams**, send 4 real test messages to `New Hire Buddy`:
   - 1 HR policy question (verify SharePoint citation renders in Teams!)
   - 1 Onboarding status check (verify the **Adaptive Card** renders cleanly in Teams!)
   - 1 Equipment request (`"I need a headset by Friday"`)
   - 1 Out-of-scope question
5. Return to Copilot Studio → **Analytics** tab and inspect **Summary**, **Session outcomes**, and **Knowledge source usage** (note: analytics can take a few minutes to aggregate).

**Expected Outcome:** `New Hire Buddy` is live inside Microsoft Teams, rendering SharePoint citations, Adaptive Cards, and Dataverse writes.

---

## 4. Quick Self-Check

1. **Must you re-publish your agent after updating a Topic or adding a new SharePoint Knowledge Source?**  
   *Answer:* Yes—channels like Microsoft Teams only serve the latest **Published** version.
2. **What does `Resolution Rate` measure in Copilot Studio Analytics?**  
   *Answer:* The percentage of engaged sessions resolved by the agent without escalating to a human or being abandoned.

---

## 5. Senior Interview Q&A

**Q:** *Your Copilot Studio agent has a 40% Escalation Rate after launch. How do you diagnose and improve it?*

> **Model Answer:**  
> "Inspect **Analytics → Session transcripts** and **Unanswered queries** to identify where users drop off or escalate. Common fixes include: adding missing SharePoint policy documents to Knowledge, sharpening Topic/Tool descriptions so Generative Orchestration routes accurately, adding synonyms to Custom Entities, and simplifying multi-turn Question nodes with Adaptive Cards."
